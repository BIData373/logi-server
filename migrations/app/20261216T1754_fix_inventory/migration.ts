#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/86504c1a9c38394dcd9340de77acde7e35e156dced3b071023fe2e639abd2f48/contract';
import endContract from '../../snapshots/86504c1a9c38394dcd9340de77acde7e35e156dced3b071023fe2e639abd2f48/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ca1acaf734254d843a71204c41fe6dc2577dd7b4a4a6676ae79de3f177741823/contract';
import startContract from '../../snapshots/ca1acaf734254d843a71204c41fe6dc2577dd7b4a4a6676ae79de3f177741823/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'inventories',
        constraint: 'inventories_category_fkey',
        kind: 'foreignKey',
      }),
      this.dropColumn({ schema: 'public', table: 'inventories', column: 'description' }),
      this.dropIndex({
        schema: 'public',
        table: 'inventories',
        index: 'inventories_category_id_idx_da7213d4',
      }),
      this.dropColumn({ schema: 'public', table: 'inventories', column: 'category_id' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
