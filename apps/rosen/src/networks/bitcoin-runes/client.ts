import { BitcoinRunesNetwork } from '@rosen-network/bitcoin-runes/dist/client';
import { NETWORKS } from '@rosen-ui/constants';

import { env } from '@/env';
import { fromSafeAction } from '@/safeServerAction';

import { LOCK_ADDRESSES } from '../../../configs';
import * as actions from './server';

export const bitcoinRunes = new BitcoinRunesNetwork({
  esploraUrl: env.NEXT_PUBLIC_BITCOIN_ESPLORA_API,
  lockAddress: LOCK_ADDRESSES[NETWORKS['bitcoin-runes'].key],
  nextHeightInterval: 1,
  ...fromSafeAction(actions),
});
