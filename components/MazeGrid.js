// components/MazeGrid.js
import { Home, Flag } from 'lucide-react';

export default function MazeGrid({ grid, mode, onCellClick }) {
  const getCellClass = (cell) => {
    if (cell.type === 'obstacle') return 'bg-gray-800';
    if (cell.type === 'start') return 'bg-green-500';
    if (cell.type === 'goal') return 'bg-red-500';
    return 'bg-white hover:bg-gray-100';
  };

  return (
    <div className="grid grid-cols-10 gap-0 border-2 border-gray-300 rounded-lg p-2 bg-gray-50">
      {grid.map((row, r) =>
        row.map((cell, c) => (
          <div
            key={`${r}-${c}`}
            onClick={() => onCellClick(r, c)}
            className={`aspect-square border border-gray-300 cursor-pointer ${getCellClass(cell)}`}
          >
            {cell.type === 'start' && <Home className="w-full h-full p-1 text-white" />}
            {cell.type === 'goal' && <Flag className="w-full h-full p-1 text-white" />}
          </div>
        ))
      )}
    </div>
  );
}