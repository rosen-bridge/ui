import { addKnownErrorConstructor, deserializeError, serializeError } from 'serialize-error';
import type { ZodType } from 'zod';

import JsonBigInt from '@rosen-bridge/json-bigint';

export type SafeResponse<Result> =
  | {
      ok: true;
      result: Result;
      cache?: number;
    }
  | {
      ok: false;
      error: unknown;
    };

export type SafeAction<Args extends unknown[], Result> = (
  ...args: Args
) => Promise<SafeResponse<Result>>;

type AnySafeAction = SafeAction<never[], unknown>;

type UnsafeAction<Action> =
  Action extends SafeAction<infer Args, infer Result> ? (...args: Args) => Promise<Result> : never;

type FromSafeAction<Input> = Input extends AnySafeAction
  ? UnsafeAction<Input>
  : { [Name in keyof Input]: UnsafeAction<Input[Name]> };

type SafeActionOptions<Args extends unknown[]> = {
  cache?: number;
  schema?: ZodType<Args>;
  traceKey?: string;
};

type CreateSafeActionConfig = {
  cacheSize?: number;
  errors?: Record<string, new (...args: never[]) => Error>;
  deserializeError?: (error: unknown) => Error;
  serializeError?: (error: unknown) => unknown;
  onError?: (error: unknown, traceKey?: string, args?: unknown[]) => unknown;
};

const createStore = <T>(size: number) => {
  const entries = new Map<string, { promise: Promise<T>; expiresAt: number }>();

  return (key: string, run: () => Promise<T>, ttl: (value: T) => number | undefined) => {
    const hit = entries.get(key);

    if (hit && hit.expiresAt > Date.now()) return hit.promise;

    const entry = {
      promise: run(),
      expiresAt: Infinity,
    };

    entries.delete(key);

    entries.set(key, entry);

    if (entries.size > size) {
      const [oldest] = entries.keys();
      entries.delete(oldest);
    }

    const settle = (keep = 0) => {
      if (entries.get(key) !== entry) return;
      if (keep > 0) entry.expiresAt = Date.now() + keep;
      else entries.delete(key);
    };

    entry.promise.then(
      (value) => settle(ttl(value)),
      () => settle(),
    );

    return entry.promise;
  };
};

type Store<T> = ReturnType<typeof createStore<T>>;

export const createSafeAction = ({
  cacheSize = 1000,
  errors = {},
  deserializeError: deserialize = deserializeError,
  serializeError: serialize = serializeError,
  onError,
}: CreateSafeActionConfig) => {
  for (const [name, ErrorClass] of Object.entries(errors)) {
    Object.defineProperty(ErrorClass, 'name', { value: name });
    try {
      addKnownErrorConstructor(ErrorClass as never);
    } catch {
      // already registered
    }
  }

  const toSafeAction = <Args extends unknown[], Result>(
    action: (...args: Args) => Promise<Result>,
    { cache, schema, traceKey }: SafeActionOptions<NoInfer<Args>> = {},
  ): SafeAction<Args, Awaited<Result>> => {
    const store = cache ? createStore<{ result: Awaited<Result>; at: number }>(cacheSize) : null;

    const run = async (args: Args) => {
      try {
        const input = schema ? schema.parse(args) : args;
        return { result: structuredClone(await action(...input)), at: Date.now() };
      } catch (error) {
        try {
          await onError?.(error, traceKey, args);
        } catch {
          // a failing reporter must not replace the original error
        }
        throw error;
      }
    };

    return async (...args) => {
      try {
        const { result, at } = store
          ? await store(
              JsonBigInt.stringify(args),
              () => run(args),
              () => cache,
            )
          : await run(args);
        return {
          ok: true,
          result,
          cache: cache && cache - (Date.now() - at),
        };
      } catch (error) {
        return {
          ok: false,
          error: serialize(error),
        };
      }
    };
  };

  const stores = new WeakMap<AnySafeAction, Store<SafeResponse<unknown>>>();

  const fromSafeAction = <Input extends AnySafeAction | Record<string, AnySafeAction>>(
    input: Input,
  ): FromSafeAction<Input> => {
    if (typeof input !== 'function') {
      return Object.fromEntries(
        Object.entries(input).map(([name, action]) => [name, fromSafeAction(action)]),
      ) as FromSafeAction<Input>;
    }

    const action = input as SafeAction<unknown[], unknown>;

    const store = stores.get(action) ?? createStore(cacheSize);

    stores.set(action, store);

    return (async (...args: unknown[]) => {
      const response = await store(
        JsonBigInt.stringify(args),
        () => action(...args),
        (value) => (value?.ok ? value.cache : 0),
      );

      if (response.ok) return response.result;

      throw deserialize(response.error);
    }) as FromSafeAction<Input>;
  };

  return { toSafeAction, fromSafeAction };
};
