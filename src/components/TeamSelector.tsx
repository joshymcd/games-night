import { useState } from 'react';
import type { Player, RoundPairing } from '../types';
import { PlayerBadge } from './PlayerBadge';

interface TeamSelectorProps {
  players: Player[];
  suggestedPairing: RoundPairing | null;
  onConfirm: (pairing: RoundPairing) => void;
  onCancel: () => void;
}

export function TeamSelector({ players, suggestedPairing, onConfirm, onCancel }: TeamSelectorProps) {
  const [team1, setTeam1] = useState<string[]>(suggestedPairing?.team1 ?? []);
  const [team2, setTeam2] = useState<string[]>(suggestedPairing?.team2 ?? []);

  const unassigned = players.filter(
    (p) => !team1.includes(p.id) && !team2.includes(p.id)
  );

  const canConfirm = team1.length === 2 && team2.length === 2;

  function togglePlayer(playerId: string, targetTeam: 'team1' | 'team2') {
    if (targetTeam === 'team1') {
      if (team1.includes(playerId)) {
        setTeam1(team1.filter((id) => id !== playerId));
      } else if (team1.length < 2) {
        setTeam2(team2.filter((id) => id !== playerId));
        setTeam1([...team1, playerId]);
      }
    } else {
      if (team2.includes(playerId)) {
        setTeam2(team2.filter((id) => id !== playerId));
      } else if (team2.length < 2) {
        setTeam1(team1.filter((id) => id !== playerId));
        setTeam2([...team2, playerId]);
      }
    }
  }

  function handleConfirm() {
    if (!canConfirm) return;
    onConfirm({
      team1: team1 as [string, string],
      team2: team2 as [string, string],
    });
  }

  const getPlayer = (id: string) => players.find((p) => p.id === id);

  return (
    <div className="card space-y-4">
      <h3 className="font-semibold text-text">Select Teams</h3>

      {suggestedPairing && (
        <p className="text-sm text-subtext0">
          Suggested pairing pre-filled (round-robin)
        </p>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-subtext1">Team 1</h4>
          <div className="min-h-[60px] p-2 bg-surface0 rounded-lg flex flex-wrap gap-2">
            {team1.map((id) => {
              const player = getPlayer(id);
              return player ? (
                <button key={id} onClick={() => togglePlayer(id, 'team1')}>
                  <PlayerBadge player={player} />
                </button>
              ) : null;
            })}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-subtext1">Team 2</h4>
          <div className="min-h-[60px] p-2 bg-surface0 rounded-lg flex flex-wrap gap-2">
            {team2.map((id) => {
              const player = getPlayer(id);
              return player ? (
                <button key={id} onClick={() => togglePlayer(id, 'team2')}>
                  <PlayerBadge player={player} />
                </button>
              ) : null;
            })}
          </div>
        </div>
      </div>

      {unassigned.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-subtext1">Click to assign:</h4>
          <div className="flex flex-wrap gap-2">
            {unassigned.map((player) => (
              <div key={player.id} className="flex gap-2 items-center">
                <button onClick={() => togglePlayer(player.id, 'team1')} className="btn-secondary text-xs">
                  <PlayerBadge player={player} size="sm" /> → T1
                </button>
                <button onClick={() => togglePlayer(player.id, 'team2')} className="btn-secondary text-xs">
                  <PlayerBadge player={player} size="sm" /> → T2
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 justify-end">
        <button onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
        <button
          onClick={handleConfirm}
          disabled={!canConfirm}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Confirm Teams
        </button>
      </div>
    </div>
  );
}
