import { DecredNetwork } from '@rosen-network/decred/dist/client';

import { fromSafeAction } from '@/safeServerAction';

import { LOCK_ADDRESSES } from '../../../configs';
import * as actions from './server';

export const decred = new DecredNetwork({
  lockAddress: LOCK_ADDRESSES.decred,
  nextHeightInterval: 5,
  ...fromSafeAction(actions),
});
