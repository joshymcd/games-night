import { createFileRoute, Link } from '@tanstack/react-router';
import { useGame, useRounds } from '../../../db/hooks';
import { calculatePlayerScores } from '../../../lib/scoring';
import { ScoreboardTable } from '../../../components/ScoreboardTable';

export const Route = createFileRoute('/games/$gameId/scoreboard')({
  component: ScoreboardPage,
});

function ScoreboardPage() {
  const { gameId } = Route.useParams();
  const { data: game } = useGame(gameId);
  const { data: rounds } = useRounds(gameId);

  if (!game || !rounds) {
    return <div className="text-subtext0">Loading...</div>;
  }

  const playerScores = calculatePlayerScores(game.players, rounds);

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
        <h1 className="text-2xl font-bold text-text">Scoreboard</h1>
      </div>
      <ScoreboardTable players={game.players} scores={playerScores} />
    </div>
  );
}
