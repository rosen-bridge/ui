'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  generateLockTx as generateLockTxCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
  submitTransaction as submitTransactionCore,
} from '@rosen-network/bitcoin-runes';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

import {
  calculateFeeArgsSchema,
  generateRunesLockTxArgsSchema,
  getMaxTransferArgsSchema,
  getMinTransferArgsSchema,
  submitTransactionArgsSchema,
  validateAddressArgsSchema,
} from '../schema';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  schema: calculateFeeArgsSchema,
  traceKey: 'bitcoin-runes:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateRunesLockTxArgsSchema,
  traceKey: 'bitcoin-runes:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(), {
  schema: getMaxTransferArgsSchema,
  traceKey: 'bitcoin-runes:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'bitcoin-runes:getMinTransfer',
});

export const submitTransaction = toSafeAction(submitTransactionCore, {
  schema: submitTransactionArgsSchema,
  traceKey: 'bitcoin-runes:submitTransaction',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'bitcoin-runes:validateAddress',
});
