import React, { useState } from 'react';
import { Search, Copy, Check, Hash, ListOrdered, FileText } from 'lucide-react';
import { SeoPackage } from '../types';

interface SeoAndChaptersCardProps {
  seoData: SeoPackage;
}

export const SeoAndChaptersCard: React.FC<SeoAndChaptersCardProps> = ({ seoData }) => {
  const [copiedDesc, setCopiedDesc] = useState(false);
  const [copiedKeywords, setCopiedKeywords] = useState(false);
  const [copiedChapters, setCopiedChapters] = useState(false);

  const handleCopyDesc = () => {
    navigator.clipboard.writeText(seoData.description);
    setCopiedDesc(true);
    setTimeout(() => setCopiedDesc(false), 2000);
  };

  const handleCopyKeywords = () => {
    navigator.clipboard.writeText(seoData.keywords.join(', '));
    setCopiedKeywords(true);
    setTimeout(() => setCopiedKeywords(false), 2000);
  };

  const handleCopyChapters = () => {
    const chapterText = seoData.chapters
      .map(ch => `${ch.timestamp} - ${ch.title}`)
      .join('\n');
    navigator.clipboard.writeText(chapterText);
    setCopiedChapters(true);
    setTimeout(() => setCopiedChapters(false), 2000);
  };

  return (
    <section className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-5 flex flex-col justify-between gap-4 h-full relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono flex items-center gap-1.5">
              <Search className="w-4 h-4 text-blue-400" />
              05 / SEO & Chapter Breakdown
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-950 text-blue-400 border border-blue-800">
              ALGORITHM OPTIMIZED
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">High-Intent Video Description, Target Keywords & Chapter Markers</p>
        </div>
      </div>

      <div className="space-y-3 flex-grow flex flex-col justify-between">
        {/* 3-Sentence Description Box */}
        <div className="p-3 bg-[#0E0E10] rounded-xl border border-[#2A2A2E] space-y-1.5 relative">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold uppercase text-zinc-400 flex items-center gap-1">
              <FileText className="w-3 h-3 text-red-400" /> 3-Sentence Optimized Description
            </span>
            <button
              onClick={handleCopyDesc}
              className="p-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-mono flex items-center gap-1 transition"
            >
              {copiedDesc ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedDesc ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans">{seoData.description}</p>
        </div>

        {/* 5 Relevant Keywords */}
        <div className="p-3 bg-[#0E0E10] rounded-xl border border-[#2A2A2E] space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold uppercase text-zinc-400 flex items-center gap-1">
              <Hash className="w-3 h-3 text-emerald-400" /> Top 5 Search Keywords
            </span>
            <button
              onClick={handleCopyKeywords}
              className="p-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-mono flex items-center gap-1 transition"
            >
              {copiedKeywords ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedKeywords ? 'Copied All' : 'Copy All'}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {seoData.keywords.map((kw, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-zinc-900 rounded-lg text-[11px] font-mono text-zinc-200 border border-zinc-800 hover:border-red-800 transition"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* Timestamped Chapters */}
        <div className="p-3 bg-[#0E0E10] rounded-xl border border-[#2A2A2E] space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold uppercase text-zinc-400 flex items-center gap-1">
              <ListOrdered className="w-3 h-3 text-amber-400" /> Chapter Breakdown
            </span>
            <button
              onClick={handleCopyChapters}
              className="p-1 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-mono flex items-center gap-1 transition"
            >
              {copiedChapters ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedChapters ? 'Copied Chapters' : 'Copy Chapters'}</span>
            </button>
          </div>

          <ul className="space-y-1.5 font-mono text-xs text-zinc-300">
            {seoData.chapters.map((ch, idx) => (
              <li key={idx} className="flex justify-between items-center p-1.5 rounded bg-zinc-900/60 border border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-bold bg-red-950 px-1.5 py-0.5 rounded text-[10px] border border-red-900">
                    {ch.timestamp}
                  </span>
                  <span className="truncate max-w-[220px]">{ch.title}</span>
                </div>
                <span className="text-[10px] text-zinc-500">Hook: {ch.hookScore}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
