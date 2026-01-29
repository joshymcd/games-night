import type { Player, Round, PlayerScore } from '../types';

export function calculatePlayerScores(
  players: Player[],
  rounds: Round[]
): PlayerScore[] {
  const scoreMap = new Map<
    string,
    {
      totalDifferential: number;
      matchesPlayed: number;
      wins: number;
      losses: number;
      draws: number;
    }
  >();

  for (const player of players) {
    scoreMap.set(player.id, {
      totalDifferential: 0,
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      draws: 0,
    });
  }

  for (const round of rounds) {
    if (round.team1Score === null || round.team2Score === null) {
      continue;
    }

    const diff = round.team1Score - round.team2Score;

    for (const playerId of round.team1.playerIds) {
      const entry = scoreMap.get(playerId);
      if (entry) {
        entry.totalDifferential += diff;
        entry.matchesPlayed += 1;
        if (diff > 0) entry.wins += 1;
        else if (diff < 0) entry.losses += 1;
        else entry.draws += 1;
      }
    }

    for (const playerId of round.team2.playerIds) {
      const entry = scoreMap.get(playerId);
      if (entry) {
        entry.totalDifferential += -diff;
        entry.matchesPlayed += 1;
        if (diff < 0) entry.wins += 1;
        else if (diff > 0) entry.losses += 1;
        else entry.draws += 1;
      }
    }
  }

  return players
    .map((player) => ({
      playerId: player.id,
      playerName: player.name,
      ...scoreMap.get(player.id)!,
    }))
    .sort((a, b) => {
      if (b.totalDifferential !== a.totalDifferential) {
        return b.totalDifferential - a.totalDifferential;
      }
      if (b.wins !== a.wins) {
        return b.wins - a.wins;
      }
      return b.matchesPlayed - a.matchesPlayed;
    });
}

export function formatDifferential(diff: number): string {
  if (diff > 0) return `+${diff}`;
  return String(diff);
}
