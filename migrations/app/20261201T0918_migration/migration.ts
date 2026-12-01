#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/a4530d7e4dd1bc3b33f4035eef6d74cb6203228900cbbc5a654ec11b1ada5bc1/contract';
import startContract from '../../snapshots/a4530d7e4dd1bc3b33f4035eef6d74cb6203228900cbbc5a654ec11b1ada5bc1/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bb3d7d2583d695821738f633cf993622232278b0b8e3faef3cc01bb419ef18b9/contract';
import endContract from '../../snapshots/bb3d7d2583d695821738f633cf993622232278b0b8e3faef3cc01bb419ef18b9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'images',
        column: col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'orders',
        column: 'updated_by',
        type: 'int4',
      }),
      this.createIndex({
        schema: 'public',
        table: 'images',
        index: 'images_updated_by_idx_65a72f86',
        columns: ['updated_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'orders',
        index: 'orders_updated_by_idx_65a72f86',
        columns: ['updated_by'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'images',
        foreignKey: {
          name: 'images_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'orders',
        foreignKey: {
          name: 'orders_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
