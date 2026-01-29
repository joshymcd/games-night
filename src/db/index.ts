import Dexie, { type EntityTable } from 'dexie';
import type { Game, Round } from '../types';

export const db = new Dexie('overcooked-tracker') as Dexie & {
  games: EntityTable<Game, 'id'>;
  rounds: EntityTable<Round, 'id'>;
};

db.version(1).stores({
  games: 'id, createdAt, isActive',
  rounds: 'id, gameId, roundNumber, [gameId+roundNumber]',
});
