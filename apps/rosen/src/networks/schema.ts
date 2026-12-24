import { z } from 'zod';

import { NETWORKS_KEYS } from '@rosen-ui/constants';
import type { Network as NetworkName } from '@rosen-ui/types';

const MAX_AMOUNT = 2n ** 128n;

const addressSchema = z
  .string()
  .min(26)
  .max(1024)
  .regex(/^[a-zA-Z0-9]+$/);

const evmAddressSchema = z.string().regex(/^0x[0-9a-fA-F]{40}$/);

const draftAddressSchema = z.string().max(1024);

const hexSchema = (maxLength: number) =>
  z
    .string()
    .max(maxLength)
    .regex(/^(?:[0-9a-fA-F]{2})+$/);

const hashSchema = z.string().regex(/^[0-9a-fA-F]{64}$/);

export const tokenIdSchema = z
  .string()
  .max(200)
  .regex(/^[a-zA-Z0-9._:-]+$/);

const amountSchema = z.bigint().positive().max(MAX_AMOUNT);

const quantitySchema = z.bigint().nonnegative().max(MAX_AMOUNT);

export const networkNameSchema = z.enum(NETWORKS_KEYS as [NetworkName, ...NetworkName[]]);

export const rosenTokenSchema = z.object({
  tokenId: tokenIdSchema,
  name: z.string().max(100),
  decimals: z.int().min(0).max(36),
  type: z.string().max(32),
  residency: z.enum(['native', 'wrapped']),
  extra: z.record(z.string().max(32), z.union([z.string().max(200), z.number(), z.boolean()])),
});

const lockTxParamsSchema = z.object({
  amount: amountSchema,
  bridgeFee: quantitySchema,
  lockAddress: addressSchema,
  networkFee: quantitySchema,
  toAddress: addressSchema,
  toChain: networkNameSchema,
  token: rosenTokenSchema,
});

export const calculateFeeArgsSchema = z.tuple([
  networkNameSchema,
  tokenIdSchema,
  z.int().min(0).max(1000),
  hashSchema,
]);

export const generateLockTxArgsSchema = z.tuple([lockTxParamsSchema]);

export const generateUtxoLockTxArgsSchema = z.tuple([
  lockTxParamsSchema.extend({
    fromAddress: addressSchema,
  }),
]);

export const generateEvmLockTxArgsSchema = z.tuple([
  lockTxParamsSchema.extend({
    fromAddress: evmAddressSchema,
    fromChain: networkNameSchema,
    lockAddress: evmAddressSchema,
  }),
]);

export const getAddressBalanceArgsSchema = z.tuple([addressSchema]);

export const getMaxTransferArgsSchema = z.tuple([
  z.object({
    balance: quantitySchema,
    isNative: z.boolean(),
    eventData: z.object({
      toChain: networkNameSchema,
      fromAddress: addressSchema,
      toAddress: draftAddressSchema.nullish().transform((address) => address ?? ''),
    }),
  }),
]);

export const getMinTransferArgsSchema = z.tuple([rosenTokenSchema, networkNameSchema, hashSchema]);

export const getTokensByIdsArgsSchema = z.tuple([z.array(tokenIdSchema).max(1000)]);

export const submitTransactionArgsSchema = z.union([
  z.tuple([hexSchema(1_000_000).regex(/^70736274ff/i), z.literal('hex')]),
  z.tuple([
    z
      .string()
      .max(1_000_000)
      .regex(/^cHNidP[a-zA-Z0-9+/]*={0,2}$/),
    z.literal('base64'),
  ]),
]);

export const validateAddressArgsSchema = z.tuple([networkNameSchema, draftAddressSchema]);

export const decodeWasmValueArgsSchema = z.tuple([hexSchema(200_000)]);

export const generateCardanoLockTxArgsSchema = z.tuple([
  lockTxParamsSchema.extend({
    fromAddress: addressSchema,
    walletUtxos: z.array(hexSchema(100_000)).max(5000),
  }),
]);

export const setTxWitnessSetArgsSchema = z.tuple([hexSchema(100_000), hexSchema(100_000)]);

const boxValueSchema = z.string().regex(/^\d{1,20}$/);

const boxSchema = z.looseObject({
  boxId: hashSchema,
  transactionId: hashSchema,
  index: z.int().nonnegative(),
  ergoTree: hexSchema(10_000),
  creationHeight: z.int().nonnegative(),
  value: boxValueSchema,
  assets: z.array(z.looseObject({ tokenId: hashSchema, amount: boxValueSchema })).max(1000),
  additionalRegisters: z.record(z.string().regex(/^R[4-9]$/), hexSchema(10_000)),
});

export const generateErgoLockTxArgsSchema = z.tuple([
  lockTxParamsSchema.extend({
    fromAddress: addressSchema,
    walletUtxos: z.array(boxSchema).max(5000),
  }),
]);

export const generateRunesLockTxArgsSchema = z.tuple([
  lockTxParamsSchema.extend({
    fromAddress: addressSchema,
    fromPaymentAddress: addressSchema,
    internalPubkey: z.string().regex(/^[0-9a-fA-F]{64}([0-9a-fA-F]{2})?$/),
  }),
]);
