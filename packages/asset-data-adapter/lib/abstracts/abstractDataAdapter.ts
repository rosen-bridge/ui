import { type AbstractLogger, DummyLogger } from '@rosen-bridge/abstract-logger';
import type { TokenMap } from '@rosen-bridge/tokens';
import type { Network } from '@rosen-ui/types';

import type { AssetBalance, ChainAssetBalance, TotalSupply } from '../types';

export abstract class AbstractDataAdapter {
  abstract chain: Network;

  constructor(
    protected addresses: string[],
    protected tokenMap: TokenMap,
    protected readonly logger: AbstractLogger = new DummyLogger(),
  ) {}

  /**
   * Aggregates balances of all tracked addresses into a list of assets.
   * Every token of the chain in the token map has a key in the result,
   * with an empty list when no tracked address holds it.
   *
   * @returns {Promise<AssetBalance>} list of assets with address-specific balances
   */
  public fetch = async (): Promise<AssetBalance> => {
    const chainAssets: AssetBalance = {};
    for (const token of this.tokenMap.getTokens(this.chain, this.chain)) {
      chainAssets[token.tokenId] = [];
    }
    for (const address of this.addresses) {
      const assets = await this.getAddressAssets(address);
      for (const asset of assets) {
        const tokenSet = this.tokenMap.getTokenSet(asset.assetId);
        if (
          tokenSet?.[this.chain] &&
          tokenSet[this.chain].tokenId === asset.assetId &&
          asset.balance > 0n
        ) {
          chainAssets[asset.assetId].push({
            address: address,
            balance: this.tokenMap.wrapAmount(asset.assetId, asset.balance, this.chain).amount,
          });
        }
      }
    }
    return chainAssets;
  };

  /**
   * Fetches raw chain assets for a given address.
   *
   * @param {string} address - target blockchain address
   * @returns {Promise<ChainAssetBalance[]>} list of asset balances for the address
   */
  abstract getAddressAssets: (address: string) => Promise<ChainAssetBalance[]>;

  /**
   * Fetches raw total supply of the given tokens of this chain.
   * A failure for a token is logged and skipped, so this never throws.
   *
   * @param {string[]} tokenIds - ids of the tokens to fetch total supply for
   * @returns {Promise<TotalSupply[]>} raw total supplies of the tokens fetched successfully
   */
  getTotalSupplies = async (tokenIds: string[]): Promise<TotalSupply[]> => {
    const totalSupplies: TotalSupply[] = [];
    for (const tokenId of tokenIds) {
      try {
        totalSupplies.push({
          assetId: tokenId,
          totalSupply: await this.getRawTotalSupply(tokenId),
        });
      } catch (error) {
        this.logger.error(
          `Failed to get total supply of token [${tokenId}] on ${this.chain}: ${error}`,
        );
      }
    }
    return totalSupplies;
  };

  /**
   * Returns the raw total supply of a token on the current chain.
   *
   * @param {string} tokenId - id of the token on the current chain
   * @returns The raw total supply as a bigint (not normalized).
   */
  abstract getRawTotalSupply: (tokenId: string) => Promise<bigint>;
}
