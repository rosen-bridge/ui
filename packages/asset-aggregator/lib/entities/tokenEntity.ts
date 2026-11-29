import {
  BigIntValueTransformer,
  Column,
  Entity,
  PrimaryColumn,
} from '@rosen-bridge/extended-typeorm';
import type { Network } from '@rosen-ui/types';

@Entity('token_entity')
export class TokenEntity {
  @PrimaryColumn('varchar')
  id: string;

  @Column('varchar')
  name: string;

  @Column('int')
  decimal: number;

  @Column('int')
  significantDecimal: number;

  @Column('boolean')
  isNative: boolean;

  @Column('varchar')
  chain: Network;

  @Column('varchar')
  ergoSideTokenId: string;

  @Column('boolean')
  isResident: boolean;

  /**
   * Raw (not wrapped) total supply of a wrapped token; null until it is fetched
   */
  @Column({ type: 'bigint', nullable: true, transformer: new BigIntValueTransformer() })
  totalSupply?: bigint | null;
}
