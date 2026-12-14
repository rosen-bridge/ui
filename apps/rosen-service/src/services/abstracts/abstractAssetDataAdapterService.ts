import { PeriodicTaskService } from '@rosen-bridge/service-manager';
import type { ChainsAdapters } from '@rosen-ui/asset-data-adapter';

export abstract class AbstractAssetDataAdapterService extends PeriodicTaskService {
  protected static instance: AbstractAssetDataAdapterService;
  static name = 'AssetDataAdapter';
  protected adapters: { [key: string]: ChainsAdapters } = {};

  /**
   * Returns the singleton instance of AbstractAssetDataAdapterService
   *
   * @static
   * @return {AbstractAssetDataAdapterService}
   * @memberof AbstractAssetDataAdapterService
   */
  static getInstance = (): AbstractAssetDataAdapterService => {
    return AbstractAssetDataAdapterService.instance;
  };

  /**
   * Fetches the total supply of the wrapped tokens which are not stored yet and
   * stores them in the database
   *
   * @returns void
   */
  abstract updateTotalSupply: () => Promise<void>;
}
