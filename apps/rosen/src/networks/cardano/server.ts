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

import {
  calculateFeeArgsSchema,
  decodeWasmValueArgsSchema,
  generateCardanoLockTxArgsSchema,
  getMaxTransferArgsSchema,
  getMinTransferArgsSchema,
  setTxWitnessSetArgsSchema,
  validateAddressArgsSchema,
} from '../schema';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  schema: calculateFeeArgsSchema,
  traceKey: 'cardano:calculateFee',
});

export const decodeWasmValue = toSafeAction(decodeWasmValueCore, {
  cache: Infinity,
  schema: decodeWasmValueArgsSchema,
  traceKey: 'cardano:decodeWasmValue',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateCardanoLockTxArgsSchema,
  traceKey: 'cardano:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  schema: getMaxTransferArgsSchema,
  traceKey: 'cardano:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'cardano:getMinTransfer',
});

export const setTxWitnessSet = toSafeAction(setTxWitnessSetCore, {
  schema: setTxWitnessSetArgsSchema,
  traceKey: 'cardano:setTxWitnessSet',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'cardano:validateAddress',
});
