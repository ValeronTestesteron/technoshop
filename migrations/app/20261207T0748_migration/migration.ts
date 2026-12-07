#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/26212bf68bdb7056f27be971f2e6cbb5b4a9811ca52d5b14d8d3f6194cba05c6/contract';
import startContract from '../../snapshots/26212bf68bdb7056f27be971f2e6cbb5b4a9811ca52d5b14d8d3f6194cba05c6/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/4a1ee2a7a7d3fe7d5e499ec3d86eb647194d82ff61efef2ae00a29d0fe9a6101/contract';
import endContract from '../../snapshots/4a1ee2a7a7d3fe7d5e499ec3d86eb647194d82ff61efef2ae00a29d0fe9a6101/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('stock', 'int4', {
          notNull: true,
          default: lit(0),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Category',
        column: 'slug',
        type: 'text',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product',
        column: 'brand',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product',
        column: 'price',
        type: 'int4',
        temporaryDefault: sql`0`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product',
        column: 'slug',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'Category',
        constraint: 'Category_slug_key',
        columns: ['slug'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Product',
        index: 'Product_brand_idx_13825d71',
        columns: ['brand'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Product',
        index: 'Product_categoryId_price_idx_d679ef1f',
        columns: ['categoryId', 'price'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
