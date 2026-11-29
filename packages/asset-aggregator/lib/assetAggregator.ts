import { type AbstractLogger, DummyLogger } from '@rosen-bridge/abstract-logger';
import type { DataSource } from '@rosen-bridge/extended-typeorm';
import { NATIVE_RESIDENCY, NATIVE_TOKEN, type TokenMap } from '@rosen-bridge/tokens';
import { NETWORKS } from '@rosen-ui/constants';

import { BridgedAssetAction, LockedAssetAction, TokenAction } from './actions';
import { TokensAnalyzer } from './tokensAnalyzer';
import type { AssetBalance, NetworkItem, TotalSupply } from './types';

export class AssetAggregator {
  lockedAssetAction: LockedAssetAction;
  bridgedAssetAction: BridgedAssetAction;
  tokenAction: TokenAction;

  constructor(
    protected tokenMap: TokenMap,
    protected datasource: DataSource,
    protected logger: AbstractLogger = new DummyLogger(),
  ) {
    this.lockedAssetAction = new LockedAssetAction(datasource, logger);
    this.bridgedAssetAction = new BridgedAssetAction(datasource, logger);
    this.tokenAction = new TokenAction(datasource, logger);
  }

  /**
   * Initialize tokens in database
   *
   * @returns
   */
  updateTokens = async () => {
    const tokens = [];
    for (const chain of this.tokenMap.getAllChains() as NetworkItem[]) {
      // get all supported tokens by passing same chain as source and destination parameters
      const chainTokens = this.tokenMap.getTokens(chain, chain);
      for (const token of chainTokens) {
        const significantDecimal = this.tokenMap.getSignificantDecimals(token.tokenId);
        if (significantDecimal === undefined) {
          this.logger.error(`Significant-decimal of token [${token.tokenId}] is undefined`);
          continue;
        }
        const tokenSet = this.tokenMap.getTokenSet(token.tokenId);
        if (!tokenSet) {
          this.logger.debug(`ImpossibleBehavior: Token set not found for token ${token.tokenId}`);
          continue;
        }
        const ergoSideTokenId = this.tokenMap.getID(tokenSet, NETWORKS.ergo.key);

        tokens.push({
          id: token.tokenId,
          decimal: token.decimals,
          significantDecimal: significantDecimal,
          name: token.name,
          chain: chain,
          isNative: token.type === NATIVE_TOKEN,
          isResident: token.residency === NATIVE_RESIDENCY,
          ergoSideTokenId: ergoSideTokenId,
        });
      }
    }
    await this.tokenAction.store(tokens);

    return tokens;
  };

  /**
   * Reads stored raw total supplies of the wrapped tokens from the database and
   * returns them wrapped, grouped by chain. Tokens that are not in the token map
   * anymore or have no stored total supply are left out.
   */
  protected getTotalSupplies = async (): Promise<{ [chain: string]: TotalSupply[] }> => {
    const totalSupply: { [chain: string]: TotalSupply[] } = {};
    const tokenIds: { [chain: string]: Set<string> } = {};
    for (const row of await this.tokenAction.getAll()) {
      if (row.totalSupply === null || row.totalSupply === undefined) continue;
      tokenIds[row.chain] ??= new Set(
        this.tokenMap.getTokens(row.chain, row.chain).map((t) => t.tokenId),
      );
      if (!tokenIds[row.chain].has(row.id)) continue;
      totalSupply[row.chain] ??= [];
      totalSupply[row.chain].push({
        assetId: row.id,
        totalSupply: this.tokenMap.wrapAmount(row.id, row.totalSupply, row.chain).amount,
      });
    }
    return totalSupply;
  };

  /**
   * Update the database by considering chainAssetBalanceInfo and the stored total supplies
   *
   * @param chainAssetBalanceInfo
   */
  update = async (chainAssetBalanceInfo: Partial<Record<NetworkItem, AssetBalance>>) => {
    this.logger.debug('Starting asset aggregator update process');
    const totalSupply = await this.getTotalSupplies();
    const analyzer = new TokensAnalyzer(
      chainAssetBalanceInfo,
      totalSupply,
      this.tokenMap,
      this.logger,
    );
    await analyzer.analyze();
    const bridgedTokens = analyzer.getBridgedTokens();
    const lockedTokens = analyzer.getLockedTokens();

    // store used locked and bridged tokens
    await this.bridgedAssetAction.store(bridgedTokens);
    await this.lockedAssetAction.store(lockedTokens);
    // remove unused locked and bridged tokens
    await this.bridgedAssetAction.keepOnly(bridgedTokens.map((t) => t.tokenId));
    await this.lockedAssetAction.keepOnly(lockedTokens.map((t) => t.tokenId));
  };
}
