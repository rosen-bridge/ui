import type { DataSource } from '@rosen-bridge/extended-typeorm';
import { TokenMap } from '@rosen-bridge/tokens';

import { AssetAggregator, LockedAssetEntity } from '../lib';
import {
  SAMPLE_TOKEN_ENTITY_DATA,
  SAMPLE_TOKEN_MAP,
  ZERO_DECIMAL_TOKEN_MAP,
} from './assetAggregatorTestData';
import { createDatabase } from './testUtils';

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
     * - assetAggregator should call the lockedAssetAction.keepOnly method with only this locked row
     */
    it<BridgedAssetTestContext>('should store native token as locked asset', async ({
      assetAggregator,
    }) => {
      getLockedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].ergo]);
      getBridgedTokensMock.mockReturnValue([]);
      await assetAggregator.update({}, {});
      expect(assetAggregator.lockedAssetAction.store).toBeCalledWith([SAMPLE_TOKEN_MAP[0].ergo]);
      expect(assetAggregator.lockedAssetAction.keepOnly).toBeCalledWith([SAMPLE_TOKEN_MAP[0].ergo]);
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
     * - assetAggregator should keepOnly the produced bridged rows
     */
    it<BridgedAssetTestContext>('should store wrapped token as bridged asset', async ({
      assetAggregator,
    }) => {
      getLockedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].ergo]);
      getBridgedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].binance]);
      await assetAggregator.update({}, {});
      expect(assetAggregator.bridgedAssetAction.store).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].binance,
      ]);
      expect(assetAggregator.bridgedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].binance,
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
     * - bridgedAssetAction.keepOnly should be called with the bridged rows
     * - lockedAssetAction.store should be called only for native tokens
     * - lockedAssetAction.keepOnly should be called with the locked rows
     */
    it<BridgedAssetTestContext>('should handle both native and wrapped tokens in same chain', async ({
      assetAggregator,
    }) => {
      getLockedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[0].ergo, SAMPLE_TOKEN_MAP[2].binance]);
      getBridgedTokensMock.mockReturnValue([SAMPLE_TOKEN_MAP[2].ergo, SAMPLE_TOKEN_MAP[0].binance]);

      await assetAggregator.update({}, {});
      expect(assetAggregator.bridgedAssetAction.store).toBeCalledWith([
        SAMPLE_TOKEN_MAP[2].ergo,
        SAMPLE_TOKEN_MAP[0].binance,
      ]);
      expect(assetAggregator.bridgedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[2].ergo,
        SAMPLE_TOKEN_MAP[0].binance,
      ]);
      expect(assetAggregator.lockedAssetAction.store).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].ergo,
        SAMPLE_TOKEN_MAP[2].binance,
      ]);
      expect(assetAggregator.lockedAssetAction.keepOnly).toBeCalledWith([
        SAMPLE_TOKEN_MAP[0].ergo,
        SAMPLE_TOKEN_MAP[2].binance,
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
      expect(await assetAggregator.update({ ergo: {} }, {})).toBeUndefined();
    });

    /**
     * @target should remove the locked row of an address that is no longer produced
     * @dependencies
     * - sqlite database
     * @scenario
     * - create an aggregator on a real database and store its tokens
     * - mock the analyzer to produce erg locked at addrA and addrB, then call update
     * - mock the analyzer to produce erg locked only at addrB, then call update again
     * @expected
     * - only the updated (erg, addrB) locked row should remain
     */
    it('should remove the locked row of an address that is no longer produced', async () => {
      const tokenMap = new TokenMap();
      await tokenMap.updateConfigByJson(SAMPLE_TOKEN_MAP);
      const dataSource = await createDatabase();
      const aggregator = new AssetAggregator(tokenMap, dataSource);
      await aggregator.updateTokens();
      getBridgedTokensMock.mockReturnValue([]);

      getLockedTokensMock.mockReturnValue([
        { tokenId: 'erg', address: 'addrA', amount: 10n },
        { tokenId: 'erg', address: 'addrB', amount: 20n },
      ]);
      await aggregator.update({}, {});
      getLockedTokensMock.mockReturnValue([{ tokenId: 'erg', address: 'addrB', amount: 30n }]);
      await aggregator.update({}, {});

      expect(await dataSource.getRepository(LockedAssetEntity).find()).toEqual([
        { tokenId: 'erg', address: 'addrB', amount: 30n },
      ]);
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
