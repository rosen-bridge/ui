import type { AbstractLogger } from '@rosen-bridge/abstract-logger';
import { type Dependency, ServiceAction, ServiceStatus } from '@rosen-bridge/service-manager';
import { AssetAggregator, type NetworkItem } from '@rosen-ui/asset-aggregator';
import type { AssetBalance } from '@rosen-ui/asset-data-adapter';
import { NETWORKS } from '@rosen-ui/constants';

import { configs } from '../configs';
import type { ChainChoices, ChainsKeys } from '../types';
import {
  AbstractAssetAggregatorService,
  AbstractAssetDataAdapterService,
  AbstractDBService,
  AbstractTokenMapService,
} from './abstracts';
import { AbstractRedisService } from './abstracts/abstractRedisService';

export class AssetAggregatorService extends AbstractAssetAggregatorService {
  static serviceName = AbstractAssetAggregatorService.name;
  protected assetAggregator: AssetAggregator;

  protected dependencies: Dependency[] = [
    {
      serviceName: AbstractAssetDataAdapterService.name,
      allowedStatuses: [ServiceStatus.running],
      action: ServiceAction.start,
    },
    {
      serviceName: AbstractTokenMapService.name,
      allowedStatuses: [ServiceStatus.running, ServiceStatus.started, ServiceStatus.dormant],
      action: ServiceAction.assemble,
    },
    {
      serviceName: AbstractRedisService.name,
      allowedStatuses: [ServiceStatus.running, ServiceStatus.started],
      action: ServiceAction.start,
    },
    {
      serviceName: AbstractDBService.name,
      allowedStatuses: [ServiceStatus.running, ServiceStatus.started, ServiceStatus.dormant],
      action: ServiceAction.assemble,
    },
  ];

  /**
   * Assembles the service by initializing dependencies
   * @async
   * @returns {Promise<boolean>} Resolves to `true` when the assembly is successfully completed.
   */
  protected assemble = async (): Promise<boolean> => {
    this.assetAggregator = new AssetAggregator(
      AbstractTokenMapService.getInstance().getTokenMap(),
      AbstractDBService.getInstance().getDataSource(),
      this.getChainAssetBalance,
      this.logger.child('assetAggregator'),
    );
    this.setStatus(ServiceStatus.dormant);
    return true;
  };

  /**
   * Protected constructor
   * @param {AbstractLogger} [logger] - Optional logger instance for recording service operations.
   */
  protected constructor(logger?: AbstractLogger) {
    super(logger);
  }

  /**
   * Initializes the singleton instance of AssetAggregatorService
   *
   * @static
   * @param {AbstractLogger} [logger]
   * @memberof AssetAggregatorService
   */
  static readonly init = async (logger?: AbstractLogger) => {
    AbstractAssetAggregatorService.instance ??= new AssetAggregatorService(logger);
  };

  /**
   * Stores all tokens of the token map in the database
   *
   * @returns void
   */
  protected preStart = async () => {
    await this.assetAggregator.updateTokens();
  };

  /**
   * Fetches balances from Redis for all active chains
   *
   * @returns asset balances grouped by chain
   */
  protected getChainAssetBalance = async (): Promise<
    Partial<Record<NetworkItem, AssetBalance>>
  > => {
    const assetBalances: Partial<Record<NetworkItem, AssetBalance>> = {};

    await Promise.all(
      Object.keys(configs.chains).map(async (chainKey) => {
        const chain = chainKey as ChainsKeys;
        if (chain === NETWORKS.ergo.key || configs.chains[chain].active) {
          const data =
            await AbstractRedisService.getInstance().getFromRedis<AssetBalance>(chainKey);
          if (data) {
            assetBalances[chain as ChainChoices] = data;
          }
        }
      }),
    );

    return assetBalances;
  };

  /**
   * Builds a list of asynchronous tasks for active chains.
   *
   * @returns {Task[]}
   */
  protected getTasks = () => {
    return [
      {
        fn: () => this.assetAggregator.update(),
        interval: configs.dataAggregator.interval * 1000,
      },
    ];
  };

  /**
   * Performs necessary cleanup after stopping the service,
   *
   * @returns void
   */
  protected postStop = async () => {};
}
