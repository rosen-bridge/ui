import type { MigrationInterface, QueryRunner } from '@rosen-bridge/extended-typeorm';

export class Migration1795930192822 implements MigrationInterface {
  name = 'Migration1795930192822';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "temporary_token_entity" (
                "id" varchar PRIMARY KEY NOT NULL,
                "name" varchar NOT NULL,
                "decimal" integer NOT NULL,
                "isNative" boolean NOT NULL,
                "chain" varchar NOT NULL,
                "significantDecimal" integer NOT NULL,
                "ergoSideTokenId" varchar NOT NULL,
                "isResident" boolean NOT NULL,
                "totalSupply" bigint
            )
        `);
    await queryRunner.query(`
            INSERT INTO "temporary_token_entity"(
                    "id",
                    "name",
                    "decimal",
                    "isNative",
                    "chain",
                    "significantDecimal",
                    "ergoSideTokenId",
                    "isResident"
                )
            SELECT "id",
                "name",
                "decimal",
                "isNative",
                "chain",
                "significantDecimal",
                "ergoSideTokenId",
                "isResident"
            FROM "token_entity"
        `);
    await queryRunner.query(`
            DROP TABLE "token_entity"
        `);
    await queryRunner.query(`
            ALTER TABLE "temporary_token_entity"
                RENAME TO "token_entity"
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "token_entity"
                RENAME TO "temporary_token_entity"
        `);
    await queryRunner.query(`
            CREATE TABLE "token_entity" (
                "id" varchar PRIMARY KEY NOT NULL,
                "name" varchar NOT NULL,
                "decimal" integer NOT NULL,
                "isNative" boolean NOT NULL,
                "chain" varchar NOT NULL,
                "significantDecimal" integer NOT NULL,
                "ergoSideTokenId" varchar NOT NULL,
                "isResident" boolean NOT NULL
            )
        `);
    await queryRunner.query(`
            INSERT INTO "token_entity"(
                    "id",
                    "name",
                    "decimal",
                    "isNative",
                    "chain",
                    "significantDecimal",
                    "ergoSideTokenId",
                    "isResident"
                )
            SELECT "id",
                "name",
                "decimal",
                "isNative",
                "chain",
                "significantDecimal",
                "ergoSideTokenId",
                "isResident"
            FROM "temporary_token_entity"
        `);
    await queryRunner.query(`
            DROP TABLE "temporary_token_entity"
        `);
  }
}
