import { Migration1797326767642 } from './postgres/1797326767642-migration';
import { Migration1797326767644 } from './postgres/1797326767644-migration';
import { Migration1797326767643 } from './sqlite/1797326767643-migration';

export default {
  postgres: [Migration1797326767642, Migration1797326767644],
  sqlite: [Migration1797326767643],
};
