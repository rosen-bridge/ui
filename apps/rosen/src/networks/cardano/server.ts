'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  decodeWasmValue as decodeWasmValueCore,
  generateLockTx as generateLockTxCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
  setTxWitnessSet as setTxWitnessSetCore,
} from '@rosen-network/cardano';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  traceKey: 'cardano:calculateFee',
});

export const decodeWasmValue = toSafeAction(decodeWasmValueCore, {
  cache: Infinity,
  traceKey: 'cardano:decodeWasmValue',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  traceKey: 'cardano:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  traceKey: 'cardano:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  traceKey: 'cardano:getMinTransfer',
});

export const setTxWitnessSet = toSafeAction(setTxWitnessSetCore, {
  traceKey: 'cardano:setTxWitnessSet',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  traceKey: 'cardano:validateAddress',
});
