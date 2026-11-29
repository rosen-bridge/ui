import type { DataSource } from '@rosen-bridge/extended-typeorm';
import { TokenMap } from '@rosen-bridge/tokens';

import { AssetAggregator } from '../lib';
import {
  SAMPLE_TOKEN_ENTITY_DATA,
  SAMPLE_TOKEN_MAP,
  ZERO_DECIMAL_TOKEN_MAP,
} from './assetAggregatorTestData';

interface BridgedAssetTestContext {
  assetAggregator: AssetAggregator;
}

const analyzeMock = vi.fn();
const getBridgedTokensMock = vi.fn().mockReturnValue([]);
const getLockedTokensMock = vi.fn().mockReturnValue([]);

vi.mock('../lib/tokensAnalyzer', () => {
  return {
    TokensAnalyzer: vi.fn().mockImplementation(() => ({
      analyze: analyzeMock,
      getBridgedTokens: getBridgedTokensMock,
      getLockedTokens: getLockedTokensMock,
    })),
  };
});

const mockedDataSource = () =>
  ({
    getRepository: vi.fn().mockReturnValue({
      deleteAll: vi.fn(),
      find: vi.fn(),
    }),
  }) as unknown as DataSource;

describe('AssetAggregator', () => {
  beforeEach<BridgedAssetTestContext>(async (context) => {
    vi.clearAllMocks();

    const tokenMap = new TokenMap();
    await tokenMap.updateConfigByJson(SAMPLE_TOKEN_MAP);
    tokenMap['tokensConfig'] = SAMPLE_TOKEN_MAP;

    const aggregator = new AssetAggregator(tokenMap, mockedDataSource());

    // mock actions (no DB)
    aggregator.tokenAction.store = vi.fn();
    aggregator.tokenAction.getAll = vi.fn().mockResolvedValue([]);
    aggregator.bridgedAssetAction.store = vi.fn();
    aggregator.lockedAssetAction.store = vi.fn();
    aggregator.bridgedAssetAction.keepOnly = vi.fn();
    aggregator.lockedAssetAction.keepOnly = vi.fn();

    context.assetAggregator = aggregator;
  });

  describe('update', () => {
    /**
     * @target should store token as locked asset
     * @dependencies
     * - assetAggregator
     * @scenario
     * - re-mock the getLockedTokensMock method to return a list with erg token info
     * - call update method
     * @expected
     * - assetAggregator should call the lockedAssetAction.store method for this locked token
     * - assetAggregator should call the lockedAssetAction.keepOnly method only for this locked token
     */
    it<BridgedAssetTestContext>('should store native token as locked asset', async ({
      assetAggregator,
    }) => {
      getLockedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].ergo]);
      getBridgedTokensMock.mockReturnValue([]);
      await assetAggregator.update({});
      expect(assetAggregator.lockedAssetAction.store).toBeCalledWith([SAMPLE_TOKEN_MAP[0].ergo]);
      expect(assetAggregator.lockedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].ergo.tokenId,
      ]);
    });

    /**
     * @target should store wrapped token as bridged asset
     * @dependencies
     * - assetAggregator
     * @scenario
     * - mock locked tokens to include native-asset(erg) on ergo chain
     * - mock bridged tokens to include wrapped erg on binance chain
     * - call update method
     * @expected
     * - assetAggregator should store wrapped token as bridged asset
     * - assetAggregator should keepOnly bridged token ids
     */
    it<BridgedAssetTestContext>('should store wrapped token as bridged asset', async ({
      assetAggregator,
    }) => {
      getLockedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].ergo]);
      getBridgedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].binance]);
      await assetAggregator.update({});
      expect(assetAggregator.bridgedAssetAction.store).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].binance,
      ]);
      expect(assetAggregator.bridgedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].binance.tokenId,
      ]);
    });

    /**
     * @target should handle both native and wrapped tokens in same chain
     * @dependencies
     * - assetAggregator
     * @scenario
     * - mock locked tokens so that list contains native tokens on different chains
     * - mock bridged tokens so that list contains wrapped versions on opposite chains
     * - call update method
     * @expected
     * - bridgedAssetAction.store should be called with wrapped tokens
     * - bridgedAssetAction.keepOnly should be called with wrapped tokenIds
     * - lockedAssetAction.store should be called only for native tokens
     * - lockedAssetAction.keepOnly should be called only for native tokenIds
     */
    it<BridgedAssetTestContext>('should handle both native and wrapped tokens in same chain', async ({
      assetAggregator,
    }) => {
      getLockedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].ergo, SAMPLE_TOKEN_MAP[2].binance]);
      getBridgedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[2].ergo, SAMPLE_TOKEN_MAP[0].binance]);

      await assetAggregator.update({});
      expect(assetAggregator.bridgedAssetAction.store).toBeCalledWith([
        SAMPLE_TOKEN_MAP[2].ergo,
        SAMPLE_TOKEN_MAP[0].binance,
      ]);
      expect(assetAggregator.bridgedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[2].ergo.tokenId,
        SAMPLE_TOKEN_MAP[0].binance.tokenId,
      ]);
      expect(assetAggregator.lockedAssetAction.store).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].ergo,
        SAMPLE_TOKEN_MAP[2].binance,
      ]);
      expect(assetAggregator.lockedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].ergo.tokenId,
        SAMPLE_TOKEN_MAP[2].binance.tokenId,
      ]);
    });

    /**
     * @target should handle empty balance array for a token
     * @dependencies
     * - assetAggregator
     * @scenario
     * - call update with a balance object where a token balance array is empty
     * @expected
     * - update method should complete without error
     * - returned value should be undefined
     */
    it<BridgedAssetTestContext>('should handle empty balance array for a token', async ({
      assetAggregator,
    }) => {
      expect(await assetAggregator.update({ ergo: {} })).toBeUndefined();
    });
  });

  describe('getTotalSupplies', () => {
    /**
     * @target should return wrapped total supplies of stored tokens grouped by chain
     * @dependencies
     * - assetAggregator
     * @scenario
     * - tokenAction.getAll returns a stored wrapped token, a token without total supply
     *   and a token which is not in the token map
     * - call update
     * @expected
     * - TokensAnalyzer is created with only the stored wrapped token, by its wrapped amount
     */
    it<BridgedAssetTestContext>('should return wrapped total supplies of stored tokens grouped by chain', async ({
      assetAggregator,
    }) => {
      const id = '92f7cec6d682e8a0d965e6d93de66ec18933f72181c59a5d85802f0fe2afc900';
      const wrapped = assetAggregator['tokenMap'].wrapAmount(id, 10000n, 'ergo').amount;
      assetAggregator.tokenAction.getAll = vi.fn().mockResolvedValue([
        { id, chain: 'ergo', totalSupply: 10000n },
        { id: '0xce5307d968c5d298239ffb7a6b0abd31aba5712e', chain: 'binance', totalSupply: null },
        { id: 'unknown', chain: 'ergo', totalSupply: 5n },
      ]);

      const result = await assetAggregator['getTotalSupplies']();

      expect(result).toEqual({ ergo: [{ assetId: id, totalSupply: wrapped }] });
    });
  });

  describe('updateTokens', () => {
    /**
     * @target should collect tokens correctly
     * @dependencies
     * - assetAggregator
     * @scenario
     * - call updateTokens method
     * @expected
     * - tokenAction.store should be called with token entity data from token map
     */
    it<BridgedAssetTestContext>('should collect tokens correctly', async ({ assetAggregator }) => {
      await assetAggregator.updateTokens();

      // fetch list of tokenIds from database
      expect(assetAggregator.tokenAction.store).toBeCalledWith(SAMPLE_TOKEN_ENTITY_DATA);
    });

    /**
     * @target should store a token whose significant decimals is 0
     * @dependencies
     * - assetAggregator
     * - TokenMap
     * @scenario
     * - create a token map with one token set whose decimals is 0 on both chains
     * - call updateTokens method
     * @expected
     * - tokenAction.store should be called with both tokens and significantDecimal 0
     */
    it('should store a token whose significant decimals is 0', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(ZERO_DECIMAL_TOKEN_MAP);
      const aggregator = new AssetAggregator(tokenMap, mockedDataSource());
      aggregator.tokenAction.store = vi.fn();

      await aggregator.updateTokens();

      expect(aggregator.tokenAction.store).toBeCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ id: 'ergo_zero', decimal: 0, significantDecimal: 0 }),
          expect.objectContaining({ id: 'rune_zero', decimal: 0, significantDecimal: 0 }),
        ]),
      );
    });

    /**
     * @target should skip a token whose significant decimals is undefined
     * @dependencies
     * - assetAggregator
     * @scenario
     * - mock tokenMap.getSignificantDecimals to return undefined
     * - call updateTokens method
     * @expected
     * - tokenAction.store should be called with an empty list
     */
    it<BridgedAssetTestContext>('should skip a token whose significant decimals is undefined', async ({
      assetAggregator,
    }) => {
      assetAggregator['tokenMap'].getSignificantDecimals = vi.fn().mockReturnValue(undefined);

      await assetAggregator.updateTokens();

      expect(assetAggregator.tokenAction.store).toBeCalledWith([]);
    });
  });
});
