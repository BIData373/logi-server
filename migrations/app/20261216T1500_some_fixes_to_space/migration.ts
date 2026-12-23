#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/833644d47f827095316a6bae9a1da750dec435d81cd1cdf293e508ed23aaed6f/contract';
import endContract from '../../snapshots/833644d47f827095316a6bae9a1da750dec435d81cd1cdf293e508ed23aaed6f/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b53ef5534e33cafd5505bcfbac79bba002d49e52ea418b7b844083e7fbcdea4f/contract';
import startContract from '../../snapshots/b53ef5534e33cafd5505bcfbac79bba002d49e52ea418b7b844083e7fbcdea4f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'orders',
        column: col('space_id', 'int4', {
          notNull: true,
          default: lit(1),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
      this.createIndex({
        schema: 'public',
        table: 'orders',
        index: 'orders_space_id_idx_5ce13788',
        columns: ['space_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'orders',
        foreignKey: {
          name: 'orders_space_id_fkey',
          columns: ['space_id'],
          references: { schema: 'public', table: 'spaces', columns: ['id'] },
        },
      }),
      this.renameIndex({
        schema: 'public',
        table: 'orders',
        from: 'order_created_By_e13bb8bf',
        to: 'orders_created_by_idx_e13bb8bf',
      }),
      this.renameIndex({
        schema: 'public',
        table: 'orders',
        from: 'order_updated_by_65a72f86',
        to: 'orders_updated_by_idx_65a72f86',
      }),
      this.renameIndex({
        schema: 'public',
        table: 'variants',
        from: 'variant_created_by_e13bb8bf',
        to: 'variants_created_by_idx_e13bb8bf',
      }),
      this.renameIndex({
        schema: 'public',
        table: 'variants',
        from: 'variant_created_from_22a2b7d2',
        to: 'variants_product_id_idx_22a2b7d2',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
