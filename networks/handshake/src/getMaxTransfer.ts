import type { TokenMap } from '@rosen-bridge/tokens';
import { NETWORKS } from '@rosen-ui/constants';
import type { Network, RosenAmountValue } from '@rosen-ui/types';

import { MAX_TX_FEE } from './constants';
import { generateOpReturnData, getDataOutputsValue } from './utils';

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

    const opReturnData = await generateOpReturnData(
      eventData.toChain,
      eventData.toAddress,
      // We don't care about the actual op return data and only need the length
      '0',
      '0',
    );
    const wrappedCosts = tokenMap.wrapAmount(
      NETWORKS.handshake.nativeToken,
      MAX_TX_FEE + getDataOutputsValue(opReturnData),
      NETWORKS.handshake.key,
    ).amount;
    const offset = isNative ? wrappedCosts : 0n;
    const amount = balance - offset;
    return amount < 0n ? 0n : amount;
  };
