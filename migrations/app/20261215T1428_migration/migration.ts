#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4e16b805ac985010340401a5bd30617afc88c10478e71e80d08c5c420cc241f7/contract';
import endContract from '../../snapshots/4e16b805ac985010340401a5bd30617afc88c10478e71e80d08c5c420cc241f7/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/76c06ab3fcc922419567c479106d37e6cc86e1abd9fb3e392aec9da1956209b1/contract';
import startContract from '../../snapshots/76c06ab3fcc922419567c479106d37e6cc86e1abd9fb3e392aec9da1956209b1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        schema: 'public',
        table: 'CartItem',
        column: col('quantity', 'int4', { default: lit(1), codecRef: { codecId: 'pg/int4@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
