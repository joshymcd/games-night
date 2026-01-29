export type PlayerColor = 'red' | 'blue' | 'green' | 'mauve';

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
}

export interface Team {
  playerIds: [string, string];
}

export interface Round {
  id: string;
  gameId: string;
  roundNumber: number;
  team1: Team;
  team2: Team;
  team1Score: number | null;
  team2Score: number | null;
  createdAt: Date;
  completedAt: Date | null;
}

export interface Game {
  id: string;
  name: string;
  players: Player[];
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface PlayerScore {
  playerId: string;
  playerName: string;
  totalDifferential: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
}

export interface RoundPairing {
  team1: [string, string];
  team2: [string, string];
}
