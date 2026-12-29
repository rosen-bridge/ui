'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  finalizeTransaction as finalizeTransactionCore,
  generateLockTx as generateLockTxCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
} from '@rosen-network/bitcoin';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

import {
  calculateFeeArgsSchema,
  finalizeTransactionArgsSchema,
  generateUtxoLockTxArgsSchema,
  getMaxTransferArgsSchema,
  getMinTransferArgsSchema,
  validateAddressArgsSchema,
} from '../schema';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  schema: calculateFeeArgsSchema,
  traceKey: 'bitcoin:calculateFee',
});

export const finalizeTransaction = toSafeAction(finalizeTransactionCore, {
  schema: finalizeTransactionArgsSchema,
  traceKey: 'bitcoin:finalizeTransaction',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateUtxoLockTxArgsSchema,
  traceKey: 'bitcoin:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  schema: getMaxTransferArgsSchema,
  traceKey: 'bitcoin:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'bitcoin:getMinTransfer',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'bitcoin:validateAddress',
});
