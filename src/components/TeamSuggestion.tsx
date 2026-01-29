import type { Player, RoundPairing } from '../types';
import { PlayerBadge } from './PlayerBadge';

interface TeamSuggestionProps {
  players: Player[];
  pairing: RoundPairing | null;
}

export function TeamSuggestion({ players, pairing }: TeamSuggestionProps) {
  if (!pairing) return null;

  const getPlayer = (id: string) => players.find((p) => p.id === id);

  return (
    <div className="card bg-lavender/10 border-lavender/30">
      <p className="text-sm text-subtext1 mb-2">Suggested next pairing:</p>
      <div className="flex items-center justify-center gap-4">
        <div className="flex gap-1">
          {pairing.team1.map((id) => {
            const player = getPlayer(id);
            return player ? <PlayerBadge key={id} player={player} size="sm" /> : null;
          })}
        </div>
        <span className="text-subtext0 font-medium">vs</span>
        <div className="flex gap-1">
          {pairing.team2.map((id) => {
            const player = getPlayer(id);
            return player ? <PlayerBadge key={id} player={player} size="sm" /> : null;
          })}
        </div>
      </div>
    </div>
  );
}
