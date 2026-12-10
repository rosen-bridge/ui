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
    protected getChainAssetBalance: () => Promise<Partial<Record<NetworkItem, AssetBalance>>>,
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
   * Reads stored (already wrapped) total supplies of the wrapped tokens from the
   * database, grouped by chain. Tokens with no stored total supply are left out.
   *
   * @returns total supplies grouped by chain
   */
  protected getTotalSupplies = async (): Promise<{ [chain: string]: TotalSupply[] }> => {
    const totalSupply: { [chain: string]: TotalSupply[] } = {};
    for (const row of await this.tokenAction.getWithTotalSupply()) {
      totalSupply[row.chain] ??= [];
      totalSupply[row.chain].push({ assetId: row.id, totalSupply: row.totalSupply! });
    }
    return totalSupply;
  };

  /**
   * Update the database by considering chain asset balances and total supplies
   */
  update = async () => {
    this.logger.debug('Starting asset aggregator update process');
    const chainAssetBalanceInfo = await this.getChainAssetBalance();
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
    // remove locked rows whose (tokenId, address) and bridged rows whose
    // (tokenId, chain) were not produced in this cycle
    await this.bridgedAssetAction.keepOnly(bridgedTokens);
    await this.lockedAssetAction.keepOnly(lockedTokens);
  };
}
