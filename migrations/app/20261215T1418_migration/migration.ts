#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/26f49706bab2d5545a3c1a7f8377ee3df3bff64b7bbd9fc3d0ec9281bdab4412/contract';
import startContract from '../../snapshots/26f49706bab2d5545a3c1a7f8377ee3df3bff64b7bbd9fc3d0ec9281bdab4412/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/76c06ab3fcc922419567c479106d37e6cc86e1abd9fb3e392aec9da1956209b1/contract';
import endContract from '../../snapshots/76c06ab3fcc922419567c479106d37e6cc86e1abd9fb3e392aec9da1956209b1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        schema: 'public',
        table: 'CartItem',
        column: col('quantity', 'int4', { default: lit(0), codecRef: { codecId: 'pg/int4@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
