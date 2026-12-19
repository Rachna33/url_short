#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/8d2e710a245a259105498afae1f55d1fb90c64564589ba63aa33cf34ccd86fcc/contract';
import startContract from '../../snapshots/8d2e710a245a259105498afae1f55d1fb90c64564589ba63aa33cf34ccd86fcc/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/c9ae007a8e0d08609a29d836179f79f409db851ba7885b3548a000d2f5b235f1/contract';
import endContract from '../../snapshots/c9ae007a8e0d08609a29d836179f79f409db851ba7885b3548a000d2f5b235f1/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'username' }),
      this.dropTable({ schema: 'public', table: 'todos' }),
      this.createTable({
        schema: 'public',
        table: 'Url',
        columns: [
          col('clicks', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('custom_alias', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('expiration_date', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('original_url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('short_url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Url',
        constraint: 'Url_custom_alias_key',
        columns: ['custom_alias'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Url',
        constraint: 'Url_short_url_key',
        columns: ['short_url'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Url',
        index: 'Url_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Url',
        foreignKey: {
          name: 'Url_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
