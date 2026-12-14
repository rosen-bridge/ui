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

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  traceKey: 'doge:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  traceKey: 'doge:generateLockTx',
});

export const getAddressBalance = toSafeAction(getAddressBalanceCore, {
  cache: 3000,
  traceKey: 'doge:getAddressBalance',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  traceKey: 'doge:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  traceKey: 'doge:getMinTransfer',
});

export const submitTransaction = toSafeAction(submitTransactionCore, {
  traceKey: 'doge:submitTransaction',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  traceKey: 'doge:validateAddress',
});
