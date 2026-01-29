import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useCreateGame } from '../../db/hooks';
import { nanoid } from 'nanoid';

export const Route = createFileRoute('/games/new')({
  component: NewGamePage,
});

function NewGamePage() {
  const navigate = useNavigate({ from: Route.fullPath });
  const createGame = useCreateGame();
  const [name, setName] = useState('');
  const [players, setPlayers] = useState(['', '', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const playerColors = ['red', 'blue', 'green', 'mauve'] as const;
    const gamePlayers = players.map((playerName, i) => ({
      id: nanoid(),
      name: playerName.trim(),
      color: playerColors[i] as 'red' | 'blue' | 'green' | 'mauve',
    }));

    setIsSubmitting(true);
    try {
      const game = await createGame.mutateAsync({
        name: name.trim(),
        players: gamePlayers,
      });
      navigate({ to: '/games/$gameId', params: { gameId: game.id } });
    } catch (error) {
      console.error('Failed to create game:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-text">New Game</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-subtext1 mb-1">
            Game Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
            placeholder="Friday Game Night"
            required
          />
        </div>

        {players.map((playerName, i) => (
          <div key={i}>
            <label className="block text-sm font-medium text-subtext1 mb-1">
              Player {i + 1}
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => {
                const newPlayers = [...players];
                newPlayers[i] = e.target.value;
                setPlayers(newPlayers);
              }}
              className="input"
              placeholder={`Player ${i + 1} name`}
              required
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full disabled:opacity-50"
        >
          {isSubmitting ? 'Creating...' : 'Create Game'}
        </button>
      </form>
    </div>
  );
}
