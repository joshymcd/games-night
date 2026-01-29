import { useState } from 'react';
import type { Player, Round } from '../types';
import { PlayerBadge } from './PlayerBadge';
import { formatDifferential } from '../lib/scoring';
import { useUpdateRoundScores } from '../db/hooks';

interface RoundCardProps {
  round: Round;
  players: Player[];
}

export function RoundCard({ round, players }: RoundCardProps) {
  const [isEditing, setIsEditing] = useState(round.team1Score === null);
  const [team1Score, setTeam1Score] = useState(round.team1Score ?? 0);
  const [team2Score, setTeam2Score] = useState(round.team2Score ?? 0);
  const updateScores = useUpdateRoundScores();

  const getPlayer = (id: string) => players.find((p) => p.id === id);
  const isComplete = round.team1Score !== null && round.team2Score !== null;

  async function handleSave() {
    await updateScores.mutateAsync({
      roundId: round.id,
      gameId: round.gameId,
      team1Score,
      team2Score,
    });
    setIsEditing(false);
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-text">Round {round.roundNumber}</h4>
        {isComplete && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm text-subtext0 hover:text-text"
          >
            Edit
          </button>
        )}
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1">
            {round.team1.playerIds.map((id) => {
              const player = getPlayer(id);
              return player ? <PlayerBadge key={id} player={player} size="sm" /> : null;
            })}
          </div>
          {isEditing ? (
            <input
              type="number"
              value={team1Score}
              onChange={(e) => setTeam1Score(Number(e.target.value))}
              className="input text-center"
              min={0}
            />
          ) : (
            <div className="text-2xl font-bold text-text text-center">
              {round.team1Score ?? '—'}
            </div>
          )}
        </div>

        <div className="text-subtext0 font-medium">vs</div>

        <div className="space-y-2">
          <div className="flex flex-wrap gap-1 justify-end">
            {round.team2.playerIds.map((id) => {
              const player = getPlayer(id);
              return player ? <PlayerBadge key={id} player={player} size="sm" /> : null;
            })}
          </div>
          {isEditing ? (
            <input
              type="number"
              value={team2Score}
              onChange={(e) => setTeam2Score(Number(e.target.value))}
              className="input text-center"
              min={0}
            />
          ) : (
            <div className="text-2xl font-bold text-text text-center">
              {round.team2Score ?? '—'}
            </div>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="mt-4 flex justify-end">
          <button onClick={handleSave} className="btn-primary">
            Save Scores
          </button>
        </div>
      )}

      {isComplete && !isEditing && round.team1Score !== null && round.team2Score !== null && (
        <div className="mt-3 text-sm text-subtext0 text-center">
          Differential: {formatDifferential(round.team1Score - round.team2Score)}
        </div>
      )}
    </div>
  );
}
