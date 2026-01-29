import { useState } from 'react';
import type { Player, Round, RoundPairing } from '../types';
import { RoundCard } from './RoundCard';
import { TeamSelector } from './TeamSelector';
import { TeamSuggestion } from './TeamSuggestion';
import { useCreateRound } from '../db/hooks';
import { getNextSuggestedPairing, getNextRoundNumber } from '../lib/pairings';

interface RoundManagerProps {
  game: { id: string; players: Player[] };
  rounds: Round[];
}

export function RoundManager({ game, rounds }: RoundManagerProps) {
  const [isAddingRound, setIsAddingRound] = useState(false);
  const createRound = useCreateRound();

  const suggestedPairing = getNextSuggestedPairing(game.players, rounds);
  const nextRoundNumber = getNextRoundNumber(rounds);
  const allRoundsComplete = suggestedPairing === null;

  async function handleConfirmTeams(pairing: RoundPairing) {
    await createRound.mutateAsync({
      gameId: game.id,
      roundNumber: nextRoundNumber,
      team1: { playerIds: pairing.team1 },
      team2: { playerIds: pairing.team2 },
      team1Score: null,
      team2Score: null,
    });
    setIsAddingRound(false);
  }

  return (
    <div className="space-y-4">
      {rounds.map((round) => (
        <RoundCard key={round.id} round={round} players={game.players} />
      ))}

      {isAddingRound ? (
        <TeamSelector
          players={game.players}
          suggestedPairing={suggestedPairing}
          onConfirm={handleConfirmTeams}
          onCancel={() => setIsAddingRound(false)}
        />
      ) : allRoundsComplete ? (
        <div className="card text-center">
          <p className="text-green font-medium">
            ✓ All round-robin pairings complete!
          </p>
          <p className="text-sm text-subtext0 mt-1">
            Check the Scoreboard for final standings.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <TeamSuggestion
            players={game.players}
            pairing={suggestedPairing}
          />
          <button
            onClick={() => setIsAddingRound(true)}
            className="btn-primary w-full"
          >
            Start Round {nextRoundNumber}
          </button>
        </div>
      )}
    </div>
  );
}
