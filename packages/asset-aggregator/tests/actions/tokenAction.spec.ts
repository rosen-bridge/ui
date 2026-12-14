import type { DataSource, QueryRunner, Repository } from '@rosen-bridge/extended-typeorm';

import { TokenEntity } from '../../lib';
import { TokenAction } from '../../lib/actions';
import { createDatabase } from '../testUtils';
import { TokenTestData } from './tokenActionTestData';

interface TokenTestContext {
  dataSource: DataSource;
  queryRunner: QueryRunner;
  repository: Repository<TokenEntity>;
  action: TokenAction;
}

describe('TokenAction', () => {
  beforeEach<TokenTestContext>(async (context) => {
    context.dataSource = await createDatabase();
    context.queryRunner = context.dataSource.createQueryRunner();
    context.repository = context.queryRunner.manager.getRepository(TokenEntity);
    context.action = new TokenAction(context.dataSource);
  });

  describe('store', () => {
    /**
     * @target should store a single token
     * @dependencies
     * @scenario
     * - call the store function
     * @expected
     * - New record of TokenEntity should stored in database
     */
    it<TokenTestContext>('should store a single token', async ({ action, repository }) => {
      const token = TokenTestData.createSingleToken();
      await action.store(token);
      const stored = await repository.find();
      expect(stored).toHaveLength(1);
      expect(stored[0].id).toBe('tkn-1');
    });

    /**
     * @target should store multiple tokens
     * @dependencies
     * @scenario
     * - call the store function by array of tokens
     * @expected
     * - Two new records of TokenEntity should stored in database
     */
    it<TokenTestContext>('should store multiple tokens', async ({ action, repository }) => {
      const tokens = TokenTestData.createMultipleTokens(2);
      await action.store(tokens);
      const stored = await repository.find();
      expect(stored).toHaveLength(2);
    });
  });

  describe('setTotalSupplies', () => {
    /**
     * @target should store total supply of an existing token
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - store a token, call setTotalSupplies, read stored tokens
     * @expected
     * - stored token has the bigint total supply, other tokens keep null
     */
    it<TokenTestContext>('should store total supply of an existing token', async ({
      action,
      repository,
    }) => {
      await action.store(TokenTestData.createMultipleTokens(2));
      await action.setTotalSupplies([
        { id: 'tkn-1', chain: 'ergo', totalSupply: 9007199254740991n },
      ]);

      const stored = await repository.find();
      expect(stored.find((t) => t.id === 'tkn-1')?.totalSupply).toBe(9007199254740991n);
      expect(stored.find((t) => t.id === 'tkn-2')?.totalSupply).toBeNull();
    });

    /**
     * @target should keep the first stored total supply
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - set total supply twice for the same token
     * @expected
     * - first value is kept
     */
    it<TokenTestContext>('should keep the first stored total supply', async ({
      action,
      repository,
    }) => {
      await action.store(TokenTestData.createSingleToken());
      await action.setTotalSupplies([{ id: 'tkn-1', chain: 'ergo', totalSupply: 10n }]);
      await action.setTotalSupplies([{ id: 'tkn-1', chain: 'ergo', totalSupply: 20n }]);

      expect((await repository.find())[0].totalSupply).toBe(10n);
    });

    /**
     * @target should skip tokens that do not exist
     * @dependencies
     * - database
     * @scenario
     * - set total supply for a token which is not stored
     * @expected
     * - no error and no row is created
     */
    it<TokenTestContext>('should skip tokens that do not exist', async ({ action, repository }) => {
      await action.setTotalSupplies([{ id: 'missing', chain: 'ergo', totalSupply: 10n }]);

      expect(await repository.find()).toHaveLength(0);
    });

    /**
     * @target should keep total supply when the token is stored again
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - set total supply, then store the token again without totalSupply (as updateTokens does)
     * @expected
     * - total supply is kept
     */
    it<TokenTestContext>('should keep total supply when the token is stored again', async ({
      action,
      repository,
    }) => {
      await action.store(TokenTestData.createSingleToken());
      await action.setTotalSupplies([{ id: 'tkn-1', chain: 'ergo', totalSupply: 10n }]);
      await action.store(TokenTestData.createSingleToken({ name: 'Renamed' }));

      const [token] = await repository.find();
      expect(token.name).toBe('Renamed');
      expect(token.totalSupply).toBe(10n);
    });
  });

  describe('getWithTotalSupply', () => {
    /**
     * @target should return only tokens with a stored total supply
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - store three tokens and set total supply of one of them
     * - call getWithTotalSupply
     * @expected
     * - only the token with total supply is returned, with its value
     */
    it<TokenTestContext>('should return only tokens with a stored total supply', async ({
      action,
    }) => {
      await action.store(TokenTestData.createMultipleTokens(3));
      await action.setTotalSupplies([{ id: 'tkn-2', chain: 'ethereum', totalSupply: 42n }]);

      const result = await action.getWithTotalSupply();

      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({ id: 'tkn-2', totalSupply: 42n });
    });

    /**
     * @target should return an empty list when no total supply is stored
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - store tokens without total supply
     * - call getWithTotalSupply
     * @expected
     * - empty list is returned
     */
    it<TokenTestContext>('should return an empty list when no total supply is stored', async ({
      action,
    }) => {
      await action.store(TokenTestData.createMultipleTokens(2));

      expect(await action.getWithTotalSupply()).toEqual([]);
    });
  });

  describe('getWithoutTotalSupply', () => {
    /**
     * @target should return only wrapped tokens without a stored total supply
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - store four tokens: tkn-1 and tkn-3 are resident, tkn-2 and tkn-4 are wrapped
     * - set total supply of tkn-2
     * - call getWithoutTotalSupply
     * @expected
     * - only tkn-4 is returned (wrapped and without total supply)
     */
    it<TokenTestContext>('should return only wrapped tokens without a stored total supply', async ({
      action,
    }) => {
      await action.store(TokenTestData.createMultipleTokens(4));
      await action.setTotalSupplies([{ id: 'tkn-2', chain: 'ethereum', totalSupply: 42n }]);

      const result = await action.getWithoutTotalSupply();

      expect(result).toHaveLength(1);
      expect(result[0]).toMatchObject({ id: 'tkn-4', isResident: false, totalSupply: null });
    });

    /**
     * @target should not return resident tokens without a stored total supply
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - store only resident tokens without total supply
     * - call getWithoutTotalSupply
     * @expected
     * - empty list is returned
     */
    it<TokenTestContext>('should not return resident tokens without a stored total supply', async ({
      action,
    }) => {
      await action.store(TokenTestData.createMultipleTokens(2, { isResident: true }));

      expect(await action.getWithoutTotalSupply()).toEqual([]);
    });

    /**
     * @target should return an empty list when every wrapped token has a stored total supply
     * @dependencies
     * - database (TokenEntity records stored via TokenAction.store)
     * @scenario
     * - store two wrapped tokens and set total supply of both
     * - call getWithoutTotalSupply
     * @expected
     * - empty list is returned
     */
    it<TokenTestContext>('should return an empty list when every wrapped token has a stored total supply', async ({
      action,
    }) => {
      await action.store(TokenTestData.createMultipleTokens(2, { isResident: false }));
      await action.setTotalSupplies([
        { id: 'tkn-1', chain: 'ergo', totalSupply: 1n },
        { id: 'tkn-2', chain: 'ethereum', totalSupply: 2n },
      ]);

      expect(await action.getWithoutTotalSupply()).toEqual([]);
    });
  });
});
