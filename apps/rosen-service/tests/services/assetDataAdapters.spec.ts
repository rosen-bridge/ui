/**
 * TODO: remove the inline Biome comment
 * local:ergo/rosen-bridge/ui#441
 */
/** biome-ignore-all lint/suspicious/noExplicitAny: Use a better type */

import type { VercelKV } from '@vercel/kv';
import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';

import { DummyLogger } from '@rosen-bridge/abstract-logger';
import { TokenMap } from '@rosen-bridge/extended-tokens';
import { DataSource } from '@rosen-bridge/extended-typeorm';
import { TokenAction, TokenEntity } from '@rosen-ui/asset-aggregator';
import { NETWORKS } from '@rosen-ui/constants';

import { configs } from '../../src/configs';
import {
  AbstractAssetDataAdapterService,
  AbstractDBService,
  AbstractTokenMapService,
} from '../../src/services/abstracts';
import { AbstractRedisService } from '../../src/services/abstracts/abstractRedisService';
import { AssetDataAdapterService } from '../../src/services/assetDataAdaptersService';
import { DBService } from '../../src/services/dbService';
import { RedisService } from '../../src/services/redisService';
import { TokenMapService } from '../../src/services/tokenMapService';
import { sampleTokenMapConfig } from './assetDataAdaptersTestData';

interface TestContext {
  service: AbstractAssetDataAdapterService;
  dataSource: DataSource;
  tokenAction: TokenAction;
  mockTokenMap: TokenMap;
  mockRedis: VercelKV;
  mockExplorer: { v1: { [k: string]: Mock } };
}

const mockExplorer = {
  v1: {
    getApiV1AddressesP1BalanceConfirmed: vi.fn(),
    getApiV1TokensP1: vi.fn(),
  },
};

