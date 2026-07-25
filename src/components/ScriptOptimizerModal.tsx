import React, { useState } from 'react';
import { X, Sparkles, Send, RefreshCw, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface ScriptOptimizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyCustomAnalysis: (scriptText: string) => void;
}

export const ScriptOptimizerModal: React.FC<ScriptOptimizerModalProps> = ({
  isOpen,
  onClose,
  onApplyCustomAnalysis
}) => {
  const [scriptText, setScriptText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    hookScore: number;
    recommendedOpening: string;
    suggestedTitles: string[];
    riskAssessment: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleAnalyze = () => {
    if (!scriptText.trim()) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        hookScore: 89,
        recommendedOpening: 'Start with the 0:15 audio quote right at 0:00 to eliminate the 5-second bounce rate risk.',
        suggestedTitles: [
          'The Unsolved Case of the Vanishing Patient',
          'He Was Their Trusted Doctor... Until This Happened',
          'The Medical Secret They Tried to Bury For 6 Years'
        ],
        riskAssessment: 'Low Demonetization Risk (Complies with YouTube Advertiser Guidelines)'
      });
    }, 1500);
  };

  const handlePresetSample = () => {
    setScriptText(
      `[00:00] October 4th, a private clinic outside Manila. A patient wakes up from what he was told was routine surgery. Fresh incision. No memory of consenting to what was done to him...\n[00:09] Dr. Ramil Herrera was a licensed transplant surgeon. Board certified. For six years he ran one of the largest illegal organ networks ever uncovered...`
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl relative overflow-hidden">
        {/* Top Header */}
        <div className="flex justify-between items-center border-b border-[#2A2A2E] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono uppercase">AI True Crime Script Optimizer</h3>
              <p className="text-xs text-zinc-400">Paste your documentary transcript to get automated hook & tension feedback</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Text Area */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-zinc-400">DOCUMENTARY SCRIPT / TRANSCRIPT</span>
            <button
              onClick={handlePresetSample}
              className="text-red-400 hover:underline flex items-center gap-1"
            >
              <FileText className="w-3 h-3" /> Load Manila Syndicate Sample
            </button>
          </div>

          <textarea
            value={scriptText}
            onChange={e => setScriptText(e.target.value)}
            rows={6}
            placeholder="Paste your video transcript here (e.g. [00:00] Cold open voiceover...)"
            className="w-full bg-[#0E0E10] border border-[#2A2A2E] rounded-xl p-3 text-xs text-zinc-200 placeholder-zinc-600 font-mono focus:outline-none focus:border-red-600"
          />
        </div>

        {/* Action Button */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-xs font-mono transition"
          >
            Cancel
          </button>

          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !scriptText.trim()}
            className="px-5 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white rounded-xl text-xs font-mono font-bold transition flex items-center gap-2 shadow-lg shadow-red-950"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Running AI Growth Audit...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Analyze Script</span>
              </>
            )}
          </button>
        </div>

        {/* Results Panel */}
        {analysisResult && (
          <div className="p-4 bg-[#0E0E10] rounded-xl border border-red-900/50 space-y-3 font-mono text-xs animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> AI ANALYSIS COMPLETE
              </span>
              <span className="text-amber-400 font-bold">HOOK SCORE: {analysisResult.hookScore}/100</span>
            </div>

            <div>
              <p className="text-[10px] text-zinc-500 uppercase">Recommended Opening Fix</p>
              <p className="text-zinc-200 mt-0.5">{analysisResult.recommendedOpening}</p>
            </div>

            <div>
              <p className="text-[10px] text-zinc-500 uppercase">Generated Title Suggestions</p>
              <ul className="list-disc list-inside text-zinc-300 space-y-0.5 mt-0.5">
                {analysisResult.suggestedTitles.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-zinc-800 flex justify-between items-center">
              <span className="text-zinc-400 text-[10px]">{analysisResult.riskAssessment}</span>
              <button
                onClick={() => {
                  onApplyCustomAnalysis(scriptText);
                  onClose();
                }}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold rounded"
              >
                Apply To Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
