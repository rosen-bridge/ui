'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  generateLockTx as generateLockTxCore,
  getMinTransferCreator,
} from '@rosen-network/firo';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  traceKey: 'firo:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore, {
  traceKey: 'firo:generateLockTx',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  traceKey: 'firo:getMinTransfer',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  traceKey: 'firo:validateAddress',
});
