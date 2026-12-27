'use server';

import { getTokensByIdsArgsSchema } from '@/networks/schema';
import { toSafeAction } from '@/safeServerAction';

import { getTokensByIds as getTokensByIdsBase } from './services';

export const getTokensByIds = toSafeAction(getTokensByIdsBase, {
  schema: getTokensByIdsArgsSchema,
  traceKey: 'getTokensByIds',
});
