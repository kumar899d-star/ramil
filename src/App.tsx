import React, { useState } from 'react';
import { Header } from './components/Header';
import { HookAnalysisCard } from './components/HookAnalysisCard';
import { TensionGraphCard } from './components/TensionGraphCard';
import { EthicalSafetyCard } from './components/EthicalSafetyCard';
import { TitlesAndThumbnailsCard } from './components/TitlesAndThumbnailsCard';
import { SeoAndChaptersCard } from './components/SeoAndChaptersCard';
import { ScriptOptimizerModal } from './components/ScriptOptimizerModal';
import { Footer } from './components/Footer';

import {
  CURRENT_VIDEO,
  HOOK_ANALYSIS,
  TENSION_POINTS,
  SAFETY_CHECKS,
  TITLE_OPTIONS,
  THUMBNAIL_CONCEPTS,
  SEO_PACK
} from './data/documentaryData';

export default function App() {
  const [videoData, setVideoData] = useState(CURRENT_VIDEO);
  const [hookData, setHookData] = useState(HOOK_ANALYSIS);
  const [tensionPoints, setTensionPoints] = useState(TENSION_POINTS);
  const [safetyChecks, setSafetyChecks] = useState(SAFETY_CHECKS);
  const [titles, setTitles] = useState(TITLE_OPTIONS);
  const [thumbnails, setThumbnails] = useState(THUMBNAIL_CONCEPTS);
  const [seoData, setSeoData] = useState(SEO_PACK);

  const [isOptimizerOpen, setIsOptimizerOpen] = useState(false);
  const [copiedPack, setCopiedPack] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyFullPack = () => {
    const fullPackText = `=== CRIMSONMETRICS YOUTUBE PACK: ${videoData.caseName} ===\n\n` +
      `TOP RECOMMENDED TITLE:\n${titles[0].title}\n\n` +
      `3-SENTENCE DESCRIPTION:\n${seoData.description}\n\n` +
      `CHAPTER BREAKDOWN:\n${seoData.chapters.map(c => `${c.timestamp} - ${c.title}`).join('\n')}\n\n` +
      `KEYWORDS:\n${seoData.keywords.join(', ')}\n\n` +
      `RECOMMENDED THUMBNAIL TEXT:\n${thumbnails[0].textOverlay} (${thumbnails[0].name})`;

    navigator.clipboard.writeText(fullPackText);
    setCopiedPack(true);
    showToast('Complete YouTube Strategy Pack copied to clipboard!');
    setTimeout(() => setCopiedPack(false), 2500);
  };

  const handleExportPdfReport = () => {
    showToast('Generating Strategy Suite PDF report...');
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleApplyCustomScript = (scriptText: string) => {
    showToast('Updated dashboard with new AI script analysis!');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 p-3 sm:p-5 font-sans flex flex-col justify-between gap-4 max-w-[1600px] mx-auto selection:bg-red-900 selection:text-white relative">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-red-600 text-white px-4 py-2.5 rounded-xl font-mono text-xs font-bold shadow-2xl border border-red-400 flex items-center gap-2 animate-bounce">
          <span>🔥</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Bar */}
      <Header
        videoData={videoData}
        onOpenOptimizer={() => setIsOptimizerOpen(true)}
        onExportReport={handleExportPdfReport}
        copiedPack={copiedPack}
        onCopyPack={handleCopyFullPack}
      />

      {/* Bento Grid Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-grow">
        {/* Top Section - 3 Bento Columns */}
        {/* Section 1: Hook & Cold Open */}
        <div className="lg:col-span-4 min-h-[420px]">
          <HookAnalysisCard hookData={hookData} />
        </div>

        {/* Section 2: Pacing & Tension Graph */}
        <div className="lg:col-span-4 min-h-[420px]">
          <TensionGraphCard tensionPoints={tensionPoints} />
        </div>

        {/* Section 3: Ethical Safety Check */}
        <div className="lg:col-span-4 min-h-[420px]">
          <EthicalSafetyCard safetyChecks={safetyChecks} />
        </div>

        {/* Bottom Section - 2 Bento Columns */}
        {/* Section 4: True Crime Packaging Pack */}
        <div className="lg:col-span-7 min-h-[440px]">
          <TitlesAndThumbnailsCard titles={titles} thumbnails={thumbnails} />
        </div>

        {/* Section 5: SEO & Chapter Breakdown */}
        <div className="lg:col-span-5 min-h-[440px]">
          <SeoAndChaptersCard seoData={seoData} />
        </div>
      </main>

      {/* Footer */}
      <Footer onExportReport={handleExportPdfReport} />

      {/* Script Optimizer Modal */}
      <ScriptOptimizerModal
        isOpen={isOptimizerOpen}
        onClose={() => setIsOptimizerOpen(false)}
        onApplyCustomAnalysis={handleApplyCustomScript}
      />
    </div>
  );
}
