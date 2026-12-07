#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/8d2e710a245a259105498afae1f55d1fb90c64564589ba63aa33cf34ccd86fcc/contract';
import endContract from '../../snapshots/8d2e710a245a259105498afae1f55d1fb90c64564589ba63aa33cf34ccd86fcc/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e332684a095fdc1f991aa90500bd13e41768ecada2587adca8431f7543b2048f/contract';
import startContract from '../../snapshots/e332684a095fdc1f991aa90500bd13e41768ecada2587adca8431f7543b2048f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'todos',
        columns: [
          col('description', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('done', 'bool', { notNull: true, codecRef: { codecId: 'pg/bool@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
