import {
  addressFromPubKey,
  extractNullData,
  mainnet,
  publicKeyFromPrivate,
  Transaction,
} from 'dcr-ts';

import { TokenMap } from '@rosen-bridge/tokens';
import { NETWORKS } from '@rosen-ui/constants';

import {
  buildPaymentUri,
  buildUnsignedLockTxHex,
  DECRED_MIN_FEE_RATIO,
  generateLockTx,
  generateOpReturnData,
  getAddressBalance,
  getFeeRatio,
  getHeight,
} from '../src/utils';

const sampleLockAddress = addressFromPubKey(
  publicKeyFromPrivate(new Uint8Array(32).fill(0x11), true),
  mainnet,
);
const sampleFromAddress = addressFromPubKey(
  publicKeyFromPrivate(new Uint8Array(32).fill(0x22), true),
  mainnet,
);
const sampleErgoAddress = '9fRAWhdxEsTcdb8PhGNrZfwqa65zfkuYHAMmkQLcic1gdLSV5vA';

describe('Decred network utils', () => {
  const originalEnv = process.env.DECRED_EXPLORER_API;

  beforeEach(() => {
    process.env.DECRED_EXPLORER_API = 'https://data.dcr.pw';
    vi.restoreAllMocks();
  });

  afterAll(() => {
    process.env.DECRED_EXPLORER_API = originalEnv;
  });

  /**
   * @target buildPaymentUri should format decred: URI with amount and op_return
   * @scenario
   * - call buildPaymentUri with lock address, decimal amount, and OP_RETURN hex
   * @expected
   * - returns canonical decred:<addr>?amount=<amt>&op_return=<hex> URI
   */
  it('builds decred: payment URI with op_return parameter', () => {
    expect(buildPaymentUri(sampleLockAddress, '1.25', '00aabb')).toEqual(
      `decred:${sampleLockAddress}?amount=1.25&op_return=00aabb`,
    );
  });

  /**
   * @target generateOpReturnData should encode target chain, fees, and encoded address
   * @scenario
   * - call generateOpReturnData targeting Ergo
   * @expected
   * - returns 1-byte chain index + 8-byte bridgeFee + 8-byte networkFee + 1-byte len + address bytes
   */
  it('encodes Rosen OP_RETURN payload for target chain', async () => {
    const hex = await generateOpReturnData(NETWORKS.ergo.key, sampleErgoAddress, '50000', '100000');

    expect(hex.slice(0, 2)).toEqual('00');
    expect(hex.slice(2, 18)).toEqual(100000n.toString(16).padStart(16, '0'));
    expect(hex.slice(18, 34)).toEqual(50000n.toString(16).padStart(16, '0'));
    const addrLen = Number.parseInt(hex.slice(34, 36), 16);
    expect(hex.length).toEqual(36 + addrLen * 2);
  });

  /**
   * @target buildUnsignedLockTxHex should build a 0-input template transaction when no UTXOs are passed
   * @scenario
   * - pass lockAddress, amountAtoms, and opReturnDataHex without utxos
   * @expected
   * - serialized tx deserializes with 0 inputs, version-0 OP_RETURN output 0, and version-0 lock output 1
   */
  it('builds 0-input unsigned template transaction via dcr-ts', async () => {
    const opReturnHex = await generateOpReturnData(
      NETWORKS.ergo.key,
      sampleErgoAddress,
      '50000',
      '100000',
    );
    const rawHex = buildUnsignedLockTxHex({
      lockAddress: sampleLockAddress,
      amountAtoms: 150_000_000n,
      opReturnDataHex: opReturnHex,
    });

    const tx = Transaction.fromBytes(Buffer.from(rawHex, 'hex'));
    expect(tx.version).toEqual(1);
    expect(tx.inputs).toHaveLength(0);
    expect(tx.outputs).toHaveLength(2);
    expect(tx.outputs[0].version).toEqual(0);
    expect(tx.outputs[0].value).toEqual(0n);
    expect(Buffer.from(extractNullData(tx.outputs[0].pkScript)!).toString('hex')).toEqual(
      opReturnHex,
    );
    expect(tx.outputs[1].version).toEqual(0);
    expect(tx.outputs[1].value).toEqual(150_000_000n);
  });

  /**
   * @target buildUnsignedLockTxHex should filter unvoted UTXOs and add change when UTXOs are passed
   * @scenario
   * - pass one unvoted (1-conf) UTXO and one approved (2-conf) UTXO with fromAddress
   * @expected
   * - ignores the 1-conf UTXO, selects the 2-conf UTXO, and emits OP_RETURN + lock + change outputs
   */
  it('funds unsigned lock tx using only vote-approved (confirmations >= 2) UTXOs', async () => {
    const opReturnHex = await generateOpReturnData(
      NETWORKS.ergo.key,
      sampleErgoAddress,
      '50000',
      '100000',
    );
    const rawHex = buildUnsignedLockTxHex({
      lockAddress: sampleLockAddress,
      amountAtoms: 100_000_000n,
      opReturnDataHex: opReturnHex,
      fromAddress: sampleFromAddress,
      utxos: [
        { txId: '11'.repeat(32), index: 0, valueAtoms: 500_000_000n, confirmations: 1 },
        { txId: '22'.repeat(32), index: 1, valueAtoms: 200_000_000n, confirmations: 2 },
      ],
      feeRatio: 10,
    });

    const tx = Transaction.fromBytes(Buffer.from(rawHex, 'hex'));
    expect(tx.inputs).toHaveLength(1);
    expect(Buffer.from(tx.inputs[0].previousOutPoint.hash).reverse().toString('hex')).toEqual(
      '22'.repeat(32),
    );
    expect(tx.inputs[0].previousOutPoint.index).toEqual(1);
    expect(tx.outputs).toHaveLength(3);
    expect(tx.outputs[2].value).toBeGreaterThan(99_000_000n);
  });

  /**
   * @target generateLockTx should unwrap significantDecimals via TokenMap and produce a validated decred: payment URI
   * @scenario
   * - configure a TokenMap where native DCR has 8 decimals and wrapped rsDCR on Ergo has 6 decimals (significantDecimals = 6)
   * - call generateLockTx(getTokenMap) with wrapped amount 1_250_000n (representing 1.25 DCR)
   * @expected
   * - unwraps 1_250_000n back to 125_000_000n atoms and emits decred:<lockAddress>?amount=1.25&op_return=<hex>
   */
  it('unwraps significantDecimals via TokenMap and generates validated decred: lock payment URI', async () => {
    const tokenMap = new TokenMap();
    await tokenMap.updateConfigByJson([
      {
        [NETWORKS.decred.key]: {
          tokenId: 'dcr',
          name: 'DCR',
          decimals: 8,
          type: 'native',
          residency: 'native',
          extra: {},
        },
        [NETWORKS.ergo.key]: {
          tokenId: 'aa'.repeat(32),
          name: 'rsDCR',
          decimals: 6,
          type: 'EIP-004',
          residency: 'wrapped',
          extra: {},
        },
      },
    ]);
    const uri = await generateLockTx(async () => tokenMap)({
      amount: 1_250_000n,
      bridgeFee: 100_000n,
      networkFee: 50_000n,
      lockAddress: sampleLockAddress,
      toAddress: sampleErgoAddress,
      toChain: NETWORKS.ergo.key,
      token: {
        tokenId: 'dcr',
        name: 'DCR',
        decimals: 8,
        type: 'native',
        residency: 'native',
        extra: {},
      },
    });

    expect(uri.startsWith(`decred:${sampleLockAddress}?amount=1.25&op_return=00`)).toBe(true);

    await expect(
      generateLockTx(async () => tokenMap)({
        amount: 1n,
        bridgeFee: 100_000n,
        networkFee: 50_000n,
        lockAddress: sampleLockAddress,
        toAddress: sampleErgoAddress,
        toChain: NETWORKS.ergo.key,
        token: {
          tokenId: 'dcr',
          name: 'DCR',
          decimals: 100_000_000,
          type: 'native',
          residency: 'native',
          extra: {},
        },
      }),
    ).rejects.toThrow(/Mismatched Decred token decimals/);
  });

  it('accounts for 3-byte CompactSize varint prefix on 250..256-byte OP_RETURN payloads', () => {
    for (const payloadLen of [249, 250, 256]) {
      const rawHex = buildUnsignedLockTxHex({
        lockAddress: sampleLockAddress,
        amountAtoms: 100_000_000n,
        opReturnDataHex: 'ab'.repeat(payloadLen),
        fromAddress: sampleFromAddress,
        utxos: [{ txId: '22'.repeat(32), index: 0, valueAtoms: 200_000_000n, confirmations: 2 }],
        feeRatio: 10,
      });
      const tx = Transaction.fromBytes(Buffer.from(rawHex, 'hex'));
      const totalIn = tx.inputs.reduce((s, inp) => s + inp.valueIn, 0n);
      const totalOut = tx.outputs.reduce((s, out) => s + out.value, 0n);
      const paidFee = totalIn - totalOut;
      // Add worst-case 108-byte P2PKH signatureScript per input (unsigned script is 0 bytes)
      const signedWireSize = tx.serialize().length + tx.inputs.length * 108;
      expect(paidFee).toEqual(BigInt(signedWireSize * 10));
    }
  });

  /**
   * @target getHeight, getAddressBalance, and getFeeRatio should normalize trailing slashes and query data.dcr.pw endpoints
   * @scenario
   * - set DECRED_EXPLORER_API with trailing slash and mock global fetch for best height, quoted Insight balance, and Insight estimatefee
   * @expected
   * - strips trailing slash (no //api paths) and parses integer height, bigint balance, and atoms/byte fee ratio floored at 10
   */
  it('normalizes trailing explorer slashes and queries height, balance, and fee ratio', async () => {
    process.env.DECRED_EXPLORER_API = 'https://data.dcr.pw///';
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('987654', { status: 200 }))
      .mockResolvedValueOnce(new Response('"500000000"', { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ '6': 0.0001 }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ '6': 0.00025 }), { status: 200 }));

    expect(await getHeight()).toEqual(987654);
    expect(await getAddressBalance(sampleLockAddress)).toEqual(500_000_000n);
    expect(await getFeeRatio()).toEqual(DECRED_MIN_FEE_RATIO);
    expect(await getFeeRatio()).toEqual(25);
    expect(fetchMock).toHaveBeenNthCalledWith(1, 'https://data.dcr.pw/api/block/best/height');
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      `https://data.dcr.pw/insight/api/addr/${sampleLockAddress}/balance`,
    );
    expect(fetchMock).toHaveBeenCalledTimes(4);
  });
});
