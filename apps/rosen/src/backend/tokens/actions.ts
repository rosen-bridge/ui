'use server';

import { toSafeAction } from '@/safeServerAction';

import { getTokensByIdsArgsSchema } from '@/networks/schema';
import { getTokensByIds as getTokensByIdsBase } from './services';

export const getTokensByIds = toSafeAction(getTokensByIdsBase, {
  schema: getTokensByIdsArgsSchema,
  traceKey: 'getTokensByIds',
});
