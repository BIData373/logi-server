#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/b53ef5534e33cafd5505bcfbac79bba002d49e52ea418b7b844083e7fbcdea4f/contract';
import startContract from '../../snapshots/b53ef5534e33cafd5505bcfbac79bba002d49e52ea418b7b844083e7fbcdea4f/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ca1acaf734254d843a71204c41fe6dc2577dd7b4a4a6676ae79de3f177741823/contract';
import endContract from '../../snapshots/ca1acaf734254d843a71204c41fe6dc2577dd7b4a4a6676ae79de3f177741823/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'inventories',
        columns: [
          col('category_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('created_by', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('deleted_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('space_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'], { name: 'inventories_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'inventory_variants',
        columns: [
          col('inventory_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('variant_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['variant_id', 'inventory_id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'orders',
        column: col('space_id', 'int4', {
          notNull: true,
          default: lit(1),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'inventories',
        constraint: 'inventories_space_id_key',
        columns: ['space_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inventories',
        index: 'inventories_category_id_idx_da7213d4',
        columns: ['category_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inventories',
        index: 'inventories_created_by_idx_e13bb8bf',
        columns: ['created_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inventories',
        index: 'inventories_updated_by_idx_65a72f86',
        columns: ['updated_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inventory_variants',
        index: 'inventory_variants_inventory_id_idx_d5937af2',
        columns: ['inventory_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inventory_variants',
        index: 'inventory_variants_variant_id_idx_4a7fac73',
        columns: ['variant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'orders',
        index: 'orders_space_id_idx_5ce13788',
        columns: ['space_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventories',
        foreignKey: {
          name: 'inventories_created_by_fkey',
          columns: ['created_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventories',
        foreignKey: {
          name: 'inventories_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventories',
        foreignKey: {
          name: 'inventories_category_fkey',
          columns: ['category_id'],
          references: { schema: 'public', table: 'category', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventories',
        foreignKey: {
          name: 'inventories_space_id_fkey',
          columns: ['space_id'],
          references: { schema: 'public', table: 'spaces', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventory_variants',
        foreignKey: {
          name: 'inventory_variants_variant_id_fkey',
          columns: ['variant_id'],
          references: { schema: 'public', table: 'variants', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventory_variants',
        foreignKey: {
          name: 'inventory_variants_inventory_id_fkey',
          columns: ['inventory_id'],
          references: { schema: 'public', table: 'inventories', columns: ['id'] },
        },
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
