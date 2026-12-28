import { Camera, Check, RefreshCw, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATALOG,
  FRAME_FINISHES,
  MAT_STYLES,
  SIZE_OPTIONS,
  computeArtworkPrice,
  formatTaka,
} from '../data/catalog';
import { Translations } from '../data/i18n';
import {
  ArtworkSizeId,
  CartItem,
  FrameFinishId,
  MatStyleId,
} from '../types/store';
import { ArtworkSvg } from './ArtworkSvg';
import { ArInitialConfig } from './ArSizeVisualizer';

interface ComboWallBuilderProps {
  t: Translations['combo'];
  finishId: FrameFinishId;
  onFinishChange: (id: FrameFinishId) => void;
  onAddBundle: (items: CartItem[]) => void;
  onOpenAr: (config: ArInitialConfig) => void;
}

const CURATED_TRIOS: [string, string, string][] = [
  ['royal-purple-blossom', 'oceanic-gold-swirl', 'yellow-blossom-branch'],
  ['coastal-voyage', 'blue-gold-fluidity', 'oceanic-gold-swirl'],
  ['sacred-calligraphy-horizon', 'blue-gold-fluidity', 'noir-geometry-diptych'],
  ['yellow-blossom-branch', 'coastal-voyage', 'royal-purple-blossom'],
];

const WALL_PRESETS = [
  {
    id: 'evening',
    wallClass: 'bg-[#0b0b0e]',
    spotlight: 'bg-[#e5c76b]/14',
    textClass: 'text-[#b8b1a3]',
    sofaBody: '#16161a',
    sofaRim: 'rgba(212,175,55,0.16)',
  },
  {
    id: 'warm',
    wallClass: 'bg-[#1c1a16]',
    spotlight: 'bg-[#f2d084]/20',
    textClass: 'text-[#cfc6b4]',
    sofaBody: '#24201c',
    sofaRim: 'rgba(242,208,132,0.2)',
  },
  {
    id: 'daylight',
    wallClass: 'bg-[#dfd8cc]',
    spotlight: 'bg-white/35',
    textClass: 'text-[#4e4940]',
    sofaBody: '#2d2b28',
    sofaRim: 'rgba(0,0,0,0.18)',
  },
] as const;

