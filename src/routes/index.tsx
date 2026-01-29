import { createFileRoute, Navigate } from '@tanstack/react-router';
import { useActiveGame } from '../db/hooks';
import { Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { data: activeGame, isLoading } = useActiveGame();

  if (isLoading) {
    return <div className="text-subtext0">Loading...</div>;
  }

  if (!activeGame) {
    return (
      <div className="max-w-md mx-auto mt-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-text">No Active Game</h1>
        <p className="text-subtext0">
          Start by creating a new game or selecting an existing one.
        </p>
        <div className="flex gap-2 justify-center">
          <Link to="/games/new" className="btn-primary">
            New Game
          </Link>
          <Link to="/games" className="btn-secondary">
            All Games
          </Link>
        </div>
      </div>
    );
  }

  return <Navigate to="/games/$gameId" params={{ gameId: activeGame.id }} />;
}
