import {
  addressToScript,
  dcrToAtoms,
  MAX_DATA_CARRIER_SIZE,
  mainnet,
  NULL_BLOCK_HEIGHT,
  NULL_BLOCK_INDEX,
  nullDataScript,
  outPointFromTxid,
  Transaction,
  TxTree,
} from 'dcr-ts';

import { encodeAddress } from '@rosen-bridge/address-codec';
import type { RosenChainToken, TokenMap } from '@rosen-bridge/tokens';
import {
  type CalculateFee,
  calculateFeeCreator,
  getMinTransferCreator as getMinTransferCreatorBase,
} from '@rosen-network/base';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network, RosenAmountValue } from '@rosen-ui/types';
import { getDecimalString } from '@rosen-ui/utils';

export const DECRED_TX_BASE_SIZE = 15;
export const DECRED_INPUT_SIZE = 166;
export const DECRED_OUTPUT_SIZE = 36;
export const DECRED_MIN_UTXO_ATOMS = 10_000n;
export const DECRED_MIN_FEE_RATIO = 10;
export const DECRED_CONFIRMATION_TARGET = 6;

const bytesToHex = (bytes: Uint8Array): string =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

const hexToBytes = (hex: string): Uint8Array => {
  const clean = hex.startsWith('0x') ? hex.slice(2) : hex;
  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) {
    throw Error(`invalid hex string [${hex}]`);
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = Number.parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
};

/**
 * builds a decred: payment URI with amount and op_return metadata
 * @param address - lock address
 * @param amount - amount in DCR (decimal string)
 * @param opReturnData - hex-encoded OP_RETURN data
 */
export const buildPaymentUri = (address: string, amount: string, opReturnData: string): string => {
  return `decred:${address}?amount=${amount}&op_return=${opReturnData}`;
};

/**
 * generates metadata for lock transaction
 * @param toChain
 * @param toAddress
 * @param networkFee
 * @param bridgeFee
 * @returns hex-encoded Rosen OP_RETURN payload
 */
export const generateOpReturnData = async (
  toChain: Network,
  toAddress: string,
  networkFee: string,
  bridgeFee: string,
): Promise<string> => {
  // parse toChain
  const toChainCode = (NETWORKS[toChain]?.index ?? -1) as number;
  if (toChainCode === -1) throw Error(`invalid toChain [${toChain}]`);
  const toChainHex = toChainCode.toString(16).padStart(2, '0');

  // parse bridgeFee
  const bridgeFeeHex = BigInt(bridgeFee).toString(16).padStart(16, '0');

  // parse networkFee
  const networkFeeHex = BigInt(networkFee).toString(16).padStart(16, '0');

  // parse toAddress
  const addressHex = encodeAddress(toChain, toAddress);
  const addressLengthCode = (addressHex.length / 2).toString(16).padStart(2, '0');

  return Promise.resolve(
    toChainHex + bridgeFeeHex + networkFeeHex + addressLengthCode + addressHex,
  );
};

export type DecredUtxoInput = {
  txId: string;
  index: number;
  valueAtoms: bigint;
  confirmations?: number;
};

const varIntLen = (n: number): number => {
  if (n < 0xfd) return 1;
  if (n <= 0xffff) return 3;
  return 5;
};

const serializedOutputSize = (scriptLength: number): number =>
  8 + 2 + varIntLen(scriptLength) + scriptLength;

const estimateSignedLockTxSize = (inputCount: number, outputScriptLengths: number[]): number => {
  const prefixInputs = inputCount * 41;
  const prefixOutputs = outputScriptLengths.reduce(
    (sum, len) => sum + serializedOutputSize(len),
    0,
  );
  const witnessInputs = inputCount * 125;
  return (
    4 +
    varIntLen(inputCount) +
    prefixInputs +
    varIntLen(outputScriptLengths.length) +
    prefixOutputs +
    4 +
    4 +
    varIntLen(inputCount) +
    witnessInputs
  );
};

export type BuildUnsignedLockTxParams = {
  lockAddress: string;
  amountAtoms: bigint;
  opReturnDataHex: string;
  fromAddress?: string;
  utxos?: DecredUtxoInput[];
  feeRatio?: number;
};

/**
 * builds an unsigned Decred lock transaction (0-input template for dcrwallet fundrawtransaction,
 * or funded unsigned transaction when approved UTXOs and fromAddress are provided)
 * @param params
 * @returns serialized unsigned transaction hex
 */
