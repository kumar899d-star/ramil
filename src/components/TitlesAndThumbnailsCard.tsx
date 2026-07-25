import React, { useState } from 'react';
import { Copy, Check, Sparkles, Image as ImageIcon, Flame, Eye, Layers } from 'lucide-react';
import { TitleOption, ThumbnailConcept } from '../types';

interface TitlesAndThumbnailsCardProps {
  titles: TitleOption[];
  thumbnails: ThumbnailConcept[];
}

export const TitlesAndThumbnailsCard: React.FC<TitlesAndThumbnailsCardProps> = ({
  titles,
  thumbnails
}) => {
  const [activeTab, setActiveTab] = useState<'titles' | 'thumbnails'>('titles');
  const [copiedTitleId, setCopiedTitleId] = useState<string | null>(null);
  const [selectedAngle, setSelectedAngle] = useState<string>('All');

  // Custom Live Title Tester state
  const [customTitle, setCustomTitle] = useState('');
  const [customScore, setCustomScore] = useState<{ ctr: string; curiosity: number; note: string } | null>(null);

  const handleCopyTitle = (title: string, id: string) => {
    navigator.clipboard.writeText(title);
    setCopiedTitleId(id);
    setTimeout(() => setCopiedTitleId(null), 2000);
  };

  const handleTestTitle = () => {
    if (!customTitle.trim()) return;
    const len = customTitle.length;
    let ctr = '10.5%';
    let curiosity = 82;
    let note = 'Good baseline title.';

    if (customTitle.toLowerCase().includes('organ') || customTitle.toLowerCase().includes('surgeon') || customTitle.toLowerCase().includes('stolen')) {
      ctr = '12.6%';
      curiosity = 95;
      note = 'Excellent high-intent true crime trigger keywords!';
    } else if (customTitle.includes('"') || customTitle.includes('?')) {
      ctr = '11.9%';
      curiosity = 91;
      note = 'Punctuation creates strong curiosity gap for thumbnails.';
    }

    if (len < 25) {
      note += ' (Note: Slightly short for desktop CTR)';
    } else if (len > 65) {
      note += ' (Note: May get truncated on mobile screens)';
    }

    setCustomScore({ ctr, curiosity, note });
  };

  const filteredTitles = titles.filter(
    t => selectedAngle === 'All' || t.angle === selectedAngle
  );

  return (
    <section className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-5 flex flex-col justify-between gap-4 h-full relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-red-500 font-mono flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-red-500" />
              04 / True Crime Packaging Pack
            </h2>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-950 text-red-400 border border-red-800">
              HIGH CTR STRATEGY
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">High-CTR Title Angle Matrix & Cinematic Thumbnail Compositions</p>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center gap-1 bg-[#0E0E10] p-1 rounded-xl border border-[#2A2A2E] self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('titles')}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition flex items-center gap-1 ${
              activeTab === 'titles'
                ? 'bg-red-600 text-white font-bold shadow-md shadow-red-950'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            TITLES (5)
          </button>
          <button
            onClick={() => setActiveTab('thumbnails')}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition flex items-center gap-1 ${
              activeTab === 'thumbnails'
                ? 'bg-red-600 text-white font-bold shadow-md shadow-red-950'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            THUMBNAILS (3)
          </button>
        </div>
      </div>

      {activeTab === 'titles' ? (
        <div className="space-y-3 flex-grow flex flex-col justify-between">
          {/* Angle Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono scrollbar-none">
            {['All', 'Mysterious', 'Psychological', 'Analytical', 'High-Stakes', 'Investigative'].map(angle => (
              <button
                key={angle}
                onClick={() => setSelectedAngle(angle)}
                className={`px-2.5 py-1 rounded-lg border whitespace-nowrap transition ${
                  selectedAngle === angle
                    ? 'bg-zinc-800 border-zinc-600 text-white font-bold'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {angle}
              </button>
            ))}
          </div>

          {/* Title Candidate Cards */}
          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {filteredTitles.map(item => (
              <div
                key={item.id}
                className="p-3 rounded-xl bg-[#0E0E10] border border-[#2A2A2E] hover:border-red-900/60 transition group space-y-1.5 relative"
              >
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase bg-red-950/60 text-red-400 border border-red-900/80">
                    {item.angle} Angle
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      EST. CTR: {item.ctrRating}
                    </span>
                    <button
                      onClick={() => handleCopyTitle(item.title, item.id)}
                      className="p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition"
                      title="Copy title"
                    >
                      {copiedTitleId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-sm font-semibold text-white leading-tight">{item.title}</p>
                <p className="text-[11px] text-zinc-400 leading-normal italic">{item.rationale}</p>
              </div>
            ))}
          </div>

          {/* Live Title CTR Tester */}
          <div className="p-3 bg-[#0E0E10] rounded-xl border border-[#2A2A2E] space-y-2">
            <p className="text-[10px] font-mono font-bold uppercase text-red-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Live Title CTR Tester
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={customTitle}
                onChange={e => setCustomTitle(e.target.value)}
                placeholder="Type your custom title idea here..."
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-red-600 font-mono"
              />
              <button
                onClick={handleTestTitle}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-mono font-bold shrink-0 transition"
              >
                Test Title
              </button>
            </div>

            {customScore && (
              <div className="p-2 rounded bg-zinc-900 border border-zinc-800 text-xs flex items-center justify-between font-mono">
                <div>
                  <span className="text-emerald-400 font-bold mr-2">EST. CTR: {customScore.ctr}</span>
                  <span className="text-amber-400">Curiosity: {customScore.curiosity}/100</span>
                </div>
                <p className="text-[10px] text-zinc-400 truncate max-w-[200px]">{customScore.note}</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Thumbnails Tab */
        <div className="space-y-3 flex-grow max-h-[360px] overflow-y-auto pr-1">
          {thumbnails.map(thumb => (
            <div
              key={thumb.id}
              className="p-3.5 rounded-xl bg-[#0E0E10] border border-[#2A2A2E] hover:border-red-900/60 transition space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold font-mono text-white flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-red-500" />
                  {thumb.name}
                </span>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-red-950 text-red-400 border border-red-800">
                    {thumb.badge}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {thumb.ctrBoost}
                  </span>
                </div>
              </div>

              {/* Visual Thumbnail Mockup Card */}
              <div className={`aspect-video w-full rounded-lg bg-gradient-to-br ${thumb.bgGradient} p-3 border border-zinc-800 relative flex flex-col justify-between overflow-hidden shadow-inner`}>
                <div className="flex justify-between items-start relative z-10">
                  <span className="px-2 py-0.5 bg-black/80 rounded text-[9px] font-mono text-zinc-300 border border-zinc-700">
                    16:9 CINEMATIC MOCKUP
                  </span>
                  <span className="px-2 py-1 bg-red-600 text-white font-black font-mono text-sm tracking-wider uppercase shadow-lg shadow-black/80 rounded">
                    {thumb.textOverlay}
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center px-4">
                  <p className="text-[11px] font-mono text-zinc-200 bg-black/70 p-2 rounded-lg border border-zinc-700/80 inline-block">
                    🎯 Focal Point: {thumb.focalPoint}
                  </p>
                </div>

                <div className="relative z-10 text-[9px] font-mono text-zinc-400 bg-black/60 px-2 py-1 rounded truncate">
                  💡 Lighting: {thumb.lightingAndAtmosphere}
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-sans">{thumb.composition}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
