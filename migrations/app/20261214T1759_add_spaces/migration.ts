#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/8284f21078707020412ad4bb9e2ff78d6316d3af81b997dced464f9779650e6c/contract';
import startContract from '../../snapshots/8284f21078707020412ad4bb9e2ff78d6316d3af81b997dced464f9779650e6c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/b53ef5534e33cafd5505bcfbac79bba002d49e52ea418b7b844083e7fbcdea4f/contract';
import endContract from '../../snapshots/b53ef5534e33cafd5505bcfbac79bba002d49e52ea418b7b844083e7fbcdea4f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'space_users',
        columns: [
          col('space_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['user_id', 'space_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'spaces',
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
          col('image_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('parent_space_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updated_by', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('url_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'], { name: 'space_pkey' })],
      }),
      this.createIndex({
        schema: 'public',
        table: 'space_users',
        index: 'space_users_space_id_idx_5ce13788',
        columns: ['space_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'space_users',
        index: 'space_users_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'spaces',
        index: 'spaces_created_by_idx_e13bb8bf',
        columns: ['created_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'spaces',
        index: 'spaces_image_id_idx_07d46388',
        columns: ['image_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'spaces',
        index: 'spaces_parent_space_id_idx_985fa070',
        columns: ['parent_space_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'spaces',
        index: 'spaces_updated_by_idx_65a72f86',
        columns: ['updated_by'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'space_users',
        foreignKey: {
          name: 'space_users_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'space_users',
        foreignKey: {
          name: 'space_users_space_id_fkey',
          columns: ['space_id'],
          references: { schema: 'public', table: 'spaces', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'spaces',
        foreignKey: {
          name: 'group_image_fkey',
          columns: ['image_id'],
          references: { schema: 'public', table: 'images', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'spaces',
        foreignKey: {
          name: 'space_created_by_fkey',
          columns: ['created_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'spaces',
        foreignKey: {
          name: 'space_updated_by_fkey',
          columns: ['updated_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'spaces',
        foreignKey: {
          name: 'spaces_parent_space_id_fkey',
          columns: ['parent_space_id'],
          references: { schema: 'public', table: 'spaces', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
