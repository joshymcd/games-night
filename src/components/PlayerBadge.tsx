import type { Player } from '../types';
import { PLAYER_COLORS } from '../lib/colors';

interface PlayerBadgeProps {
  player: Player;
  size?: 'sm' | 'md' | 'lg';
}

export function PlayerBadge({ player, size = 'md' }: PlayerBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full text-white ${sizeClasses[size]}`}
      style={{ backgroundColor: PLAYER_COLORS[player.color] }}
    >
      {player.name}
    </span>
  );
}
