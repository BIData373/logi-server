#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/8284f21078707020412ad4bb9e2ff78d6316d3af81b997dced464f9779650e6c/contract';
import endContract from '../../snapshots/8284f21078707020412ad4bb9e2ff78d6316d3af81b997dced464f9779650e6c/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/8e22b2137f45061cfe9398338deeac07319ecce88428759b34aaff4b1bf17b65/contract';
import startContract from '../../snapshots/8e22b2137f45061cfe9398338deeac07319ecce88428759b34aaff4b1bf17b65/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'images',
        constraint: 'images_category_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'category',
        index: 'category_image_id_idx_07d46388',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'images',
        index: 'images_category_id_idx_da7213d4',
      }),
      this.dropColumn({ schema: 'public', table: 'images', column: 'category_id' }),
      this.addUnique({
        schema: 'public',
        table: 'category',
        constraint: 'category_image_id_key',
        columns: ['image_id'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
