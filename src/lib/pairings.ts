import type { Player, Round, RoundPairing } from '../types';

export function getAllPairings(playerIds: string[]): RoundPairing[] {
  if (playerIds.length !== 4) {
    throw new Error('Round-robin requires exactly 4 players');
  }

  const [a, b, c, d] = playerIds;

  if (!a || !b || !c || !d) {
    throw new Error('All player IDs must be defined');
  }

  return [
    { team1: [a, b], team2: [c, d] },
    { team1: [a, c], team2: [b, d] },
    { team1: [a, d], team2: [b, c] },
  ];
}

export function getPlayedPairings(rounds: Round[]): Set<string> {
  const played = new Set<string>();

  for (const round of rounds) {
    const team1Key = [...round.team1.playerIds].sort().join(',');
    const team2Key = [...round.team2.playerIds].sort().join(',');
    played.add(`${team1Key}|${team2Key}`);
  }

  return played;
}

export function getNextSuggestedPairing(
  players: Player[],
  rounds: Round[]
): RoundPairing | null {
  const playerIds = players.map((p) => p.id);
  const allPairings = getAllPairings(playerIds);
  const playedPairings = getPlayedPairings(rounds);

  for (const pairing of allPairings) {
    const team1Key = [...pairing.team1].sort().join(',');
    const team2Key = [...pairing.team2].sort().join(',');
    const key = `${team1Key}|${team2Key}`;

    if (!playedPairings.has(key)) {
      return pairing;
    }
  }

  return null;
}

export function getNextRoundNumber(rounds: Round[]): number {
  if (rounds.length === 0) return 1;
  return Math.max(...rounds.map((r) => r.roundNumber)) + 1;
}
