import { BitcoinNetwork } from '@rosen-network/bitcoin/dist/client';

import { fromSafeAction } from '@/safeServerAction';

import { LOCK_ADDRESSES } from '../../../configs';
import * as actions from './server';

export const bitcoin = new BitcoinNetwork({
  lockAddress: LOCK_ADDRESSES.bitcoin,
  nextHeightInterval: 1,
  sdkLoader: async () => fromSafeAction(actions),
});
