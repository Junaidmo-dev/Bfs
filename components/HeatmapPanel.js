// components/HeatmapPanel.js
export default function HeatmapPanel({ grid, heatmap, isTraining }) {
  const getHeatmapColor = (confidence) => {
    const intensity = Math.floor(confidence * 255);
    return `rgba(255, ${255 - intensity}, 0, ${confidence * 0.7})`;
  };

  return (
    <div className="w-full">

  {/* Header */}
  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900">
    <div className="w-4 h-4 bg-orange-500 rounded-md shadow-sm"></div>
    Model Prediction Heatmap
  </h3>

  {/* Heatmap Container */}
  <div className="border border-gray-200 rounded-xl p-3 bg-white shadow-sm relative">

    <div className="grid grid-cols-10 gap-[2px]">
      {grid.map((row, r) =>
        row.map((cell, c) => {
          const pred = heatmap.find(p => p.row === r && p.col === c);
          const confidence = pred?.confidence || 0;

          return (
            <div
              key={`${r}-${c}`}
              className="
                aspect-square 
                rounded-sm 
                border border-gray-200 
                overflow-hidden 
                transition
              "
              style={{
                background:
                  cell.type === "obstacle"
                    ? "#1f2937" // slate-800
                    : `linear-gradient(
                        to bottom right,
                        ${getHeatmapColor(confidence)}, 
                        white
                      )`,
              }}
            >
              {/* Start Cell */}
              {cell.type === "start" && (
                <div className="w-full h-full flex items-center justify-center text-emerald-600 font-bold text-xs">
                  S
                </div>
              )}

              {/* Goal Cell */}
              {cell.type === "goal" && (
                <div className="w-full h-full flex items-center justify-center text-rose-600 font-bold text-xs">
                  G
                </div>
              )}
            </div>
          );
        })
      )}
    </div>

    {/* Status badge */}
    <div className="
      absolute top-3 right-3 
      bg-gray-900 text-white 
      px-3 py-1 
      rounded-md 
      text-[10px] 
      font-semibold 
      shadow
    ">
      {isTraining ? "Learning..." : "Ready"}
    </div>
  </div>

  {/* Legend */}
  <div className="mt-5 flex items-center gap-6 text-sm text-gray-700">

    <div className="flex items-center gap-2">
      <div className="w-5 h-3 bg-orange-200 rounded"></div>
      <span>Low</span>
    </div>

    <div className="flex items-center gap-2">
      <div className="w-5 h-3 bg-orange-500 rounded"></div>
      <span>High</span>
    </div>
  </div>
</div>

  );
}