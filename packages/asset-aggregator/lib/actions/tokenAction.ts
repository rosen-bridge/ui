import { type AbstractLogger, DummyLogger } from '@rosen-bridge/abstract-logger';
import { type DataSource, IsNull, Not, type Repository } from '@rosen-bridge/extended-typeorm';
import JsonBigInt from '@rosen-bridge/json-bigint';
import type { Network } from '@rosen-ui/types';

import { TokenEntity } from '../entities';

export class TokenAction {
  protected readonly repository: Repository<TokenEntity>;

  constructor(
    protected dataSource: DataSource,
    protected logger: AbstractLogger = new DummyLogger(),
  ) {
    this.repository = dataSource.getRepository(TokenEntity);
  }

  /**
   * Stores one or more tokens into the database
   *
   * @param tokens - Single TokenEntity or array of TokenEntity objects to insert
   * @returns Promise that resolves to the inserted tokens
   */
  store = async (tokens: TokenEntity[] | TokenEntity) => {
    if (!Array.isArray(tokens)) tokens = [tokens];
    await this.repository.save(tokens);
    this.logger.debug(`Token [${JsonBigInt.stringify(tokens)}] inserted into database`);
    return tokens;
  };

  /**
   * Returns the tokens which have a stored total supply
   *
   * @returns Promise that resolves to the tokens whose total supply is not null
   */
  getWithTotalSupply = async (): Promise<TokenEntity[]> => {
    return this.repository.find({ where: { totalSupply: Not(IsNull()) } });
  };

  /**
   * Returns the wrapped tokens which have no stored total supply
   *
   * @returns Promise that resolves to the wrapped (not resident) tokens whose total supply is null
   */
  getWithoutTotalSupply = async (): Promise<TokenEntity[]> => {
    return this.repository.find({ where: { isResident: false, totalSupply: IsNull() } });
  };

  /**
   * Stores total supply of tokens. A total supply that is already stored is never
   * overwritten and tokens that don't exist in the database are skipped.
   *
   * @param rows - wrapped total supplies to store
   */
  setTotalSupplies = async (rows: { id: string; chain: Network; totalSupply: bigint }[]) => {
    if (!rows.length) return;
    await this.repository.manager.transaction(async (manager) => {
      for (const row of rows) {
        await manager
          .createQueryBuilder()
          .update(TokenEntity)
          .set({ totalSupply: row.totalSupply })
          .where('id = :id AND chain = :chain AND "totalSupply" IS NULL', {
            id: row.id,
            chain: row.chain,
          })
          .execute();
      }
    });
    this.logger.debug(`Total supply of [${rows.map((r) => r.id).join(',')}] stored in database`);
  };
}
