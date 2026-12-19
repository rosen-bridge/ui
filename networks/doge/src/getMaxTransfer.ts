import type { TokenMap } from '@rosen-bridge/tokens';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network, RosenAmountValue } from '@rosen-ui/types';

import {
  estimateTxSize,
  generateOpReturnData,
  getAddressUtxos,
  getFeeRatio,
  getMinimumMeaningfulDoge,
} from './utils';

export const getMaxTransferCreator =
  (getTokenMap: () => Promise<TokenMap>) =>
  async ({
    balance,
    isNative,
    eventData,
  }: {
    balance: RosenAmountValue;
    isNative: boolean;
    eventData: {
      toChain: Network;
      fromAddress: string;
      toAddress: string;
    };
  }) => {
    const tokenMap = await getTokenMap();
    if (!eventData.toAddress) return 0n;

    const feeRatio = await getFeeRatio();
    const opRetrunDataLength = (
      await generateOpReturnData(
        eventData.toChain,
        eventData.toAddress,
        // We don't care about the actual op return data and only need the length
        '0',
        '0',
      )
    ).length;
    const utxos = await getAddressUtxos(eventData.fromAddress);
    const estimatedTxSize = await estimateTxSize(
      /**
       * When getting max transfer, probably all of the utxos are going to be
       * spent
       */
      utxos.length,
      2,
      opRetrunDataLength,
    );
    const estimatedFee = Math.ceil(estimatedTxSize * feeRatio);
    const minDoge = getMinimumMeaningfulDoge(feeRatio);

    const offset = tokenMap.wrapAmount(
      NETWORKS.doge.nativeToken,
      BigInt(estimatedFee) + minDoge,
      NETWORKS.doge.key,
    ).amount;

    if (balance < 0n || !isNative) return 0n;

    /**
     * We need to subtract (utxos.length + 1) from the calculated value because
     * of a bug in doge box selection
     *
     * local:ergo/rosen-bridge/utils#204
     */
    const amount = balance - offset - BigInt(utxos.length + 1);
    return amount < 0n ? 0n : amount;
  };
