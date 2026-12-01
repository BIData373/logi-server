#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/2801a93fda26179f14ffb41e6fad66f1c89f1814b2add4af90a9151c54fbbe7b/contract';
import endContract from '../../snapshots/2801a93fda26179f14ffb41e6fad66f1c89f1814b2add4af90a9151c54fbbe7b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a7f2b7b91702d1b16207faadaf1a36e99e417e0c29ba83ad2b69c99a6ebdcf8d/contract';
import startContract from '../../snapshots/a7f2b7b91702d1b16207faadaf1a36e99e417e0c29ba83ad2b69c99a6ebdcf8d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropDefault({ schema: 'public', table: 'cart_items', column: 'created_at' }),
      this.dropDefault({ schema: 'public', table: 'order_items', column: 'created_at' }),
      this.dropDefault({ schema: 'public', table: 'products', column: 'created_at' }),
      this.dropDefault({ schema: 'public', table: 'users', column: 'created_at' }),
      this.addColumn({
        schema: 'public',
        table: 'images',
        column: col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'orders',
        column: col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'products',
        column: col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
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
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_updated_by_idx_65a72f86',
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
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
