'use server';

import { validateAddress as validateAddressCore } from '@rosen-network/base';
import {
  calculateFee as calculateFeeCore,
  getMaxTransferCreator as getMaxTransferCore,
  getMinTransferCreator,
} from '@rosen-network/ethereum';
import { generateLockTx as generateLockTxCore } from '@rosen-network/evm';

import { toSafeAction } from '@/safeServerAction';
import { getTokenMap } from '@/tokenMap/getServerTokenMap';

import {
  calculateFeeArgsSchema,
  generateEvmLockTxArgsSchema,
  getMaxTransferArgsSchema,
  getMinTransferArgsSchema,
  validateAddressArgsSchema,
} from '../schema';

export const calculateFee = toSafeAction(calculateFeeCore, {
  cache: 10 * 60 * 1000,
  schema: calculateFeeArgsSchema,
  traceKey: 'ethereum:calculateFee',
});

export const generateLockTx = toSafeAction(generateLockTxCore(getTokenMap), {
  schema: generateEvmLockTxArgsSchema,
  traceKey: 'ethereum:generateLockTx',
});

export const getMaxTransfer = toSafeAction(getMaxTransferCore(getTokenMap), {
  schema: getMaxTransferArgsSchema,
  traceKey: 'ethereum:getMaxTransfer',
});

export const getMinTransfer = toSafeAction(getMinTransferCreator(getTokenMap), {
  schema: getMinTransferArgsSchema,
  traceKey: 'ethereum:getMinTransfer',
});

export const validateAddress = toSafeAction(validateAddressCore, {
  cache: Infinity,
  schema: validateAddressArgsSchema,
  traceKey: 'ethereum:validateAddress',
});
