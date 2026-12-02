#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/50fcc1fd17a277e5d94b248de86bf0b779b586cc5edfff2b8535b18382223225/contract';
import startContract from '../../snapshots/50fcc1fd17a277e5d94b248de86bf0b779b586cc5edfff2b8535b18382223225/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/fee2588115b5dc8da918637d978273b435722cf54aac01743c917ab851b0f832/contract';
import endContract from '../../snapshots/fee2588115b5dc8da918637d978273b435722cf54aac01743c917ab851b0f832/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'orders',
        column: 'updated_by',
        type: 'int4',
      }),
      this.createIndex({
        schema: 'public',
        table: 'orders',
        index: 'order_updated_by_65a72f86',
        columns: ['updated_by'],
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
      this.renameIndex({
        schema: 'public',
        table: 'variants',
        from: 'varient_created_By_e13bb8bf',
        to: 'variant_created_by_e13bb8bf',
      }),
      this.renameIndex({
        schema: 'public',
        table: 'variants',
        from: 'varient_created_from_22a2b7d2',
        to: 'variant_created_from_22a2b7d2',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
