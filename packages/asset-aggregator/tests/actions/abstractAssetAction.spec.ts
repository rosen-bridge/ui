import type { DataSource, QueryRunner, Repository } from '@rosen-bridge/extended-typeorm';

import { BridgedAssetAction, LockedAssetAction } from '../../lib/actions';
import { AbstractAssetAction } from '../../lib/actions/abstractAssetAction';
import { BridgedAssetEntity, LockedAssetEntity, TokenEntity } from '../../lib/entities';
import { createDatabase } from '../testUtils';
import { AbstractAssetTestData } from './abstractAssetActionTestData';

interface AbstractAssetTestContext {
  dataSource: DataSource;
  queryRunner: QueryRunner;
  repository: Repository<BridgedAssetEntity>;
  tokenRepository: Repository<TokenEntity>;
  action: TestAssetAction;
}

class TestAssetAction extends AbstractAssetAction<BridgedAssetEntity> {
  protected readonly repository: Repository<BridgedAssetEntity>;

  constructor(protected dataSource: DataSource) {
    super(dataSource);
    this.repository = dataSource.getRepository(BridgedAssetEntity);
  }
}

describe('AbstractAssetAction', () => {
  beforeEach<AbstractAssetTestContext>(async (context) => {
    context.dataSource = await createDatabase();
    context.queryRunner = context.dataSource.createQueryRunner();
    context.repository = context.queryRunner.manager.getRepository(BridgedAssetEntity);
    context.tokenRepository = context.queryRunner.manager.getRepository(TokenEntity);
    context.action = new TestAssetAction(context.dataSource);
  });

  describe('store', () => {
    /**
     * @target should store a single asset
     * @dependencies
     * - TokenEntity (for foreign key constraint)
     * @scenario
     * - insert required token entity first
     * - call the store function with BridgedAssetEntity
     * @expected
     * - New record of BridgedAssetEntity should be stored in database
     */
    it<AbstractAssetTestContext>('should store a single asset', async ({
      action,
      repository,
      tokenRepository,
    }) => {
      // Insert required token first
      await tokenRepository.insert(AbstractAssetTestData.SAMPLE_TOKENS[0]);

      const asset = AbstractAssetTestData.createSingleAsset();

      await action.store(asset);

      const storedAssets = await repository.find();
      expect(storedAssets).toHaveLength(1);
    });

    /**
     * @target should store multiple assets
     * @dependencies
     * - TokenEntity (for foreign key constraint)
     * @scenario
     * - insert required token entities first
     * - call the store function with array of BridgedAssetEntity
     * @expected
     * - Multiple records of BridgedAssetEntity should be stored in database
     */
    it<AbstractAssetTestContext>('should store multiple assets', async ({
      action,
      repository,
      tokenRepository,
    }) => {
      // Insert required tokens first
      await tokenRepository.insert([
        AbstractAssetTestData.SAMPLE_TOKENS[0],
        AbstractAssetTestData.SAMPLE_TOKENS[1],
      ]);

      const assets = AbstractAssetTestData.createMultipleAssets(2);

      await action.store(assets);

      const storedAssets = await repository.find();
      expect(storedAssets).toHaveLength(2);
    });
  });

  describe('keepOnly', () => {
    /**
     * @target should persist a single token and remove other tokens
     * @dependencies
     * @scenario
     * - store multiple BridgedAssetEntities to database
     * - call the keepOnly function with the first stored asset
     * @expected
     * - All other records of BridgedAssetEntity should be removed from database
     */
    it<AbstractAssetTestContext>('should persist a single token and remove other tokens', async ({
      action,
      tokenRepository,
      repository,
    }) => {
      await tokenRepository.insert(AbstractAssetTestData.SAMPLE_TOKENS);
      const tokens = await tokenRepository.find();
      const entities = AbstractAssetTestData.generateTestDataBridgedEntity(tokens);
      await repository.insert(entities);
      const remaining = await repository.find();
      await action.keepOnly(remaining[0]);
      const dbRemaining = await repository.find();
      expect(dbRemaining).toHaveLength(1);
      expect(dbRemaining[0]).toEqual(remaining[0]);
    });

    /**
     * @target should remove a locked asset whose address is no longer produced
     * @dependencies
     * - LockedAssetAction
     * @scenario
     * - store locked assets (T, addrA) and (T, addrB)
     * - call keepOnly with only (T, addrB)
     * @expected
     * - (T, addrA) should be removed
     * - (T, addrB) should be kept
     */
    it<AbstractAssetTestContext>('should remove a locked asset whose address is no longer produced', async ({
      dataSource,
      tokenRepository,
    }) => {
      await tokenRepository.insert(AbstractAssetTestData.SAMPLE_TOKENS[0]);
      const lockedAction = new LockedAssetAction(dataSource);
      const tokenId = AbstractAssetTestData.SAMPLE_TOKENS[0].id!;
      await lockedAction.store([
        { tokenId, address: 'addrA', amount: 10n },
        { tokenId, address: 'addrB', amount: 20n },
      ]);

      await lockedAction.keepOnly([{ tokenId, address: 'addrB', amount: 25n }]);

      const rows = await dataSource.getRepository(LockedAssetEntity).find();
      expect(rows).toEqual([{ tokenId, address: 'addrB', amount: 20n }]);
    });

    /**
     * @target should remove a bridged asset whose chain is no longer produced
     * @dependencies
     * - BridgedAssetAction
     * @scenario
     * - store bridged assets (T, binance) and (T, ethereum)
     * - call keepOnly with only (T, ethereum)
     * @expected
     * - (T, binance) should be removed
     * - (T, ethereum) should be kept
     */
    it<AbstractAssetTestContext>('should remove a bridged asset whose chain is no longer produced', async ({
      dataSource,
      repository,
      tokenRepository,
    }) => {
      await tokenRepository.insert(AbstractAssetTestData.SAMPLE_TOKENS[0]);
      const bridgedAction = new BridgedAssetAction(dataSource);
      const tokenId = AbstractAssetTestData.SAMPLE_TOKENS[0].id!;
      const ethereum = {
        tokenId,
        chain: 'ethereum' as const,
        amount: 20n,
        bridgedTokenId: 'eth-T',
      };
      await bridgedAction.store([
        { tokenId, chain: 'binance', amount: 10n, bridgedTokenId: 'bnb-T' },
        ethereum,
      ]);

      await bridgedAction.keepOnly([ethereum]);

      expect(await repository.find()).toEqual([ethereum]);
    });

    /**
     * @target should remove every row of a token that is not produced any more
     * @dependencies
     * - LockedAssetAction
     * @scenario
     * - store locked assets (T1, addrA), (T1, addrB) and (T2, addrA)
     * - call keepOnly with only (T2, addrA)
     * @expected
     * - both rows of T1 should be removed
     * - (T2, addrA) should be kept
     */
    it<AbstractAssetTestContext>('should remove every row of a token that is not produced any more', async ({
      dataSource,
      tokenRepository,
    }) => {
      await tokenRepository.insert(AbstractAssetTestData.SAMPLE_TOKENS.slice(0, 2));
      const lockedAction = new LockedAssetAction(dataSource);
      const [t1, t2] = AbstractAssetTestData.SAMPLE_TOKENS.map((token) => token.id!);
      const kept = { tokenId: t2, address: 'addrA', amount: 30n };
      await lockedAction.store([
        { tokenId: t1, address: 'addrA', amount: 10n },
        { tokenId: t1, address: 'addrB', amount: 20n },
        kept,
      ]);

      await lockedAction.keepOnly([kept]);

      expect(await dataSource.getRepository(LockedAssetEntity).find()).toEqual([kept]);
    });

    /**
     * @target should remove stale rows in more than one delete chunk
     * @dependencies
     * - LockedAssetAction
     * - DELETE_CHUNK_SIZE
     * @scenario
     * - store 25 locked assets of one token at different addresses
     * - call keepOnly with only one of them
     * @expected
     * - only the kept row should remain
     */
    it<AbstractAssetTestContext>('should remove stale rows in more than one delete chunk', async ({
      dataSource,
      tokenRepository,
    }) => {
      await tokenRepository.insert(AbstractAssetTestData.SAMPLE_TOKENS[0]);
      const lockedAction = new LockedAssetAction(dataSource);
      const tokenId = AbstractAssetTestData.SAMPLE_TOKENS[0].id!;
      const rows = Array.from({ length: 25 }, (_, i) => ({
        tokenId,
        address: `addr${i}`,
        amount: BigInt(i + 1),
      }));
      await lockedAction.store(rows);

      await lockedAction.keepOnly([rows[7]]);

      expect(await dataSource.getRepository(LockedAssetEntity).find()).toEqual([rows[7]]);
    });
  });
});
