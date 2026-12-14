import * as Sentry from '@sentry/nextjs';

import { env } from '@/env';

Sentry.init({
  dsn: env.NEXT_PUBLIC_SENTRY_DSN,
  denyUrls: [/^((chrome|moz|safari(-web)?)-extension|webkit-masked-url):\/\//i],
  integrations: [Sentry.replayIntegration(), Sentry.extraErrorDataIntegration()],
  tracesSampleRate: 1,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
