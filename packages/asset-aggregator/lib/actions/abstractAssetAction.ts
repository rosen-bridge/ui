import { type AbstractLogger, DummyLogger } from '@rosen-bridge/abstract-logger';
import type { DataSource, Repository } from '@rosen-bridge/extended-typeorm';
import JsonBigInt from '@rosen-bridge/json-bigint';

import { DELETE_CHUNK_SIZE } from '../constants';
import type { AbstractAssetEntity } from '../entities/abstractAssetEntity';

export abstract class AbstractAssetAction<Entity extends AbstractAssetEntity> {
  protected readonly repository: Repository<AbstractAssetEntity>;

  constructor(
    protected dataSource: DataSource,
    protected logger: AbstractLogger = new DummyLogger(),
  ) {}

  /**
   * Stores one or more assets in the database
   * @param assets - Single AssetEntity or array of AssetEntity objects to store
   * @returns Promise that resolves when all assets are saved
   */
  store = async (assets: Omit<Entity, 'token'>[] | Omit<Entity, 'token'>) => {
    if (!Array.isArray(assets)) assets = [assets];
    await this.repository.save(assets);
    this.logger.debug(`Assets [${JsonBigInt.stringify(assets)}] stored in database`);
  };

  /**
   * Returns the property names of the entity primary key columns
   * (`tokenId` + `address` for locked assets, `tokenId` + `chain` for bridged assets)
   */
  protected get keyColumns(): string[] {
    return this.repository.metadata.primaryColumns.map((column) => column.propertyName);
  }

  /**
   * Builds a unique string key of an asset from its primary key columns
   *
   * @param asset
   * @param keyColumns property names of the primary key columns
   */
  protected getKey(asset: Record<string, unknown>, keyColumns: string[]): string {
    return JSON.stringify(keyColumns.map((column) => asset[column]));
  }

  /**
   * Deletes assets in chunks, matching each one on its full primary key
   *
   * @param keys primary key values of the assets to delete
   */
  protected async deleteInChunks(keys: Record<string, unknown>[]) {
    for (let offset = 0; offset < keys.length; offset += DELETE_CHUNK_SIZE) {
      await this.repository.delete(keys.slice(offset, offset + DELETE_CHUNK_SIZE));
    }
    if (keys.length)
      this.logger.debug(`Deleted assets [${JsonBigInt.stringify(keys)}] from the database`);
  }

  /**
   * Removes every stored asset whose full primary key is not in the given assets
   *
   * @param assets - assets to keep (only their primary key columns are used)
   */
  keepOnly = async (assets: Omit<Entity, 'token'>[] | Omit<Entity, 'token'>) => {
    if (!Array.isArray(assets)) assets = [assets];

    const keyColumns = this.keyColumns;
    const keep = new Set(
      assets.map((asset) => this.getKey(asset as Record<string, unknown>, keyColumns)),
    );
    const stored = (await this.repository.find({
      select: keyColumns as (keyof AbstractAssetEntity)[],
    })) as unknown as Record<string, unknown>[];
    const toRemove = stored
      .filter((row) => !keep.has(this.getKey(row, keyColumns)))
      .map((row) => Object.fromEntries(keyColumns.map((column) => [column, row[column]])));

    await this.deleteInChunks(toRemove);
  };
}
