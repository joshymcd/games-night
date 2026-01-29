import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useGame, useDeleteGame } from '../../../db/hooks';

export const Route = createFileRoute('/games/$gameId/settings')({
  component: SettingsPage,
});

function SettingsPage() {
  const { gameId } = Route.useParams();
  const navigate = useNavigate({ from: Route.fullPath });
  const { data: game } = useGame(gameId);
  const deleteGame = useDeleteGame();

  if (!game) {
    return <div className="text-subtext0">Loading...</div>;
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this game?')) {
      deleteGame.mutate(gameId);
      navigate({ to: '/games' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/games/$gameId"
          params={{ gameId }}
          className="btn-ghost"
        >
          ← Back
        </Link>
        <h1 className="text-2xl font-bold text-text">Settings</h1>
      </div>

      <div className="card space-y-4">
        <h2 className="font-semibold text-text">Danger Zone</h2>
        <button onClick={handleDelete} className="btn-danger">
          Delete Game
        </button>
      </div>
    </div>
  );
}
