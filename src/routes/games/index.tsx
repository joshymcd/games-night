import { createFileRoute, Link } from '@tanstack/react-router';
import { useGames, useSetActiveGame, useDeleteGame } from '../../db/hooks';

export const Route = createFileRoute('/games/')({
  component: GamesListPage,
});

function GamesListPage() {
  const { data: games, isLoading } = useGames();
  const setActiveGame = useSetActiveGame();
  const deleteGame = useDeleteGame();

  if (isLoading) {
    return <div className="text-subtext0">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">All Games</h1>
        <Link to="/games/new" className="btn-primary">
          New Game
        </Link>
      </div>

      {games?.length === 0 ? (
        <div className="card text-center">
          <p className="text-subtext0">No games yet. Create your first game!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {games?.map((game) => (
            <div
              key={game.id}
              className={`card flex items-center justify-between ${
                game.isActive ? 'border-mauve' : ''
              }`}
            >
              <div>
                <h3 className="font-semibold text-text">{game.name}</h3>
                <p className="text-sm text-subtext0">
                  {game.players.length} players • {game.isActive ? 'Active' : 'Inactive'}
                </p>
              </div>
              <div className="flex gap-2">
                {!game.isActive && (
                  <button
                    onClick={() => setActiveGame.mutate(game.id)}
                    className="btn-secondary text-sm"
                  >
                    Activate
                  </button>
                )}
                <Link
                  to="/games/$gameId"
                  params={{ gameId: game.id }}
                  className="btn-primary text-sm"
                >
                  Open
                </Link>
                <button
                  onClick={() => {
                    if (confirm('Delete this game?')) {
                      deleteGame.mutate(game.id);
                    }
                  }}
                  className="btn-ghost text-sm text-red"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
