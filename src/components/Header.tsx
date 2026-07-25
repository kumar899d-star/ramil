import React from 'react';
import { ShieldCheck, Flame, TrendingUp, Sparkles, FileText, CheckCircle2 } from 'lucide-react';
import { VideoData } from '../types';

interface HeaderProps {
  videoData: VideoData;
  onOpenOptimizer: () => void;
  onExportReport: () => void;
  copiedPack: boolean;
  onCopyPack: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  videoData,
  onOpenOptimizer,
  onExportReport,
  copiedPack,
  onCopyPack
}) => {
  return (
    <header className="flex flex-col lg:flex-row items-start lg:items-center justify-between bg-[#151518] border border-[#2A2A2E] rounded-2xl p-4 sm:p-5 shadow-2xl shrink-0 gap-4">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)] shrink-0">
          <Flame className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight uppercase italic text-red-500">
              CrimsonMetrics <span className="text-zinc-500 font-normal">/ Strategy Suite</span>
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-950/60 text-red-400 border border-red-800/80">
              TRUE CRIME AI v2.4
            </span>
          </div>
          <p className="text-xs text-zinc-400 uppercase tracking-widest mt-0.5 flex items-center gap-2 flex-wrap">
            <span>Target Video: "{videoData.caseName}"</span>
            <span className="hidden sm:inline text-zinc-600">•</span>
            <span className="text-zinc-300 font-mono">Duration: {videoData.duration}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 border-[#2A2A2E] pt-3 lg:pt-0">
        <div className="text-left lg:text-right">
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Projected CTR</p>
          <div className="flex items-center lg:justify-end gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <p className="text-lg sm:text-xl font-mono font-bold text-emerald-400">{videoData.projectedCtr}</p>
          </div>
        </div>

        <div className="text-left lg:text-right">
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">AVD Forecast</p>
          <p className="text-lg sm:text-xl font-mono font-bold text-blue-400">{videoData.avdForecast}</p>
        </div>

        <div className="text-left lg:text-right">
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Policy Score</p>
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <p className="text-lg sm:text-xl font-mono font-bold text-zinc-100">{videoData.channelScore}/100</p>
          </div>
        </div>

        <div className="flex items-center gap-2 pl-2 border-l border-[#2A2A2E]">
          <button
            onClick={onCopyPack}
            className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl text-xs font-mono font-medium transition flex items-center gap-1.5 border border-zinc-700"
            title="Copy YouTube metadata pack"
          >
            {copiedPack ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <FileText className="w-3.5 h-3.5 text-red-400" />}
            <span className="hidden sm:inline">{copiedPack ? 'Copied!' : 'Copy Pack'}</span>
          </button>

          <button
            onClick={onOpenOptimizer}
            className="px-3 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-red-950/50 transition flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Script Analyzer</span>
          </button>
        </div>
      </div>
    </header>
  );
};
