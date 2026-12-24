'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  generateLockTx as generateLockTxCore,
  getAddressBalance as getAddressBalanceCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
  submitTransaction as submitTransactionCore,
} from '@rosen-network/doge';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

import {
  calculateFeeArgsSchema,
  generateUtxoLockTxArgsSchema,
  getAddressBalanceArgsSchema,
  getMaxTransferArgsSchema,
  getMinTransferArgsSchema,
  submitTransactionArgsSchema,
  validateAddressArgsSchema,
} from '../schema';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  schema: calculateFeeArgsSchema,
  traceKey: 'doge:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateUtxoLockTxArgsSchema,
  traceKey: 'doge:generateLockTx',
});

export const getAddressBalance = toSafeAction(getAddressBalanceCore, {
  cache: 3000,
  schema: getAddressBalanceArgsSchema,
  traceKey: 'doge:getAddressBalance',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  schema: getMaxTransferArgsSchema,
  traceKey: 'doge:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'doge:getMinTransfer',
});

export const submitTransaction = toSafeAction(submitTransactionCore, {
  schema: submitTransactionArgsSchema,
  traceKey: 'doge:submitTransaction',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'doge:validateAddress',
});
