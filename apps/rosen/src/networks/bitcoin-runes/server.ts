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

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  traceKey: 'bitcoin-runes:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  traceKey: 'bitcoin-runes:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(), {
  traceKey: 'bitcoin-runes:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  traceKey: 'bitcoin-runes:getMinTransfer',
});

export const submitTransaction = toSafeAction(submitTransactionCore, {
  traceKey: 'bitcoin-runes:submitTransaction',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  traceKey: 'bitcoin-runes:validateAddress',
});