export const buildUnsignedLockTxHex = (params: BuildUnsignedLockTxParams): string => {
  const opReturnBytes = hexToBytes(params.opReturnDataHex);
  if (opReturnBytes.length === 0 || opReturnBytes.length > MAX_DATA_CARRIER_SIZE) {
    throw Error(
      `OP_RETURN payload length [${opReturnBytes.length}] must be between 1 and ${MAX_DATA_CARRIER_SIZE} bytes`,
    );
  }
  if (params.amountAtoms <= 0n) {
    throw Error(`Lock amount must be positive, got [${params.amountAtoms}]`);
  }

  const opReturnPkScript = nullDataScript(opReturnBytes);
  const lockPkScript = addressToScript(params.lockAddress, mainnet);

  const tx = new Transaction();
  tx.addOutput(0n, opReturnPkScript, 0);
  tx.addOutput(params.amountAtoms, lockPkScript, 0);

  if (params.utxos && params.utxos.length > 0) {
    if (!params.fromAddress) {
      throw Error('fromAddress is required when funding inputs from UTXOs');
    }
    const changePkScript = addressToScript(params.fromAddress, mainnet);
    const feeRatio = Math.max(params.feeRatio ?? DECRED_MIN_FEE_RATIO, DECRED_MIN_FEE_RATIO);

    const eligibleUtxos = params.utxos
      .filter((u) => typeof u.confirmations === 'number' && u.confirmations >= 2)
      .sort((a, b) => {
        if (b.valueAtoms !== a.valueAtoms) return b.valueAtoms > a.valueAtoms ? 1 : -1;
        if (a.txId !== b.txId) return a.txId.localeCompare(b.txId);
        return a.index - b.index;
      });

    const baseOutputLengths = [opReturnPkScript.length, lockPkScript.length];
    const withChangeOutputLengths = [...baseOutputLengths, changePkScript.length];

    let selectedSum = 0n;
    const selected: DecredUtxoInput[] = [];
    for (const utxo of eligibleUtxos) {
      selected.push(utxo);
      selectedSum += utxo.valueAtoms;
      const estimatedSizeWithChange = estimateSignedLockTxSize(
        selected.length,
        withChangeOutputLengths,
      );
      const requiredFee = BigInt(Math.ceil(estimatedSizeWithChange * feeRatio));
      if (selectedSum >= params.amountAtoms + requiredFee) {
        break;
      }
    }

    const baseSizeNoChange = estimateSignedLockTxSize(selected.length, baseOutputLengths);
    const feeNoChange = BigInt(Math.ceil(baseSizeNoChange * feeRatio));
    if (selectedSum < params.amountAtoms + feeNoChange) {
      throw Error('Insufficient approved Decred UTXOs to cover lock amount and fee');
    }

    for (const utxo of selected) {
      tx.addInput(outPointFromTxid(utxo.txId, utxo.index, TxTree.Regular), {
        sequence: 0xffffffff,
        valueIn: utxo.valueAtoms,
        blockHeight: NULL_BLOCK_HEIGHT,
        blockIndex: NULL_BLOCK_INDEX,
      });
    }

    const sizeWithChange = estimateSignedLockTxSize(selected.length, withChangeOutputLengths);
    const feeWithChange = BigInt(Math.ceil(sizeWithChange * feeRatio));
    const changeAtoms = selectedSum - params.amountAtoms - feeWithChange;
    if (changeAtoms >= DECRED_MIN_UTXO_ATOMS) {
      tx.addOutput(changeAtoms, changePkScript, 0);
    }
  }

  return bytesToHex(tx.serialize());
};

export type GenerateLockTxParams = {
  amount: RosenAmountValue;
  bridgeFee: RosenAmountValue;
  lockAddress: string;
  networkFee: RosenAmountValue;
  toAddress: string;
  toChain: Network;
  token: RosenChainToken;
};

/**
 * returns normalized DECRED_EXPLORER_API base URL without trailing slashes
 */
const getExplorerBaseUrl = (): string => {
  const decredExplorerUrl = process.env.DECRED_EXPLORER_API?.trim();
  if (!decredExplorerUrl) {
    throw Error('DECRED_EXPLORER_API is not configured');
  }
  return decredExplorerUrl.replace(/\/+$/, '');
};

/**
 * generates the decred: payment URI creator of a lock tx, unwrapping significantDecimals via TokenMap
 * @param getTokenMap
 * @returns decred:<lockAddress>?amount=<decimalDCR>&op_return=<hex>
 */
