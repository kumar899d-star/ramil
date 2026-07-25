import React from 'react';
import { Download, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';

interface FooterProps {
  onExportReport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onExportReport }) => {
  return (
    <footer className="flex flex-col sm:flex-row justify-between items-center text-[11px] text-zinc-500 font-mono uppercase tracking-widest border-t border-[#2A2A2E] pt-4 shrink-0 gap-3">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        <span>Engine Build: Crimson-v2.0.4</span>
        <span className="text-zinc-700">•</span>
        <span className="text-zinc-400">AI True Crime Growth Suite</span>
      </div>

      <div className="flex items-center gap-4 flex-wrap justify-center">
        <span className="flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" /> Compliance: Passed
        </span>
        <span className="text-zinc-700">•</span>
        <span className="flex items-center gap-1 text-red-400">
          <Flame className="w-3.5 h-3.5" /> Algorithm Check: Optimal
        </span>
      </div>

      <div>
        <button
          onClick={onExportReport}
          className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg border border-zinc-700 transition flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5 text-red-400" />
          <span>Export Strategy PDF</span>
        </button>
      </div>
    </footer>
  );
};
