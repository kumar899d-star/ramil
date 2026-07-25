import React from 'react';
import { ShieldCheck, ShieldAlert, CheckCircle2, AlertTriangle, Eye, Scale } from 'lucide-react';
import { SafetyCheckItem } from '../types';

interface EthicalSafetyCardProps {
  safetyChecks: SafetyCheckItem[];
}

export const EthicalSafetyCard: React.FC<EthicalSafetyCardProps> = ({ safetyChecks }) => {
  return (
    <section className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-5 flex flex-col justify-between gap-4 h-full relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-emerald-400" />
              03 / Ethical & Safety Compliance
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800">
              SAFE FOR MONETIZATION
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">Victim Respect Tone & YouTube Algorithm Safety Rating</p>
        </div>

        <div className="text-right">
          <p className="text-[10px] font-mono text-zinc-500 uppercase">Demonetization Risk</p>
          <p className="text-xl font-mono font-bold text-emerald-400">LOW (12%)</p>
        </div>
      </div>

      {/* Safety Gauge Progress Bar */}
      <div className="space-y-1.5 bg-[#0E0E10] p-3 rounded-xl border border-[#2A2A2E]">
        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
          <span>COMPLIANCE STATUS: AD-FRIENDLY</span>
          <span className="text-emerald-400 font-bold">88/100 SAFETY MARGIN</span>
        </div>
        <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden relative">
          <div className="w-[88%] h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
        </div>
      </div>

      {/* Safety Checks List */}
      <div className="space-y-2 flex-grow overflow-y-auto pr-1 max-h-[220px]">
        {safetyChecks.map((item, idx) => {
          const isPassed = item.status === 'passed';
          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition ${
                isPassed
                  ? 'bg-zinc-900/50 border-zinc-800/80 hover:border-zinc-700'
                  : 'bg-amber-950/20 border-amber-900/50'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                  {isPassed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                  {item.category}
                </span>

                <span
                  className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${
                    item.riskLevel === 'Low'
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                      : 'bg-amber-950 text-amber-300 border-amber-800'
                  }`}
                >
                  {item.riskLevel} Risk
                </span>
              </div>

              <p className="text-xs text-zinc-300 leading-tight mb-1">{item.details}</p>
              <p className="text-[11px] font-mono text-zinc-400 italic">
                <span className="text-zinc-500 uppercase not-italic">Rec:</span> {item.recommendation}
              </p>
            </div>
          );
        })}
      </div>

      {/* Victim Respect & Tone Summary Banner */}
      <div className="p-3 bg-gradient-to-r from-zinc-900 via-zinc-900 to-emerald-950/30 rounded-xl border border-zinc-800 text-xs text-zinc-300 leading-relaxed italic">
        "The documentary strikes an appropriate balance—framing Marisol's story around her sister's brave pursuit of justice rather than exploiting her tragic death for shock value."
      </div>
    </section>
  );
};
