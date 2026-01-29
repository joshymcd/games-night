import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import type { Player, PlayerScore } from '../types';
import { formatDifferential } from '../lib/scoring';
import { PLAYER_COLORS } from '../lib/colors';

const columnHelper = createColumnHelper<PlayerScore>();

interface ScoreboardTableProps {
  players: Player[];
  scores: PlayerScore[];
}

export function ScoreboardTable({ players, scores }: ScoreboardTableProps) {
  const getPlayerColor = (playerId: string) => {
    const player = players.find((p) => p.id === playerId);
    return player ? PLAYER_COLORS[player.color] : undefined;
  };

  const columns = [
    columnHelper.display({
      id: 'rank',
      header: '#',
      cell: (info) => (
        <span className="font-bold text-subtext1">{info.row.index + 1}</span>
      ),
    }),
    columnHelper.accessor('playerName', {
      header: 'Player',
      cell: (info) => (
        <span
          className="font-medium px-2 py-0.5 rounded text-white"
          style={{ backgroundColor: getPlayerColor(info.row.original.playerId) }}
        >
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor('totalDifferential', {
      header: 'Differential',
      cell: (info) => (
        <span
          className={`font-bold ${
            info.getValue() > 0
              ? 'text-green'
              : info.getValue() < 0
                ? 'text-red'
                : 'text-text'
          }`}
        >
          {formatDifferential(info.getValue())}
        </span>
      ),
    }),
    columnHelper.accessor('wins', {
      header: 'W',
      cell: (info) => <span className="text-green">{info.getValue()}</span>,
    }),
    columnHelper.accessor('losses', {
      header: 'L',
      cell: (info) => <span className="text-red">{info.getValue()}</span>,
    }),
    columnHelper.accessor('draws', {
      header: 'D',
      cell: (info) => <span className="text-subtext0">{info.getValue()}</span>,
    }),
    columnHelper.accessor('matchesPlayed', {
      header: 'Played',
    }),
  ];

  const table = useReactTable({
    data: scores,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b border-surface1">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left text-sm font-semibold text-subtext1"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row, i) => (
            <tr
              key={row.id}
              className={`border-b border-surface0 ${
                i === 0 ? 'bg-yellow/10' : ''
              }`}
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
