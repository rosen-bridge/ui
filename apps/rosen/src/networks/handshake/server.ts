'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  generateLockTx as generateLockTxCore,
  getMinTransferCreator,
} from '@rosen-network/handshake';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

import {
  calculateFeeArgsSchema,
  generateLockTxArgsSchema,
  getMinTransferArgsSchema,
  validateAddressArgsSchema,
} from '../schema';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  schema: calculateFeeArgsSchema,
  traceKey: 'handshake:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateLockTxArgsSchema,
  traceKey: 'handshake:generateLockTx',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'handshake:getMinTransfer',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'handshake:validateAddress',
});
