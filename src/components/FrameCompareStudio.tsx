import { ArrowUpRight, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import {
  CATALOG,
  FRAME_FINISHES,
  FRAME_FINISH_SPECS,
} from '../data/catalog';
import { Translations } from '../data/i18n';
import { FrameFinishId } from '../types/store';

interface FrameCompareStudioProps {
  t: Translations['compare'];
  onSelectFinishForCombo: (finishId: FrameFinishId) => void;
}

const PHOTO_ARTWORKS = CATALOG.filter((item) => Boolean(item.image));

export function FrameCompareStudio({
  t,
  onSelectFinishForCombo,
}: FrameCompareStudioProps) {
  const [selectedArtId, setSelectedArtId] = useState(PHOTO_ARTWORKS[1]?.id ?? PHOTO_ARTWORKS[0].id);
  const [inspectMode, setInspectMode] = useState<'full' | 'corner'>('full');

  const artwork = PHOTO_ARTWORKS.find((item) => item.id === selectedArtId) ?? PHOTO_ARTWORKS[0];

  const handleUseFinish = (finishId: FrameFinishId) => {
    onSelectFinishForCombo(finishId);
    const el = document.getElementById('combo-builder');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="compare-finishes"
      className="py-20 md:py-28 bg-[#08080a] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Heading + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
          <div className="max-w-[620px]">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#d4af37] mb-3">
              {t.kicker}
            </p>
            <h2
              className="font-display text-[36px] sm:text-[46px] font-medium text-[#f5f0e8] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {t.titleStart} <span className="italic text-gold-gradient">{t.titleAccent}</span>
            </h2>
            <p className="mt-3 text-[15px] text-[#a8a296] leading-[1.6]">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Artwork selector */}
            <div className="flex items-center gap-2 bg-[#121216] border border-white/[0.1] p-1 rounded-sm">
              {PHOTO_ARTWORKS.slice(0, 4).map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => setSelectedArtId(art.id)}
                  title={art.title}
                  className={`w-9 h-9 rounded-sm overflow-hidden transition-all cursor-pointer ${
                    selectedArtId === art.id
                      ? 'ring-2 ring-[#d4af37] opacity-100'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Full vs Corner zoom toggle */}
            <div className="flex items-center gap-1 bg-[#121216] border border-white/[0.1] p-1 rounded-sm">
              <button
                type="button"
                onClick={() => setInspectMode('full')}
                className={`px-3 py-2 text-[12px] rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                  inspectMode === 'full'
                    ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                    : 'text-[#c7c1b6] hover:text-[#f5f0e8]'
                }`}
              >
                {t.fullView}
              </button>
              <button
                type="button"
                onClick={() => setInspectMode('corner')}
                className={`px-3 py-2 text-[12px] rounded-sm whitespace-nowrap inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  inspectMode === 'corner'
                    ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                    : 'text-[#c7c1b6] hover:text-[#f5f0e8]'
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{t.cornerDetail}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Side-by-side 4-finish comparison grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FRAME_FINISHES.map((finish) => {
            const specs = FRAME_FINISH_SPECS[finish.id];
            return (
              <article
                key={finish.id}
                className="flex flex-col border border-white/[0.08] bg-[#0e0e11] rounded-sm overflow-hidden hover:border-[#d4af37]/40 transition-colors duration-300"
              >
                {/* Preview stage */}
                <div className="relative p-6 bg-[#131317] flex items-center justify-center aspect-[4/3] overflow-hidden">
                  {inspectMode === 'full' ? (
                    <div
                      className="w-full max-w-[220px] transition-all duration-300"
                      style={{
                        backgroundColor: finish.borderHex,
                        padding: '10px',
                        boxShadow: `inset 0 1px 0 ${finish.accentHex}, 0 20px 40px -10px rgba(0,0,0,0.8)`,
                      }}
                    >
                      <div className="aspect-[4/3] bg-[#f1ece2] p-2 relative overflow-hidden">
                        <img
                          src={artwork.image}
                          alt={`${artwork.title} in ${finish.name} frame`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="glass-reflection pointer-events-none absolute inset-0 opacity-60"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Macro 45-degree mitered corner joinery inspection */
                    <div className="relative w-full h-full overflow-hidden rounded-sm bg-[#09090b]">
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(135deg, ${finish.accentHex} 0%, ${finish.borderHex} 49%, rgba(0,0,0,0.45) 49.6%, ${finish.borderHex} 50.6%, ${finish.swatch} 100%)`,
                        }}
                      />
                      {/* Inner glass & mat corner cutout */}
                      <div className="absolute left-[26%] top-[28%] right-0 bottom-0 bg-[#f1ece2] border-t-2 border-l-2 border-black/30 p-3">
                        <div className="w-full h-full overflow-hidden relative shadow-inner">
                          <img
                            src={artwork.image}
                            alt={`${finish.name} corner detail`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-left-top scale-125"
                          />
                          <div
                            aria-hidden="true"
                            className="glass-reflection pointer-events-none absolute inset-0 opacity-90"
                          />
                        </div>
                      </div>
                      <span className="absolute top-2.5 left-2.5 text-[10px] tracking-[0.12em] uppercase text-[#f5f0e8] bg-black/55 px-2 py-0.5 rounded-sm">
                        45° Miter Joint
                      </span>
                    </div>
                  )}
                </div>

                {/* Specs Table */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.07]">
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: finish.swatch }}
                    />
                    <h3 className="font-display text-[22px] font-medium text-[#f5f0e8] leading-none">
                      {finish.name}
                    </h3>
                  </div>

                  <dl className="mt-4 space-y-3 text-[12px] flex-1">
                    <div>
                      <dt className="text-[#8d877c] uppercase tracking-[0.08em] text-[10px]">
                        {t.specWood}
                      </dt>
                      <dd className="text-[#dfd9ce] mt-0.5 leading-snug">{specs.wood}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8d877c] uppercase tracking-[0.08em] text-[10px]">
                        {t.specBestWall}
                      </dt>
                      <dd className="text-[#dfd9ce] mt-0.5 leading-snug">{specs.wallPairing}</dd>
                    </div>
                    <div>
                      <dt className="text-[#8d877c] uppercase tracking-[0.08em] text-[10px]">
                        {t.specSheen}
                      </dt>
                      <dd className="text-[#c9b270] mt-0.5">{specs.sheen}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => handleUseFinish(finish.id)}
                    className="mt-5 w-full py-2.5 border border-[#d4af37]/35 text-[#e5c76b] hover:bg-[#d4af37] hover:text-[#09090b] text-[12px] font-medium tracking-[0.04em] rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{t.selectForStudio}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
