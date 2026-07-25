import React, { useState } from 'react';
import { Activity, Clock, Sliders, AlertCircle, Volume2, Film } from 'lucide-react';
import { TensionPoint } from '../types';

interface TensionGraphCardProps {
  tensionPoints: TensionPoint[];
}

export const TensionGraphCard: React.FC<TensionGraphCardProps> = ({ tensionPoints }) => {
  const [selectedPointIndex, setSelectedPointIndex] = useState<number>(1); // Default to Dr. Herrera profile lull
  const [filterType, setFilterType] = useState<'all' | 'lull' | 'peak'>('all');

  const selectedPoint = tensionPoints[selectedPointIndex];

  // SVG Coordinates calculation for tension points
  // 00:00 -> x: 20, 00:09 -> x: 100, 00:22 -> x: 210, 00:30 -> x: 300, 00:40 -> x: 380
  const pointsCoords = [
    { x: 20, y: 100 - 85 },
    { x: 100, y: 100 - 62 },
    { x: 210, y: 100 - 94 },
    { x: 300, y: 100 - 89 },
    { x: 380, y: 100 - 78 }
  ];

  const svgPath = `M ${pointsCoords[0].x},${pointsCoords[0].y} ` +
    `C 60,${pointsCoords[0].y + 10} 80,${pointsCoords[1].y} ${pointsCoords[1].x},${pointsCoords[1].y} ` +
    `S 160,${pointsCoords[2].y - 10} ${pointsCoords[2].x},${pointsCoords[2].y} ` +
    `S 260,${pointsCoords[3].y} ${pointsCoords[3].x},${pointsCoords[3].y} ` +
    `S 340,${pointsCoords[4].y} ${pointsCoords[4].x},${pointsCoords[4].y}`;

  const svgFillPath = `${svgPath} L 380,100 L 20,100 Z`;

  const filteredPoints = tensionPoints.filter(p => {
    if (filterType === 'lull') return p.type === 'lull';
    if (filterType === 'peak') return p.type === 'peak';
    return true;
  });

  return (
    <section className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-5 flex flex-col justify-between gap-4 h-full relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-red-500" />
              02 / Pacing & Tension Graph
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-400 border border-zinc-700">
              5 BEATS
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">Interactive Retention Curve & Narrative Lull Analyzer</p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 bg-[#0E0E10] p-1 rounded-xl border border-[#2A2A2E] self-start sm:self-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-2.5 py-1 text-[10px] font-mono rounded-lg transition ${
              filterType === 'all' ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            ALL
          </button>
          <button
            onClick={() => setFilterType('lull')}
            className={`px-2.5 py-1 text-[10px] font-mono rounded-lg transition ${
              filterType === 'lull' ? 'bg-amber-950 text-amber-300 font-bold border border-amber-800' : 'text-zinc-500 hover:text-amber-400'
            }`}
          >
            LULLS ONLY
          </button>
          <button
            onClick={() => setFilterType('peak')}
            className={`px-2.5 py-1 text-[10px] font-mono rounded-lg transition ${
              filterType === 'peak' ? 'bg-red-950 text-red-300 font-bold border border-red-800' : 'text-zinc-500 hover:text-red-400'
            }`}
          >
            PEAKS ONLY
          </button>
        </div>
      </div>

      {/* SVG Tension Curve Chart Container */}
      <div className="space-y-2">
        <div className="h-32 w-full relative bg-[#0E0E10] rounded-xl border border-[#2A2A2E] p-3 flex flex-col justify-between overflow-hidden">
          {/* Background grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-2 opacity-10">
            <div className="border-b border-zinc-500 w-full" />
            <div className="border-b border-zinc-500 w-full" />
            <div className="border-b border-zinc-500 w-full" />
          </div>

          <svg className="w-full h-full relative z-10" viewBox="0 0 400 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="crimsonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Tension filled area */}
            <path d={svgFillPath} fill="url(#crimsonGrad)" />

            {/* Tension main curve stroke */}
            <path d={svgPath} fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />

            {/* Clickable timestamp nodes */}
            {pointsCoords.map((pt, idx) => {
              const tp = tensionPoints[idx];
              const isSelected = selectedPointIndex === idx;
              const isLull = tp.type === 'lull';

              return (
                <g key={tp.timestamp} className="cursor-pointer" onClick={() => setSelectedPointIndex(idx)}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? "8" : "5"}
                    fill={isLull ? "#FBBF24" : "#DC2626"}
                    stroke="#ffffff"
                    strokeWidth={isSelected ? "2.5" : "1"}
                    className="transition-all duration-200 hover:scale-125"
                  />
                  {isSelected && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="13"
                      fill="none"
                      stroke={isLull ? "#FBBF24" : "#DC2626"}
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                      className="animate-spin"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Timestamp labels on chart bottom */}
          <div className="flex justify-between text-[10px] font-mono text-zinc-500 relative z-10 px-1 pt-1 border-t border-zinc-800/80">
            {tensionPoints.map((tp, idx) => (
              <button
                key={tp.timestamp}
                onClick={() => setSelectedPointIndex(idx)}
                className={`transition ${
                  selectedPointIndex === idx
                    ? 'text-red-400 font-bold underline'
                    : 'hover:text-zinc-300'
                }`}
              >
                {tp.timestamp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Beat Details Panel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between bg-[#0E0E10] px-3 py-2 rounded-xl border border-[#2A2A2E]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-800/60">
              {selectedPoint.timestamp}
            </span>
            <span className="text-xs font-bold text-white">{selectedPoint.label}</span>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <span className="text-[10px] text-zinc-500 uppercase">Tension</span>
            <span className={`text-sm font-bold ${selectedPoint.type === 'lull' ? 'text-amber-400' : 'text-red-400'}`}>
              {selectedPoint.tensionLevel}%
            </span>
          </div>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed bg-[#121215] p-3 rounded-xl border border-zinc-800/80">
          {selectedPoint.description}
        </p>

        {/* Actionable Edits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
            <p className="text-[10px] font-mono text-amber-400 uppercase font-bold flex items-center gap-1">
              <Film className="w-3.5 h-3.5" /> Visual / Narrative Edit
            </p>
            <p className="text-xs text-zinc-200 leading-snug">{selectedPoint.editSuggestion}</p>
          </div>

          <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
            <p className="text-[10px] font-mono text-blue-400 uppercase font-bold flex items-center gap-1">
              <Volume2 className="w-3.5 h-3.5" /> Audio / Mixing Fix
            </p>
            <p className="text-xs text-zinc-200 leading-snug">{selectedPoint.audioAdjustment}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
