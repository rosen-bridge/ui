/**
 * TODO: remove the inline Biome comment
 * local:ergo/rosen-bridge/ui#441
 */
// biome-ignore lint/style/useNodejsImportProtocol: Replace with a browser-compatible package
import crypto from 'crypto';

import { TokenMap } from '@rosen-bridge/tokens';

import { env } from '@/env';
import { fromSafeAction } from '@/safeServerAction';

import { getOnChainRosenTokensWithCache } from './getOnChainRosenTokens';

let tokenMap: TokenMap;

/**
 * get a TokenMap instance using the Rosen TokenMapObject in the client.
 */
export const getTokenMap = async () => {
  if (env.NEXT_PUBLIC_USE_OCTM) {
    const storedTokenMap = await fromSafeAction(getOnChainRosenTokensWithCache)();

    if (!tokenMap) {
      tokenMap = new TokenMap();
    }

    const tokenMapJSON = JSON.stringify(tokenMap.getConfig());
    const tokenMapHash = crypto.hash('sha256', tokenMapJSON);

    if (tokenMapHash !== storedTokenMap.hash) {
      await tokenMap.updateConfigByJson(storedTokenMap.tokenMap);
    }
  } else {
    if (tokenMap) return tokenMap;
    const { TOKENS } = await import('../../configs');
    tokenMap = new TokenMap();
    await tokenMap.updateConfigByJson(TOKENS);
  }

  return tokenMap;
};