export function ComboWallBuilder({
  t,
  finishId,
  onFinishChange,
  onAddBundle,
  onOpenAr,
}: ComboWallBuilderProps) {
  const [slotIds, setSlotIds] = useState<[string, string, string]>(CURATED_TRIOS[0]);
  const [activeSlot, setActiveSlot] = useState<0 | 1 | 2>(1);
  const [trioCursor, setTrioCursor] = useState(0);
  const [sizeId, setSizeId] = useState<ArtworkSizeId>('12x18');
  const [matId, setMatId] = useState<MatStyleId>('slim');
  const [wallId, setWallId] = useState<'evening' | 'warm' | 'daylight'>('evening');

  const activeFinish = FRAME_FINISHES.find((f) => f.id === finishId) ?? FRAME_FINISHES[0];
  const activeMat = MAT_STYLES.find((m) => m.id === matId) ?? MAT_STYLES[0];
  const activeWall = WALL_PRESETS.find((w) => w.id === wallId) ?? WALL_PRESETS[0];

  const selectedWorks = useMemo(
    () =>
      slotIds.map(
        (id) => CATALOG.find((item) => item.id === id) ?? CATALOG[0]
      ) as [typeof CATALOG[0], typeof CATALOG[0], typeof CATALOG[0]],
    [slotIds]
  );

  const pricing = useMemo(() => {
    const regular = selectedWorks.reduce(
      (sum, art) => sum + computeArtworkPrice(art.basePrice, sizeId),
      0
    );
    const discount = Math.round(regular * 0.1);
    return { regular, discount, total: regular - discount };
  }, [selectedWorks, sizeId]);

  const handleShuffle = () => {
    const next = (trioCursor + 1) % CURATED_TRIOS.length;
    setTrioCursor(next);
    setSlotIds(CURATED_TRIOS[next]);
  };

  const handlePickForSlot = (artId: string) => {
    setSlotIds((prev) => {
      const next = [...prev] as [string, string, string];
      next[activeSlot] = artId;
      return next;
    });
  };

  const handleAddBundle = () => {
    const timestamp = Date.now();
    const items: CartItem[] = selectedWorks.map((art, index) => ({
      key: `combo-${art.id}-${finishId}-${sizeId}-${matId}-${index}-${timestamp}`,
      productId: art.id,
      title: art.title,
      image: art.image,
      svgVariant: art.svgVariant,
      finish: finishId,
      size: sizeId,
      mat: matId,
      unitPrice: computeArtworkPrice(art.basePrice, sizeId),
      quantity: 1,
    }));
    onAddBundle(items);
  };

  const slotLabels = [t.slotLeft, t.slotCenter, t.slotRight];

  return (
    <section
      id="combo-builder"
      className="py-20 md:py-28 bg-[#0c0c0f] border-y border-white/[0.07] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[630px]">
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

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={() =>
                onOpenAr({
                  artworkIds: [...slotIds],
                  finish: finishId,
                  size: sizeId,
                  mat: matId,
                  count: 3,
                })
              }
              className="px-4 py-2.5 text-[12px] font-medium tracking-[0.05em] bg-[#14120c] border border-[#d4af37]/55 text-[#e5c76b] hover:bg-[#d4af37] hover:text-[#09090b] rounded-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Preview in AR</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="px-4 py-2.5 text-[12px] font-medium tracking-[0.05em] border border-white/[0.14] text-[#e6dfd3] hover:border-[#d4af37]/45 hover:text-[#e5c76b] rounded-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.shuffleBtn}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Sofa-Scale Interactive Wall Preview */}
          <div
            className={`lg:col-span-8 relative rounded-sm border border-[#d4af37]/20 overflow-hidden transition-colors duration-300 ${activeWall.wallClass} flex flex-col justify-between min-h-[440px] sm:min-h-[520px]`}
          >
            {/* Ambient recessed spotlight glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full blur-3xl ${activeWall.spotlight}`}
            />

            {/* Wall Lighting Controls */}
            <div className="relative z-10 px-6 pt-5 flex flex-wrap items-center justify-between gap-3">
              <span className={`text-[12px] tracking-[0.05em] ${activeWall.textClass}`}>
                {t.wallLabel} · {activeFinish.name}
              </span>
              <div className="flex items-center gap-1 bg-black/35 backdrop-blur-sm p-1 rounded-sm border border-white/[0.1]">
                {[
                  { id: 'evening', label: t.lightingEvening },
                  { id: 'warm', label: t.lightingDay },
                  { id: 'daylight', label: t.lightingGallery },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWallId(opt.id as 'evening' | 'warm' | 'daylight')}
                    className={`px-2.5 py-1 text-[11px] rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                      wallId === opt.id
                        ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                        : 'text-[#dfd9ce] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3-Piece Framed Gallery Row */}
            <div className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-10 py-10">
              <div className="grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-[700px] items-center">
                {selectedWorks.map((art, idx) => {
                  const isActive = activeSlot === idx;
                  const isCenter = idx === 1;
                  return (
                    <button
                      key={`${art.id}-${idx}`}
                      type="button"
                      onClick={() => setActiveSlot(idx as 0 | 1 | 2)}
                      className={`group relative flex flex-col items-center transition-transform duration-300 cursor-pointer ${
                        isCenter ? 'scale-[1.06] z-10' : 'opacity-95 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-full transition-all duration-300 ${
                          isActive ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-transparent' : ''
                        }`}
                        style={{
                          backgroundColor: activeFinish.borderHex,
                          padding: '8px',
                          boxShadow: `inset 0 1px 0 ${activeFinish.accentHex}, 0 22px 44px -10px rgba(0,0,0,0.78)`,
                        }}
                      >
                        <div
                          className={`aspect-[3/4] w-full overflow-hidden relative ${
                            matId === 'bleed'
                              ? 'p-0 bg-transparent'
                              : matId === 'slim'
                              ? 'p-1.5 sm:p-2 bg-[#f1ece2]'
                              : 'p-2.5 sm:p-4 bg-[#f1ece2]'
                          }`}
                        >
                          {art.image ? (
                            <img
                              src={art.image}
                              alt={art.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          ) : art.svgVariant ? (
                            <ArtworkSvg variant={art.svgVariant} />
                          ) : null}
                          <div
                            aria-hidden="true"
                            className="glass-reflection pointer-events-none absolute inset-0 opacity-65"
                          />
                        </div>
                      </div>
                      <span
                        className={`mt-2.5 text-[11px] truncate max-w-full ${
                          isActive ? 'text-[#d4af37] font-semibold' : activeWall.textClass
                        }`}
                      >
                        {slotLabels[idx]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sofa Scale Architectural Silhouette */}
            <div className="relative z-10 px-6 sm:px-14 pb-0 flex flex-col items-center">
              <div className="w-full max-w-[660px]">
                {/* Sofa back cushions */}
                <div className="grid grid-cols-3 gap-1.5 px-4">
                  {[0, 1, 2].map((c) => (
                    <div
                      key={c}
                      className="h-14 sm:h-16 rounded-t-xl border-t border-x"
                      style={{
                        backgroundColor: activeWall.sofaBody,
                        borderColor: activeWall.sofaRim,
                      }}
                    />
                  ))}
                </div>
                {/* Sofa base & arms */}
                <div
                  className="h-9 sm:h-11 w-full rounded-t-md border-t flex items-center justify-between px-4"
                  style={{
                    backgroundColor: activeWall.sofaBody,
                    borderColor: activeWall.sofaRim,
                    boxShadow: '0 -8px 24px rgba(0,0,0,0.45)',
                  }}
                >
                  <div className="h-5 w-4 rounded-sm bg-black/25" />
                  <span className={`text-[10px] tracking-[0.14em] uppercase opacity-70 ${activeWall.textClass}`}>
                    Standard 3-Seat Sofa Scale (220 cm)
                  </span>
                  <div className="h-5 w-4 rounded-sm bg-black/25" />
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Live Bundle Pricing */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 bg-[#101014] border border-white/[0.08] rounded-sm p-6">
            <div className="space-y-5">
              {/* Slot artwork selector */}
              <div>
                <p className="text-[12px] tracking-[0.12em] uppercase text-[#d4af37] mb-2.5">
                  {slotLabels[activeSlot]} — Pick Work
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {CATALOG.map((art) => {
                    const selected = slotIds[activeSlot] === art.id;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => handlePickForSlot(art.id)}
                        title={art.title}
                        className={`relative aspect-square overflow-hidden rounded-sm border transition-all cursor-pointer ${
                          selected
                            ? 'border-[#d4af37] ring-1 ring-[#d4af37]'
                            : 'border-white/[0.1] opacity-75 hover:opacity-100'
                        }`}
                      >
                        {art.image ? (
                          <img
                            src={art.image}
                            alt={art.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : art.svgVariant ? (
                          <ArtworkSvg variant={art.svgVariant} />
                        ) : null}
                        {selected && (
                          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#d4af37] text-[#09090b] flex items-center justify-center">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[12px] text-[#e6dfd3] truncate">
                  {selectedWorks[activeSlot].title}
                </p>
              </div>

              {/* Unified Finish */}
              <div>
                <p className="text-[12px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {t.frameFinishLabel}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {FRAME_FINISHES.map((finish) => (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => onFinishChange(finish.id)}
                      className={`px-2.5 py-2 rounded-sm border flex items-center gap-2 text-[11px] transition-colors cursor-pointer ${
                        finishId === finish.id
                          ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                          : 'border-white/[0.08] bg-[#141418] text-[#a8a296] hover:border-white/25'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/20"
                        style={{ backgroundColor: finish.swatch }}
                      />
                      <span className="truncate">{finish.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Scale */}
              <div>
                <p className="text-[12px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {t.sizeLabel}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SIZE_OPTIONS.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`py-2 px-2.5 rounded-sm border text-[12px] tabular-nums transition-colors cursor-pointer ${
                        sizeId === size.id
                          ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b] font-medium'
                          : 'border-white/[0.08] bg-[#141418] text-[#b9b2a4]'
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mat Style */}
              <div>
                <p className="text-[12px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {t.matLabel}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {MAT_STYLES.map((mat) => (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setMatId(mat.id)}
                      className={`py-2 px-1.5 rounded-sm border text-[11px] transition-colors whitespace-nowrap truncate cursor-pointer ${
                        matId === mat.id
                          ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b] font-medium'
                          : 'border-white/[0.08] bg-[#141418] text-[#b9b2a4]'
                      }`}
                    >
                      {mat.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Breakdown */}
            <div className="pt-5 border-t border-white/[0.08] space-y-2">
              <div className="flex justify-between text-[12px] text-[#a8a296]">
                <span>{t.regularPrice}</span>
                <span className="line-through tabular-nums">{formatTaka(pricing.regular)}</span>
              </div>
              <div className="flex justify-between text-[12px] text-[#e5c76b]">
                <span>{t.bundleDiscount}</span>
                <span className="tabular-nums">− {formatTaka(pricing.discount)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-white/[0.06]">
                <span className="text-[13px] font-medium text-[#f5f0e8]">{t.bundleTotal}</span>
                <span className="font-display text-[30px] text-[#e5c76b] tabular-nums leading-none">
                  {formatTaka(pricing.total)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAddBundle}
                className="btn-gold w-full py-3.5 mt-3 rounded-sm text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.addBundleBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
