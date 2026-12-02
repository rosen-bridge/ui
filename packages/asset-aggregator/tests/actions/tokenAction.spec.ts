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
     * - store a token, call setTotalSupplies, call getAll
     * @expected
     * - stored token has the bigint total supply, other tokens keep null
     */
    it<TokenTestContext>('should store total supply of an existing token', async ({ action }) => {
      await action.store(TokenTestData.createMultipleTokens(2));
      await action.setTotalSupplies([
        { id: 'tkn-1', chain: 'ergo', totalSupply: 9007199254740991n },
      ]);

      const stored = await action.getAll();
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
    it<TokenTestContext>('should keep the first stored total supply', async ({ action }) => {
      await action.store(TokenTestData.createSingleToken());
      await action.setTotalSupplies([{ id: 'tkn-1', chain: 'ergo', totalSupply: 10n }]);
      await action.setTotalSupplies([{ id: 'tkn-1', chain: 'ergo', totalSupply: 20n }]);

      expect((await action.getAll())[0].totalSupply).toBe(10n);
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
    it<TokenTestContext>('should skip tokens that do not exist', async ({ action }) => {
      await action.setTotalSupplies([{ id: 'missing', chain: 'ergo', totalSupply: 10n }]);

      expect(await action.getAll()).toHaveLength(0);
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
    }) => {
      await action.store(TokenTestData.createSingleToken());
      await action.setTotalSupplies([{ id: 'tkn-1', chain: 'ergo', totalSupply: 10n }]);
      await action.store(TokenTestData.createSingleToken({ name: 'Renamed' }));

      const [token] = await action.getAll();
      expect(token.name).toBe('Renamed');
      expect(token.totalSupply).toBe(10n);
    });
  });
});
