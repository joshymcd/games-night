import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { db } from './index';
import type { Game, Round } from '../types';
import { nanoid } from 'nanoid';

export const gameKeys = {
  all: ['games'] as const,
  detail: (id: string) => ['games', id] as const,
  active: ['games', 'active'] as const,
};

export function useGames() {
  return useQuery({
    queryKey: gameKeys.all,
    queryFn: () => db.games.orderBy('createdAt').reverse().toArray(),
  });
}

export function useGame(id: string) {
  return useQuery({
    queryKey: gameKeys.detail(id),
    queryFn: async () => {
      const game = await db.games.get(id);
      return game || null;
    },
    enabled: !!id,
  });
}

export function useActiveGame() {
  return useQuery({
    queryKey: gameKeys.active,
    queryFn: async () => {
      const game = await db.games.where('isActive').equals(1).first();
      return game || null;
    },
  });
}

export function useCreateGame() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; players: Game['players'] }) => {
      await db.games.where('isActive').equals(1).modify({ isActive: false });

      const game: Game = {
        id: nanoid(),
        name: data.name,
        players: data.players,
        createdAt: new Date(),
        updatedAt: new Date(),
        isActive: true,
      };

      await db.games.add(game);
      return game;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: gameKeys.all });
      queryClient.invalidateQueries({ queryKey: gameKeys.active });
    },
  });
}

export function useSetActiveGame() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (gameId: string) => {
      await db.transaction('rw', db.games, async () => {
        await db.games.where('isActive').equals(1).modify({ isActive: false });
        await db.games.update(gameId, { isActive: true });
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: gameKeys.all });
      queryClient.invalidateQueries({ queryKey: gameKeys.active });
    },
  });
}

export function useDeleteGame() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (gameId: string) => {
      await db.transaction('rw', [db.games, db.rounds], async () => {
        await db.rounds.where('gameId').equals(gameId).delete();
        await db.games.delete(gameId);
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: gameKeys.all });
      queryClient.invalidateQueries({ queryKey: gameKeys.active });
    },
  });
}

export const roundKeys = {
  all: (gameId: string) => ['rounds', gameId] as const,
  detail: (id: string) => ['rounds', 'detail', id] as const,
};

export function useRounds(gameId: string) {
  return useQuery({
    queryKey: roundKeys.all(gameId),
    queryFn: () =>
      db.rounds.where('gameId').equals(gameId).sortBy('roundNumber'),
    enabled: !!gameId,
  });
}

export function useCreateRound() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      data: Omit<Round, 'id' | 'createdAt' | 'completedAt'>
    ) => {
      const round: Round = {
        ...data,
        id: nanoid(),
        createdAt: new Date(),
        completedAt: null,
      };
      await db.rounds.add(round);
      return round;
    },
    onSuccess: (round) => {
      queryClient.invalidateQueries({ queryKey: roundKeys.all(round.gameId) });
    },
  });
}

export function useUpdateRoundScores() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      roundId: string;
      gameId: string;
      team1Score: number;
      team2Score: number;
    }) => {
      await db.rounds.update(data.roundId, {
        team1Score: data.team1Score,
        team2Score: data.team2Score,
        completedAt: new Date(),
      });
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: roundKeys.all(variables.gameId),
      });
    },
  });
}

export function useDeleteRound() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { roundId: string; gameId: string }) => {
      await db.rounds.delete(data.roundId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: roundKeys.all(variables.gameId),
      });
    },
  });
}
