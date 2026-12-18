import type { AbstractLogger } from '@rosen-bridge/abstract-logger';
import type { TokenMap } from '@rosen-bridge/tokens';
import { Axios } from '@rosen-clients/rate-limited-axios';
import { NETWORKS } from '@rosen-ui/constants';

import { AbstractDataAdapter } from './abstracts';
import type { ChainAssetBalance } from './types';

export class DecredExplorerDataAdapter extends AbstractDataAdapter {
  chain = NETWORKS.decred.key;
  protected client: Axios;

  constructor(
    protected addresses: string[],
    protected tokenMap: TokenMap,
    protected url: string = 'https://data.dcr.pw',
    logger?: AbstractLogger,
  ) {
    super(addresses, tokenMap, logger);

    this.client = new Axios({
      baseURL: url,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  /**
   * Fetches raw chain assets for a given Decred address via Insight balance endpoint.
   *
   * @param {string} address - target Decred address
   * @returns {Promise<ChainAssetBalance[]>} list of asset balances for the address
   */
  getAddressAssets = async (address: string): Promise<ChainAssetBalance[]> => {
    const response = await this.client.get<number | string>(`/insight/api/addr/${address}/balance`);
    return [
      {
        assetId: NETWORKS.decred.nativeToken,
        balance: BigInt(response.data),
      },
    ];
  };

  /**
   * Returns the raw total supply of a wrapped token on Decred (native-only chain).
   *
   * @returns The raw total supply as a bigint
   */
  getRawTotalSupply = async () => 0n;
}
