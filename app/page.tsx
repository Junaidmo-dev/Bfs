// app/page.js
'use client';

import { useState, useEffect, useRef } from 'react';

import Controls from '@/components/Controls';
import PathPanel from '@/components/PathPanel';
import HeatmapPanel from '@/components/HeatmapPanel';

import { createEmptyGrid, findStartAndGoal } from '@/lib/utils';
import { findPathBFS } from '@/lib/bfs';
import { SimplePathPredictor } from '@/lib/model';

interface Cell {
  type: string;
  row: number;
  col: number;
  distance?: number;
  parent?: Cell;
}

interface Prediction {
  row: number;
  col: number;
  confidence: number;
}

interface Position {
  row: number;
  col: number;
}

export default function MazeRunner() {
  const [grid, setGrid] = useState<Cell[][]>(createEmptyGrid());
  const [mode, setMode] = useState('obstacle');
  const [path, setPath] = useState<Position[]>([]);
  const [heatmap, setHeatmap] = useState<Prediction[]>([]);
  const [isTraining, setIsTraining] = useState(false);
  const modelRef = useRef<SimplePathPredictor | null>(null);

  // Initialise model + default maze
  useEffect(() => {
    modelRef.current = new SimplePathPredictor();
    resetGrid();
  }, []);

  const computePath = () => {
    const { start, goal } = findStartAndGoal(grid);
    const newPath = findPathBFS(grid, start, goal);
    setPath(newPath);

    if (newPath.length > 0 && modelRef.current) {
      setIsTraining(true);
      setTimeout(() => {
        trainModel(newPath, start, goal);
        predictHeatmap(start, goal);
        setIsTraining(false);
      }, 100);
    }
  };

  const trainModel = (path: Position[], start: Position, goal: Position) => {
    const inputs: number[][] = [];
    const targets: number[] = [];
    const pathSet = new Set(path.map((p: Position) => `${p.row}-${p.col}`));

    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[0].length; c++) {
        if (grid[r][c].type === 'obstacle') continue;
        const input = [
          r / 10, c / 10,
          start.row / 10, start.col / 10,
          goal.row / 10, goal.col / 10
        ];
        const target = pathSet.has(`${r}-${c}`) ? 0.9 : 0.1;
        inputs.push(input);
        targets.push(target);
      }
    }
    if (modelRef.current) {
      modelRef.current.train(inputs, targets);
    }
  };

  const predictHeatmap = (start: Position, goal: Position) => {
    if (!modelRef.current) return;
    const predictions = modelRef.current.predictHeatmap(grid, start, goal);
    setHeatmap(predictions);
  };

  const handleCellClick = (row: number, col: number) => {
    const newGrid = grid.map(r => r.map(c => ({ ...c })));
    const cell = newGrid[row][col];

    if (mode === 'obstacle') {
      cell.type = cell.type === 'obstacle' ? 'empty' : 'obstacle';
    } else if (mode === 'start') {
      newGrid.forEach(r => r.forEach(c => {
        if (c.type === 'start') c.type = 'empty';
      }));
      if (cell.type !== 'goal') cell.type = 'start';
    } else if (mode === 'goal') {
      newGrid.forEach(r => r.forEach(c => {
        if (c.type === 'goal') c.type = 'empty';
      }));
      if (cell.type !== 'start') cell.type = 'goal';
    }

    // Ensure at least one start / goal exists
    const hasStart = newGrid.some(r => r.some(c => c.type === 'start'));
    const hasGoal  = newGrid.some(r => r.some(c => c.type === 'goal'));
    if (!hasStart) newGrid[0][0].type = 'start';
    if (!hasGoal)  newGrid[9][9].type = 'goal';

    setGrid(newGrid);
    computePath();
  };

  const resetGrid = () => {
    const newGrid = createEmptyGrid();
    newGrid[0][0].type = 'start';
    newGrid[9][9].type = 'goal';
    setGrid(newGrid);
    setPath([]);
    setHeatmap([]);
    modelRef.current = new SimplePathPredictor();
    computePath();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
  <div className="max-w-7xl mx-auto">

    {/* Header */}
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-100">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">MazeRunner</h1>
      <p className="text-gray-600 text-sm">
        Click to place obstacles, start, or goal. Watch pathfinding & AI update instantly!
      </p>
    </div>

    {/* Main Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* Left Panel */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">

        <Controls mode={mode} setMode={setMode} resetGrid={resetGrid} />

        {/* Mode Buttons */}
        <div className="grid grid-cols-3 gap-3 my-6">

          {/* Obstacle */}
          <button
            onClick={() => setMode('obstacle')}
            className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition shadow-sm
              ${mode === 'obstacle'
                ? 'bg-slate-800 text-white shadow-md'
                : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
              }`}
          >
            Obstacle
          </button>

          {/* Start */}
          <button
            onClick={() => setMode('start')}
            className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition shadow-sm
              ${mode === 'start'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
              }`}
          >
            Start
          </button>

          {/* Goal */}
          <button
            onClick={() => setMode('goal')}
            className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition shadow-sm
              ${mode === 'goal'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
              }`}
          >
            Goal
          </button>

        </div>

        {/* Training Notice */}
        {isTraining && (
          <div className="mb-4 p-3 bg-blue-100 border border-blue-300 rounded-lg">
            <p className="text-sm text-blue-800 font-medium">Model is learning...</p>
          </div>
        )}

        {/* Path Panel */}
        <PathPanel
          grid={grid}
          path={path}
          mode={mode}
          onCellClick={handleCellClick}
        />
      </div>

      {/* Right Panel – Heatmap */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <HeatmapPanel grid={grid} heatmap={heatmap} isTraining={isTraining} />
      </div>
    </div>

    {/* Walkthrough */}
    <div className="mt-6 bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <h3 className="text-lg font-semibold mb-3 text-gray-900">Walkthrough</h3>
      <ol className="list-decimal list-inside text-gray-700 space-y-1 text-sm">
        <li>Select mode: Obstacle, Start, or Goal</li>
        <li>Click cells to modify</li>
        <li>Blue path updates instantly (BFS)</li>
        <li>AI model learns from path and shows heatmap</li>
        <li>Orange = high confidence of being on optimal path</li>
      </ol>
    </div>

  </div>
</div>

  );
}