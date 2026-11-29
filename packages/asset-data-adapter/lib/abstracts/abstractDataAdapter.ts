import { type AbstractLogger, DummyLogger } from '@rosen-bridge/abstract-logger';
import { NATIVE_RESIDENCY, type RosenChainToken, type TokenMap } from '@rosen-bridge/tokens';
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
   * return all wrapped tokens of the chain
   *
   * @return {Promise<RosenChainToken[]>}
   */
  protected getAllWrappedTokens = (): RosenChainToken[] => {
    return this.tokenMap
      .getTokens(this.chain, this.chain)
      .filter((t) => t.residency !== NATIVE_RESIDENCY);
  };

  /**
   * Fetches raw total supply of the wrapped tokens of this chain which are not stored yet.
   * A failure for a token is logged and skipped, so this never throws.
   *
   * @param {Set<string>} storedTokenIds - ids of the tokens whose total supply is already stored
   * @returns {Promise<TotalSupply[]>} raw total supplies of the tokens fetched successfully
   */
  getMissingTotalSupplies = async (storedTokenIds: Set<string>): Promise<TotalSupply[]> => {
    const totalSupplies: TotalSupply[] = [];
    for (const wToken of this.getAllWrappedTokens()) {
      if (storedTokenIds.has(wToken.tokenId)) continue;
      try {
        totalSupplies.push({
          assetId: wToken.tokenId,
          totalSupply: await this.getRawTotalSupply(wToken),
        });
      } catch (error) {
        this.logger.error(
          `Failed to get total supply of token [${wToken.tokenId}] on ${this.chain}: ${error}`,
        );
      }
    }
    return totalSupplies;
  };

  /**
   * Returns the raw total supply of a wrapped token on the current chain.
   *
   * @param token - wrapped token info
   * @returns The raw total supply as a bigint (not normalized).
   */
  abstract getRawTotalSupply: (token: RosenChainToken) => Promise<bigint>;
}