export const generateLockTx =
  (getTokenMap: () => Promise<TokenMap>) =>
  async (params: GenerateLockTxParams): Promise<string> => {
    const opReturnData = await generateOpReturnData(
      params.toChain,
      params.toAddress,
      params.networkFee.toString(),
      params.bridgeFee.toString(),
    );

    const tokenMap = await getTokenMap();
    const unwrapped = tokenMap.unwrapAmount(
      params.token.tokenId,
      params.amount,
      NETWORKS.decred.key,
    );
    if (
      !Number.isInteger(unwrapped.decimals) ||
      unwrapped.decimals < 0 ||
      unwrapped.decimals > 18
    ) {
      throw Error(`Invalid configured Decred token decimals [${unwrapped.decimals}]`);
    }
    if (params.token.decimals !== undefined && params.token.decimals !== unwrapped.decimals) {
      throw Error(
        `Mismatched Decred token decimals [received ${params.token.decimals}, expected ${unwrapped.decimals}]`,
      );
    }
    const unwrappedAmount = unwrapped.amount;
    const decimalAmount = getDecimalString(unwrappedAmount, unwrapped.decimals);

    // Validate lock address, unwrapped amount, and OP_RETURN script against dcr-ts before emitting URI
    buildUnsignedLockTxHex({
      lockAddress: params.lockAddress,
      amountAtoms: unwrappedAmount,
      opReturnDataHex: opReturnData,
    });

    return buildPaymentUri(params.lockAddress, decimalAmount, opReturnData);
  };

/**
 * fetches the current Decred best block height from dcrdata/data.dcr.pw
 */
export const getHeight = async (): Promise<number> => {
  const baseUrl = getExplorerBaseUrl();
  const response = await fetch(`${baseUrl}/api/block/best/height`);
  if (!response.ok) {
    throw Error(
      `Cannot fetch Decred height from explorer: ${response.status} ${response.statusText}`,
    );
  }

  const text = (await response.text()).trim();
  if (!/^\d+$/.test(text)) {
    throw Error(`Cannot parse Decred height from explorer response: ${text}`);
  }
  const height = Number(text);
  if (!Number.isSafeInteger(height)) {
    throw Error(`Unsafe Decred height from explorer response: ${text}`);
  }

  return height;
};

/**
 * fetches confirmed Decred address balance in atoms from Insight balance endpoint
 * @param address - Decred address
 */
export const getAddressBalance = async (address: string): Promise<bigint> => {
  const baseUrl = getExplorerBaseUrl();
  const response = await fetch(`${baseUrl}/insight/api/addr/${address}/balance`);
  if (!response.ok) {
    throw Error(
      `Cannot fetch Decred balance from explorer: ${response.status} ${response.statusText}`,
    );
  }
  const raw = (await response.text()).trim().replace(/^"|"$/g, '');
  if (!/^\d+$/.test(raw)) {
    throw Error(`Cannot parse Decred balance from explorer response: ${raw}`);
  }
  return BigInt(raw);
};

/**
 * fetches Decred fee ratio in atoms/byte from Insight estimatefee, floored at 10 atoms/byte
 */
export const getFeeRatio = async (): Promise<number> => {
  const baseUrl = getExplorerBaseUrl();
  const response = await fetch(
    `${baseUrl}/insight/api/utils/estimatefee?nbBlocks=${DECRED_CONFIRMATION_TARGET}`,
  );
  if (!response.ok) {
    throw Error(
      `Cannot fetch Decred fee ratio from explorer: ${response.status} ${response.statusText}`,
    );
  }
  const data = (await response.json()) as Record<string, number>;
  const rateDcrPerKb = data[String(DECRED_CONFIRMATION_TARGET)] ?? Object.values(data)[0];
  if (
    typeof rateDcrPerKb !== 'number' ||
    !Number.isFinite(rateDcrPerKb) ||
    rateDcrPerKb <= 0 ||
    rateDcrPerKb >= 1e8
  ) {
    return DECRED_MIN_FEE_RATIO;
  }
  const atomsPerKb = Number(dcrToAtoms(rateDcrPerKb.toFixed(8)));
  return Math.max(atomsPerKb / 1000, DECRED_MIN_FEE_RATIO);
};

export const calculateFee: CalculateFee = calculateFeeCreator(NETWORKS.decred.key, getHeight);

export const getMinTransferCreator = getMinTransferCreatorBase(NETWORKS.decred.key, calculateFee);
