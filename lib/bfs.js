// lib/bfs.js
export const findPathBFS = (grid, start, goal) => {
  const size = grid.length;
  const newGrid = grid.map(row => row.map(cell => ({ ...cell })));

  newGrid.forEach(row => row.forEach(cell => {
    cell.distance = undefined;
    cell.parent = undefined;
  }));

  const queue = [];
  const startCell = newGrid[start.row][start.col];
  startCell.distance = 0;
  queue.push(startCell);

  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  while (queue.length > 0) {
    const current = queue.shift();

    if (current.row === goal.row && current.col === goal.col) break;

    for (const [dr, dc] of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;

      if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
        const neighbor = newGrid[nr][nc];
        if (neighbor.type !== 'obstacle' && neighbor.distance === undefined) {
          neighbor.distance = current.distance + 1;
          neighbor.parent = { row: current.row, col: current.col };
          queue.push(neighbor);
        }
      }
    }
  }

  // Reconstruct path
  const path = [];
  let current = newGrid[goal.row][goal.col];
  if (current.distance !== undefined) {
    while (current.parent !== undefined) {
      path.unshift({ row: current.row, col: current.col });
      current = newGrid[current.parent.row][current.parent.col];
    }
    path.unshift({ row: start.row, col: start.col });
  }

  return path;
};