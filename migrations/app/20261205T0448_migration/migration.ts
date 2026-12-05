#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/19923ca201903ef5af6c9cb770c04fd9d2821564809070909f5f69aba0126220/contract';
import startContract from '../../snapshots/19923ca201903ef5af6c9cb770c04fd9d2821564809070909f5f69aba0126220/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/26212bf68bdb7056f27be971f2e6cbb5b4a9811ca52d5b14d8d3f6194cba05c6/contract';
import endContract from '../../snapshots/26212bf68bdb7056f27be971f2e6cbb5b4a9811ca52d5b14d8d3f6194cba05c6/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('verified', 'bool', {
          notNull: true,
          default: lit(false),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
