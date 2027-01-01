#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/1630c7265b02aa4b36e1d32d2b18a92bcb26c9b0aedddcd8462c9c8494ffaa4b/contract';
import endContract from '../../snapshots/1630c7265b02aa4b36e1d32d2b18a92bcb26c9b0aedddcd8462c9c8494ffaa4b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a7dd9b77619ff666fa0d8fce7db1d6ba764f7634db98d7bd9c9d9b16d9264ebc/contract';
import startContract from '../../snapshots/a7dd9b77619ff666fa0d8fce7db1d6ba764f7634db98d7bd9c9d9b16d9264ebc/contract.json' with { type: 'json' };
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
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('created_by', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('deleted_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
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
      this.createTable({
        schema: 'public',
        table: 'permissions',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('created_by', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('is_bi', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('space_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'], { name: 'permissions_pkey' })],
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
        table: 'permissions',
        index: 'permissions_created_by_idx_e13bb8bf',
        columns: ['created_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'permissions',
        index: 'permissions_space_id_idx_5ce13788',
        columns: ['space_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'permissions',
        index: 'permissions_updated_by_idx_65a72f86',
        columns: ['updated_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'permissions',
        index: 'permissions_user_id_idx_6c952402',
        columns: ['user_id'],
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
        table: 'permissions',
        foreignKey: {
          name: 'permissions_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'permissions',
        foreignKey: {
          name: 'permissions_created_in_fkey',
          columns: ['space_id'],
          references: { schema: 'public', table: 'spaces', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'permissions',
        foreignKey: {
          name: 'permissions_created_by_fkey',
          columns: ['created_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'permissions',
        foreignKey: {
          name: 'permissions_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
