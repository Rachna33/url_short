#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0f50a8a9a76428e11f86b58368c6b096d7b9aca6808c182cf31e8da1d35229a3/contract';
import startContract from '../../snapshots/0f50a8a9a76428e11f86b58368c6b096d7b9aca6808c182cf31e8da1d35229a3/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/b93b3fad94bbe11d31e5340d542f12a150483b404dcba9f302a0b6f5d9363337/contract';
import endContract from '../../snapshots/b93b3fad94bbe11d31e5340d542f12a150483b404dcba9f302a0b6f5d9363337/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropColumn({ schema: 'public', table: 'User', column: 'name' })];
  }
}

MigrationCLI.run(import.meta.url, M);
