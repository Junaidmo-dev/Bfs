// components/Controls.js
import { RotateCcw, MousePointer, Home, Flag } from 'lucide-react';

export default function Controls({ mode, setMode, resetGrid }) {
  return (
    <div className="flex items-center justify-between mb-6">
  <h2 className="text-2xl font-bold text-gray-900">Controls</h2>

  <button
    onClick={resetGrid}
    className="
      flex items-center gap-2 px-4 py-2
      bg-slate-700 text-white
      rounded-lg shadow-md
      hover:bg-slate-800
      active:scale-[0.98]
      transition
    "
  >
    <RotateCcw className="w-4 h-4" />
    Reset
  </button>
</div>
  )
}