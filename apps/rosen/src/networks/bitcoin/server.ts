'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  generateLockTx as generateLockTxCore,
  getAddressBalance as getAddressBalanceCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
  submitTransaction as submitTransactionCore,
} from '@rosen-network/bitcoin';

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
  traceKey: 'bitcoin:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateUtxoLockTxArgsSchema,
  traceKey: 'bitcoin:generateLockTx',
});

export const getAddressBalance = toSafeAction(getAddressBalanceCore, {
  cache: 3000,
  schema: getAddressBalanceArgsSchema,
  traceKey: 'bitcoin:getAddressBalance',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  schema: getMaxTransferArgsSchema,
  traceKey: 'bitcoin:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'bitcoin:getMinTransfer',
});

export const submitTransaction = toSafeAction(submitTransactionCore, {
  schema: submitTransactionArgsSchema,
  traceKey: 'bitcoin:submitTransaction',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'bitcoin:validateAddress',
});
