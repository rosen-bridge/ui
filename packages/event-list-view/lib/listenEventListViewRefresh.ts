import type { DataSource } from '@rosen-bridge/extended-typeorm';

import { refreshEventListView } from './refreshEventListView';

export type ListenEventListViewRefreshOptions = {
  /** Milliseconds to wait after a notification before refreshing */
  delay?: number;
  /** Milliseconds to wait before retrying after a connection loss or a failed refresh; disabled when omitted */
  relistenDelay?: number;
  /** Called when refreshing or listening fails */
  onError?: (error: unknown) => void;
};

/**
 * Refresh the event list view on start and whenever its source tables change;
 * notifications received within `delay` are coalesced into one refresh, and
 * refreshes never overlap.
 *
 * @param dataSource
 * @param options
 */
export const listenEventListViewRefresh = async (
  dataSource: DataSource,
  { delay = 0, relistenDelay, onError }: ListenEventListViewRefreshOptions = {},
) => {
  if (dataSource.options.type !== 'postgres') return;

  let isScheduled = false;
  let isRefreshing = false;
  let isRelistening = false;

  const scheduleRefresh = () => {
    if (isScheduled) return;
    isScheduled = true;
    if (!isRefreshing) setTimeout(refresh, delay);
  };

  const refresh = async () => {
    if (!dataSource.isInitialized) return;

    isScheduled = false;
    isRefreshing = true;

    let hasFailed = false;

    try {
      await refreshEventListView(dataSource);
    } catch (error) {
      hasFailed = true;
      onError?.(error);
    } finally {
      isRefreshing = false;
    }

    if (!dataSource.isInitialized) return;

    if (isScheduled) {
      setTimeout(refresh, delay);
    } else if (hasFailed && relistenDelay !== undefined) {
      isScheduled = true;
      setTimeout(refresh, relistenDelay);
    }
  };

  const handleNotification = (payload?: { channel?: string }) => {
    if (payload?.channel === 'event_list_view_refresh') {
      scheduleRefresh();
    }
  };

  const scheduleRelisten = () => {
    if (relistenDelay === undefined || isRelistening || !dataSource.isInitialized) return;

    isRelistening = true;

    setTimeout(async () => {
      isRelistening = false;

      if (!dataSource.isInitialized) return;

      try {
        await listen();
      } catch (error) {
        scheduleRelisten();
        onError?.(error);
      }
    }, relistenDelay);
  };

  const listen = async () => {
    const queryRunner = dataSource.createQueryRunner();

    let detach: (() => void) | undefined;

    const cleanup = async () => {
      detach?.();
      detach = undefined;
      if (!queryRunner.isReleased) {
        await queryRunner.release().catch(() => {});
      }
    };

    try {
      const connection = await queryRunner.connect();

      if (!dataSource.isInitialized) {
        return cleanup();
      }

      const onDisconnect = (error?: unknown) => {
        void cleanup().then(scheduleRelisten);
        if (error !== undefined) {
          onError?.(error);
        }
      };

      detach = () => {
        connection.off('notification', handleNotification);
        connection.off('error', onDisconnect);
        connection.off('end', onDisconnect);
      };

      connection.on('notification', handleNotification);

      await queryRunner.query(`LISTEN "event_list_view_refresh"`);

      connection.on('error', onDisconnect);
      connection.on('end', onDisconnect);
    } catch (error) {
      await cleanup();
      throw error;
    }

    scheduleRefresh();
  };

  await listen();
};
