import * as Sentry from '@sentry/nextjs';
import { serializeError } from 'serialize-error';

import { InsufficientAssetsError } from '@rosen-network/base/dist/handleUncoveredAssets';

import { createSafeAction } from './safeServerAction';

export const { toSafeAction, fromSafeAction } = createSafeAction({
  errors: {
    InsufficientAssetsError,
  },
  serializeError(error) {
    const fallback = {
      name: 'Error',
      message: 'Unknown server error',
    };
    try {
      return serializeError(error, { useToJSON: false, maxDepth: 3 }) || fallback;
    } catch {
      return fallback;
    }
  },
  onError(error, traceKey, args) {
    if (error instanceof InsufficientAssetsError) return;

    Sentry.withScope((scope) => {
      scope.setTag('layer', 'server-action');

      scope.setTag('action', traceKey);

      const context: Record<string, unknown> = { traceKey };

      args?.forEach((arg, index) => {
        context[`arg${index}`] = arg;
      });

      scope.setContext('safeAction', context);

      scope.setLevel('error');

      if (error instanceof Error && error.name === 'ZodError') {
        scope.setFingerprint(['server-action-schema']);
      }

      Sentry.captureException(error);
    });
  },
});
