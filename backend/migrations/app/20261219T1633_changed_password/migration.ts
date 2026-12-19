#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/0f50a8a9a76428e11f86b58368c6b096d7b9aca6808c182cf31e8da1d35229a3/contract';
import endContract from '../../snapshots/0f50a8a9a76428e11f86b58368c6b096d7b9aca6808c182cf31e8da1d35229a3/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c9ae007a8e0d08609a29d836179f79f409db851ba7885b3548a000d2f5b235f1/contract';
import startContract from '../../snapshots/c9ae007a8e0d08609a29d836179f79f409db851ba7885b3548a000d2f5b235f1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'passwordHash',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
