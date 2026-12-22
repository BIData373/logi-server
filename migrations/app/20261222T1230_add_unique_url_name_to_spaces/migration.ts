#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/833644d47f827095316a6bae9a1da750dec435d81cd1cdf293e508ed23aaed6f/contract';
import startContract from '../../snapshots/833644d47f827095316a6bae9a1da750dec435d81cd1cdf293e508ed23aaed6f/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a7dd9b77619ff666fa0d8fce7db1d6ba764f7634db98d7bd9c9d9b16d9264ebc/contract';
import endContract from '../../snapshots/a7dd9b77619ff666fa0d8fce7db1d6ba764f7634db98d7bd9c9d9b16d9264ebc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropDefault({ schema: 'public', table: 'orders', column: 'space_id' }),
      this.addUnique({
        schema: 'public',
        table: 'spaces',
        constraint: 'spaces_url_name_key',
        columns: ['url_name'],
      }),
      this.renameConstraint({
        schema: 'public',
        table: 'spaces',
        kind: 'foreignKey',
        from: 'group_image_fkey',
        to: 'space_image_fkey',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
