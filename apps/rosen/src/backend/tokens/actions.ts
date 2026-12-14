'use server';

import { toSafeAction } from '@/safeServerAction';

import { getTokensByIds as getTokensByIdsBase } from './services';

export const getTokensByIds = toSafeAction(getTokensByIdsBase, {
  traceKey: 'getTokensByIds',
});
