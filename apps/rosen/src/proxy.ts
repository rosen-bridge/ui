import { type NextRequest, NextResponse } from 'next/server';

import * as Sentry from '@sentry/nextjs';
import { Ratelimit } from '@upstash/ratelimit';
import { ipAddress } from '@vercel/functions';
import { kv } from '@vercel/kv';

import { env } from '@/env';

type Duration = Parameters<typeof Ratelimit.slidingWindow>[1];

const rateLimit = (() => {
  if (!env.RATE_LIMIT_REQUESTS || !env.RATE_LIMIT_WINDOW) return;
  return new Ratelimit({
    redis: kv,
    limiter: Ratelimit.slidingWindow(env.RATE_LIMIT_REQUESTS, env.RATE_LIMIT_WINDOW as Duration),
    /**
     * Pass the request through rather than wait out the 5s default.
     */
    timeout: 1000,
  });
})();

/**
 * check if origin is an allowed origin from CORS perspective
 * @param origin
 */
const isOriginAllowed = (origin: string) =>
  env.ALLOWED_ORIGINS.includes('*') || env.ALLOWED_ORIGINS.includes(origin);

/**
 * get a headers object through which CORS can be enabled
 * @param origin
 */
const getCORSHeaders = (origin: string) => {
  const responseHeaders = new Headers();
  responseHeaders.append('Access-Control-Allow-Methods', 'GET');
  responseHeaders.append('Access-Control-Allow-Headers', 'Content-Type');
  responseHeaders.append('Access-Control-Allow-Origin', origin);

  return responseHeaders;
};

export async function proxy(request: NextRequest) {
  const ip = ipAddress(request) ?? '127.0.0.1';

  const isApi = request.nextUrl.pathname.startsWith('/api/');

  try {
    const success = (await rateLimit?.limit(ip))?.success ?? true;

    if (!success) {
      if (isApi) return Response.json('Too many requests', { status: 429 });

      return new Response('Too many requests', {
        status: 429,
        headers: { 'Content-Type': 'text/plain' },
      });
    }
  } catch (error) {
    /**
     * Fail open. This runs on every API route and server action, so an error
     * here would take the whole app down, and a broken rate limiter is no
     * reason to stop serving requests.
     */
    Sentry.withScope((scope) => {
      scope.setTag('layer', 'rate-limit');
      scope.setLevel('warning');
      Sentry.captureException(error);
    });
  }

  const origin = isApi && request.headers.get('Origin');

  if (origin && isOriginAllowed(origin)) {
    return NextResponse.next({ headers: getCORSHeaders(origin) });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/:path*',
    {
      source: '/:path*',
      has: [{ type: 'header', key: 'next-action' }],
    },
    {
      source: '/:path*',
      has: [{ type: 'header', key: 'content-type', value: 'multipart/form-data.*' }],
    },
  ],
};
