// components/PathPanel.js
import MazeGrid from './MazeGrid';

export default function PathPanel({ grid, path, mode, onCellClick }) {
  const pathSet = new Set(path.map(p => `${p.row}-${p.col}`));

  const gridWithPath = grid.map(row =>
    row.map(cell => ({
      ...cell,
      isOnPath: pathSet.has(`${cell.row}-${cell.col}`)
    }))
  );

  const getCellColor = (cell) => {
    if (cell.type === 'obstacle') return 'bg-gray-800';
    if (cell.type === 'start') return 'bg-green-500';
    if (cell.type === 'goal') return 'bg-red-500';
    if (cell.isOnPath) return 'bg-blue-500';
    return 'bg-white hover:bg-gray-100';
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
        <div className="w-4 h-4 bg-blue-500 rounded"></div>
        Best Path (BFS)
      </h3>
      <div className="border-2 border-gray-300 rounded-lg p-2 bg-gray-50">
        <div className="grid grid-cols-10 gap-0">
          {gridWithPath.map((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                onClick={() => onCellClick(r, c)}
                className={`aspect-square border border-gray-300 cursor-pointer ${getCellColor(cell)}`}
              >
                {cell.type === 'start' && <div className="w-full h-full flex items-center justify-center text-white text-xs">S</div>}
                {cell.type === 'goal' && <div className="w-full h-full flex items-center justify-center text-white text-xs">G</div>}
              </div>
            ))
          )}
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-2">
        Path length: <span className="font-semibold">{path.length > 0 ? path.length - 1 : 0}</span> steps
      </p>
    </div>
  );
}