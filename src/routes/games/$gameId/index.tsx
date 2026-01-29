import { createFileRoute, Link } from '@tanstack/react-router';
import { useGame, useRounds } from '../../../db/hooks';
import { RoundManager } from '../../../components/RoundManager';

export const Route = createFileRoute('/games/$gameId/')({
  component: GameDetailPage,
});

function GameDetailPage() {
  const { gameId } = Route.useParams();
  const { data: game, isLoading: gameLoading } = useGame(gameId);
  const { data: rounds, isLoading: roundsLoading } = useRounds(gameId);

  if (gameLoading || roundsLoading) {
    return <div className="text-subtext0">Loading...</div>;
  }

  if (!game) {
    return <div className="text-red">Game not found</div>;
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">{game.name}</h1>
        <nav className="flex gap-2">
          <Link
            to="/games/$gameId/scoreboard"
            params={{ gameId }}
            className="btn-secondary"
          >
            Scoreboard
          </Link>
          <Link
            to="/games/$gameId/settings"
            params={{ gameId }}
            className="btn-ghost"
          >
            Settings
          </Link>
        </nav>
      </header>
      <RoundManager game={game} rounds={rounds ?? []} />
    </div>
  );
}
