#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/2801a93fda26179f14ffb41e6fad66f1c89f1814b2add4af90a9151c54fbbe7b/contract';
import startContract from '../../snapshots/2801a93fda26179f14ffb41e6fad66f1c89f1814b2add4af90a9151c54fbbe7b/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/50fcc1fd17a277e5d94b248de86bf0b779b586cc5edfff2b8535b18382223225/contract';
import endContract from '../../snapshots/50fcc1fd17a277e5d94b248de86bf0b779b586cc5edfff2b8535b18382223225/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'orders',
        constraint: 'orders_updated_by_fkey',
        kind: 'foreignKey',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'orders',
        index: 'orders_updated_by_idx_65a72f86',
      }),
      this.dropColumn({ schema: 'public', table: 'orders', column: 'updated_by' }),
      this.addColumn({
        schema: 'public',
        table: 'variants',
        column: col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.createIndex({
        schema: 'public',
        table: 'variants',
        index: 'variants_updated_by_idx_65a72f86',
        columns: ['updated_by'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'variants',
        foreignKey: {
          name: 'variants_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
