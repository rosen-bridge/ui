import { CardanoNetwork } from '@rosen-network/cardano/dist/client';

import { fromSafeAction } from '@/safeServerAction';

import { LOCK_ADDRESSES } from '../../../configs';
import * as actions from './server';

export const cardano = new CardanoNetwork({
  lockAddress: LOCK_ADDRESSES.cardano,
  nextHeightInterval: 30,
  sdkLoader: async () => fromSafeAction(actions),
});
