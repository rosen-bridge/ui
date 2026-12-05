'use server';

import { createClient } from '@vercel/kv';

import type { RosenTokens } from '@rosen-bridge/tokens';

import { env } from '@/env';
import { toSafeAction } from '@/safeServerAction';

/**
 * get rosen tokens object from redis or throw error if data is missing
 */
export const getOnChainRosenTokens = async () => {
  const redis = createClient({
    url: env.KV_REST_API_URL,
    token: env.KV_REST_API_TOKEN,
  });

  const storedTokenMap: {
    hash: string;
    tokenMap: RosenTokens;
  } | null = await redis.get('token-map');

  if (storedTokenMap) return storedTokenMap;

  throw new Error(`token-map key does not exist in redis`);
};

export const getOnChainRosenTokensWithCache = toSafeAction(getOnChainRosenTokens, {
  cache: undefined,
  traceKey: 'getOnChainRosenTokens',
});
