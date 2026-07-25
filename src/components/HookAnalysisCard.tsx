import React, { useState } from 'react';
import { Play, Pause, AlertTriangle, Sparkles, CheckCircle2, Zap, Volume2, FastForward } from 'lucide-react';
import { HookCritique } from '../types';

interface HookAnalysisCardProps {
  hookData: HookCritique;
}

const KEYFRAMES = [
  {
    time: '00:02',
    label: 'Cold Open / Clinic Awakening',
    imageText: 'Patient wakes in Manila clinic with fresh incision',
    color: 'bg-red-900/30 text-red-300 border-red-800'
  },
  {
    time: '00:10',
    label: 'Dr. Herrera Profile',
    imageText: 'Board-certified transplant surgeon credentials',
    color: 'bg-blue-900/30 text-blue-300 border-blue-800'
  },
  {
    time: '00:26',
    label: 'Marisol Tragedy',
    imageText: 'Donor dies from untreated complication',
    color: 'bg-amber-900/30 text-amber-300 border-amber-800'
  },
  {
    time: '00:35',
    label: 'SWAT Raid & Arrest',
    imageText: '$11M shell accounts seized & trial conviction',
    color: 'bg-emerald-900/30 text-emerald-300 border-emerald-800'
  }
];

export const HookAnalysisCard: React.FC<HookAnalysisCardProps> = ({ hookData }) => {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedAudioMode, setSelectedAudioMode] = useState<'current' | 'proposed'>('proposed');

  const toggleAudioSimulation = (mode: 'current' | 'proposed') => {
    setSelectedAudioMode(mode);
    setIsPlayingAudio(true);
    setTimeout(() => setIsPlayingAudio(false), 3000);
  };

  const currentFrame = KEYFRAMES[activeFrameIndex];

  return (
    <section className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-5 flex flex-col justify-between gap-4 h-full relative overflow-hidden group">
      {/* Background subtle glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-start gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-red-500 font-mono">01 / The Hook & Cold Open</h2>
            <span className="px-2 py-0.5 rounded text-[10px] bg-red-900/40 text-red-400 border border-red-800/80 font-mono">
              STAKES: VERY HIGH
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">First 60s Retention & Psychological Impact Analysis</p>
        </div>

        <div className="text-right shrink-0">
          <p className="text-[10px] font-mono text-zinc-500 uppercase">Hook Score</p>
          <p className="text-xl font-mono font-bold text-amber-400">{hookData.score}<span className="text-xs text-zinc-500">/100</span></p>
        </div>
      </div>

      {/* Video Keyframe & Visual Preview Sandbox */}
      <div className="space-y-3">
        <div className="aspect-video bg-[#0E0E10] rounded-xl border border-[#2A2A2E] relative overflow-hidden flex flex-col justify-between p-3">
          {/* Simulated scanlines */}
          <div className="absolute inset-0 bg-[radial-gradient(#2A2A2E_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

          {/* Top HUD overlay */}
          <div className="flex justify-between items-center relative z-10">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/70 border border-zinc-700 text-zinc-300">
              FRAME {activeFrameIndex + 1}/4 • {currentFrame.time}
            </span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${currentFrame.color}`}>
              {currentFrame.label}
            </span>
          </div>

          {/* Center visual representation */}
          <div className="my-auto text-center relative z-10 px-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-red-950/60 border border-red-600/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(220,38,38,0.3)]">
              <Zap className="w-6 h-6 text-red-500 animate-pulse" />
            </div>
            <p className="text-xs font-mono text-zinc-200 bg-black/60 px-3 py-1.5 rounded-lg border border-zinc-800/80 inline-block max-w-full truncate">
              {currentFrame.imageText}
            </p>
          </div>

          {/* Scrubber controls */}
          <div className="relative z-10 space-y-1">
            <div className="flex justify-between text-[10px] font-mono text-zinc-500">
              <span>00:00</span>
              <span className="text-red-400 font-bold">{currentFrame.time}</span>
              <span>00:49</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {KEYFRAMES.map((kf, idx) => (
                <button
                  key={kf.time}
                  onClick={() => setActiveFrameIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeFrameIndex ? 'bg-red-500 shadow-[0_0_8px_rgba(220,38,38,0.8)]' : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Critique Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-900/40 space-y-1.5">
          <p className="text-[10px] font-mono text-emerald-400 uppercase font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> What Works Well
          </p>
          <ul className="space-y-1 text-zinc-300 text-[11px] list-disc list-inside">
            {hookData.strengths.map((s, idx) => (
              <li key={idx} className="leading-tight">{s}</li>
            ))}
          </ul>
        </div>

        <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-900/40 space-y-1.5">
          <p className="text-[10px] font-mono text-amber-400 uppercase font-bold flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" /> Retention Risks
          </p>
          <ul className="space-y-1 text-zinc-300 text-[11px] list-disc list-inside">
            {hookData.weaknesses.map((w, idx) => (
              <li key={idx} className="leading-tight">{w}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Specific Growth Hack Box */}
      <div className="p-3.5 rounded-xl bg-gradient-to-r from-red-950/40 to-zinc-900 border border-red-900/50 space-y-2 relative overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-mono font-bold uppercase text-red-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Growth Hack Recommendation
          </span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
            {hookData.growthHack.expectedGain}
          </span>
        </div>

        <p className="text-xs text-zinc-200 font-semibold">{hookData.growthHack.title}</p>
        <p className="text-xs text-zinc-400 leading-relaxed">{hookData.growthHack.description}</p>

        {/* Audio simulator toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => toggleAudioSimulation('current')}
            className={`p-2 rounded-lg border text-left transition flex items-center justify-between ${
              selectedAudioMode === 'current'
                ? 'bg-zinc-800 border-zinc-600 text-zinc-200'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div>
              <p className="text-[10px] font-mono uppercase text-zinc-500">Current Cold Open</p>
              <p className="text-[11px] truncate max-w-[140px] italic">"October 4th, Manila..."</p>
            </div>
            {isPlayingAudio && selectedAudioMode === 'current' ? (
              <Pause className="w-4 h-4 text-red-400 animate-pulse" />
            ) : (
              <Volume2 className="w-4 h-4 text-zinc-500" />
            )}
          </button>

          <button
            onClick={() => toggleAudioSimulation('proposed')}
            className={`p-2 rounded-lg border text-left transition flex items-center justify-between ${
              selectedAudioMode === 'proposed'
                ? 'bg-red-950/80 border-red-700 text-white shadow-[0_0_12px_rgba(220,38,38,0.3)]'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div>
              <p className="text-[10px] font-mono uppercase text-red-400 font-bold flex items-center gap-1">
                <FastForward className="w-3 h-3" /> Proposed Audio Hook
              </p>
              <p className="text-[11px] truncate max-w-[140px] italic font-medium">"My kidney was gone..."</p>
            </div>
            {isPlayingAudio && selectedAudioMode === 'proposed' ? (
              <Pause className="w-4 h-4 text-red-400 animate-pulse" />
            ) : (
              <Play className="w-4 h-4 text-red-400" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
