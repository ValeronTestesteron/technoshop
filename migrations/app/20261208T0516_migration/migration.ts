#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/26f49706bab2d5545a3c1a7f8377ee3df3bff64b7bbd9fc3d0ec9281bdab4412/contract';
import endContract from '../../snapshots/26f49706bab2d5545a3c1a7f8377ee3df3bff64b7bbd9fc3d0ec9281bdab4412/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/4a1ee2a7a7d3fe7d5e499ec3d86eb647194d82ff61efef2ae00a29d0fe9a6101/contract';
import startContract from '../../snapshots/4a1ee2a7a7d3fe7d5e499ec3d86eb647194d82ff61efef2ae00a29d0fe9a6101/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product',
        column: 'description',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product',
        column: 'shortDescription',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
