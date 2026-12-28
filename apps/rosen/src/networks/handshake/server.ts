'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  generateLockTx as generateLockTxCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
} from '@rosen-network/handshake';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  traceKey: 'handshake:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  traceKey: 'handshake:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  traceKey: 'handshake:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  traceKey: 'handshake:getMinTransfer',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  traceKey: 'handshake:validateAddress',
});
