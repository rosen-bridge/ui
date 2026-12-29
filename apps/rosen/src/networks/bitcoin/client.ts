import { BitcoinNetwork } from '@rosen-network/bitcoin/dist/client';

import { env } from '@/env';
import { fromSafeAction } from '@/safeServerAction';

import { LOCK_ADDRESSES } from '../../../configs';
import * as actions from './server';

export const bitcoin = new BitcoinNetwork({
  esploraUrl: env.NEXT_PUBLIC_BITCOIN_ESPLORA_API,
  lockAddress: LOCK_ADDRESSES.bitcoin,
  nextHeightInterval: 1,
  ...fromSafeAction(actions),
});