describe('AssetDataAdapterService', () => {
  describe('updateTotalSupply', () => {
    const ergoWrapped = ['ergo_token2', 'ergo_token3', 'ergo_token4'];

    const createToken = (id: string, chain: string, isResident: boolean): TokenEntity =>
      Object.assign(new TokenEntity(), {
        id,
        chain,
        name: id,
        decimal: 3,
        significantDecimal: 3,
        isNative: isResident,
        isResident,
        ergoSideTokenId: id,
      });

    const mockAdapter = (result: (tokenIds: string[]) => Promise<unknown>) => ({
      getTotalSupplies: vi.fn(result),
    });

    beforeEach<TestContext>(async (ctx) => {
      vi.mock('@rosen-clients/ergo-explorer', () => ({
        default: vi.fn(() => mockExplorer),
      }));

      ctx.mockTokenMap = new TokenMap();
      await ctx.mockTokenMap.updateConfigByJson(sampleTokenMapConfig);
      TokenMapService.init = vi.fn().mockImplementation(() => {
        (AbstractTokenMapService as any).instance = {
          tokenMap: ctx.mockTokenMap,
          logger: new DummyLogger(),
          getName: () => 'Mocked Token Map Service',
        };
      });
      RedisService.init = vi.fn().mockImplementation(() => {
        (AbstractRedisService as any).instance = {
          logger: new DummyLogger(),
          getName: () => 'Mocked Redis Service',
          setToRedis: vi.fn(),
        };
      });
      await RedisService.init();
      await TokenMapService.init();
      AbstractTokenMapService.getInstance().getTokenMap = vi.fn().mockReturnValue(ctx.mockTokenMap);

      ctx.dataSource = new DataSource({
        type: 'sqlite',
        database: ':memory:',
        dropSchema: true,
        synchronize: true,
        entities: [TokenEntity],
      });
      await ctx.dataSource.initialize();
      (AbstractDBService as any).instance = undefined;
      DBService.init(ctx.dataSource);
      ctx.tokenAction = new TokenAction(ctx.dataSource);
      await ctx.tokenAction.store([
        createToken('token1', NETWORKS.ergo.key, true),
        ...ergoWrapped.map((id) => createToken(id, NETWORKS.ergo.key, false)),
        createToken('binance_token2', NETWORKS.binance.key, false),
      ]);

      (AbstractAssetDataAdapterService as any).instance = undefined;
      await AssetDataAdapterService.init();
      ctx.service = AbstractAssetDataAdapterService.getInstance();
      await ctx.service['assemble']();
      ctx.service['adapters'] = {};
    });

    const supplies = async (dataSource: DataSource) =>
      Object.fromEntries(
        (await dataSource.getRepository(TokenEntity).find()).map((t) => [t.id, t.totalSupply]),
      );

    /**
     * @target should fetch and store total supply of every wrapped token when nothing is stored
     * @scenario
     * - adapter of ergo returns total supply of all its wrapped tokens
     * @expected
     * - adapter is asked for every wrapped token and every value is stored on its token
     *   wrapped by the token map (ergo_token2 has 6 decimals and 3 significant decimals)
     * - native token keeps null
     */
    it<TestContext>('should fetch and store wrapped total supply of every wrapped token when nothing is stored', async ({
      service,
      dataSource,
    }) => {
      const adapter = mockAdapter(async () =>
        ergoWrapped.map((assetId) => ({ assetId, totalSupply: 5000n })),
      );
      service['adapters'] = { [NETWORKS.ergo.key]: adapter as any };

      await service.updateTotalSupply();

      expect(adapter.getTotalSupplies).toHaveBeenCalledWith(ergoWrapped);
      expect(await supplies(dataSource)).toMatchObject({
        token1: null,
        ergo_token2: 5n,
        ergo_token3: 5000n,
        ergo_token4: 5000n,
      });
    });

    /**
     * @target should skip a token whose total supply can not be wrapped
     * @scenario
     * - wrapAmount of the token map throws for ergo_token2
     * - adapter returns total supply for ergo_token2 and ergo_token3
     * @expected
     * - ergo_token3 is stored and ergo_token2 keeps null
     */
    it<TestContext>('should skip a token whose total supply can not be wrapped', async ({
      service,
      mockTokenMap,
      dataSource,
    }) => {
      const wrapAmount = mockTokenMap.wrapAmount;
      vi.spyOn(mockTokenMap, 'wrapAmount').mockImplementation((tokenId, amount, chain) => {
        if (tokenId === 'ergo_token2') throw new Error('not supported');
        return wrapAmount(tokenId, amount, chain);
      });
      const adapter = mockAdapter(async () => [
        { assetId: 'ergo_token2', totalSupply: 1n },
        { assetId: 'ergo_token3', totalSupply: 3n },
      ]);
      service['adapters'] = { [NETWORKS.ergo.key]: adapter as any };

      await service.updateTotalSupply();

      expect(await supplies(dataSource)).toMatchObject({ ergo_token2: null, ergo_token3: 3n });
    });

    /**
     * @target should not fetch stored tokens again and store only the missing ones
     * @scenario
     * - one token has a stored total supply
     * - adapter returns only the other tokens
     * @expected
     * - adapter is asked only for the missing token ids and the stored value is kept
     */
    it<TestContext>('should not fetch stored tokens again and store only the missing ones', async ({
      service,
      tokenAction,
      dataSource,
    }) => {
      await tokenAction.setTotalSupplies([
        { id: 'ergo_token2', chain: NETWORKS.ergo.key, totalSupply: 1n },
      ]);
      const adapter = mockAdapter(async () => [
        { assetId: 'ergo_token3', totalSupply: 3n },
        { assetId: 'ergo_token4', totalSupply: 4n },
      ]);
      service['adapters'] = { [NETWORKS.ergo.key]: adapter as any };

      await service.updateTotalSupply();

      expect(adapter.getTotalSupplies).toHaveBeenCalledWith(['ergo_token3', 'ergo_token4']);
      expect(await supplies(dataSource)).toMatchObject({
        ergo_token2: 1n,
        ergo_token3: 3n,
        ergo_token4: 4n,
      });
    });

    /**
     * @target should return an empty list for stored tokens after a restart
     * @scenario
     * - every wrapped token is stored, adapter returns nothing
     * @expected
     * - adapter is not called and values are unchanged
     */
    it<TestContext>('should keep values after a restart where all tokens are stored', async ({
      service,
      tokenAction,
      dataSource,
    }) => {
      await tokenAction.setTotalSupplies(
        ergoWrapped.map((id) => ({ id, chain: NETWORKS.ergo.key, totalSupply: 7n })),
      );
      const adapter = mockAdapter(async () => []);
      service['adapters'] = { [NETWORKS.ergo.key]: adapter as any };

      await service.updateTotalSupply();

      expect(adapter.getTotalSupplies).not.toHaveBeenCalled();
      expect((await supplies(dataSource)).ergo_token2).toBe(7n);
    });

    /**
     * @target should not fetch tokens which have no row yet
     * @scenario
     * - a token of the token map has no row in the database
     * @expected
     * - its id is not passed to the adapter, so it is not fetched
     */
    it<TestContext>('should not fetch tokens which have no row yet', async ({
      service,
      dataSource,
    }) => {
      await dataSource.getRepository(TokenEntity).delete({ id: 'ergo_token4' });
      const adapter = mockAdapter(async () => []);
      service['adapters'] = { [NETWORKS.ergo.key]: adapter as any };

      await service.updateTotalSupply();

      expect(adapter.getTotalSupplies).toHaveBeenCalledWith(['ergo_token2', 'ergo_token3']);
    });

    /**
     * @target should store other chains when one chain throws
     * @scenario
     * - ergo adapter throws, binance adapter returns a value
     * @expected
     * - binance value is stored wrapped (6 decimals to 3 significant decimals)
     */
    it<TestContext>('should store other chains when one chain throws', async ({
      service,
      dataSource,
    }) => {
      service['adapters'] = {
        [NETWORKS.ergo.key]: mockAdapter(async () => {
          throw new Error('boom');
        }) as any,
        [NETWORKS.binance.key]: mockAdapter(async () => [
          { assetId: 'binance_token2', totalSupply: 9000n },
        ]) as any,
      };

      await service.updateTotalSupply();

      expect((await supplies(dataSource)).binance_token2).toBe(9n);
    });

    /**
     * @target should not use redis for total supply
     * @scenario
     * - run updateTotalSupply
     * @expected
     * - nothing is written to redis
     */
    it<TestContext>('should not use redis for total supply', async ({ service }) => {
      const adapter = mockAdapter(async () => [{ assetId: 'ergo_token2', totalSupply: 1n }]);
      service['adapters'] = { [NETWORKS.ergo.key]: adapter as any };

      await service.updateTotalSupply();

      expect(AbstractRedisService.getInstance().setToRedis).not.toHaveBeenCalled();
    });

    /**
     * @target should schedule the total supply task
     * @scenario
     * - call getTasks with one adapter
     * @expected
     * - first task is updateTotalSupply with totalSupplyInterval, followed by adapter tasks
     */
    it<TestContext>('should schedule the total supply task', async ({ service }) => {
      service['adapters'] = { [NETWORKS.ergo.key]: mockAdapter(async () => []) as any };

      const tasks = service['getTasks']();

      expect(tasks).toHaveLength(2);
      expect(tasks[0].fn).toBe(service.updateTotalSupply);
      expect(tasks[0].interval).toBe(configs.dataAggregator.totalSupplyInterval * 1000);
    });
  });
});
