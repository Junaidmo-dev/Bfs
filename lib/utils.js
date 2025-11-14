// lib/utils.js
export const GRID_SIZE = 10;

export const createEmptyGrid = () => {
  return Array(GRID_SIZE)
    .fill()
    .map((_, row) =>
      Array(GRID_SIZE)
        .fill()
        .map((_, col) => ({ type: 'empty', row, col }))
    );
};

export const findStartAndGoal = (grid) => {
  let start = { row: 0, col: 0 };
  let goal = { row: GRID_SIZE - 1, col: GRID_SIZE - 1 };

  grid.forEach((row, r) =>
    row.forEach((cell, c) => {
      if (cell.type === 'start') start = { row: r, col: c };
      if (cell.type === 'goal') goal = { row: r, col: c };
    })
  );

  return { start, goal };
};