import { ImagePlus, RotateCcw, ShoppingBag, Upload } from 'lucide-react';
import { ChangeEvent, useMemo, useRef, useState } from 'react';
import purpleBlossomImg from '../assets/images/art_purple_blossom_1798482473321.jpg';
import coastalVoyageImg from '../assets/images/art_coastal_voyage_1798482473947.jpg';
import oceanicGoldImg from '../assets/images/art_oceanic_gold_1798482476574.jpg';
import {
  ArtworkSizeId,
  CartItem,
  FrameFinishId,
  MatStyleId,
} from '../types/store';
import {
  FRAME_FINISHES,
  MAT_STYLES,
  SIZE_OPTIONS,
  computeArtworkPrice,
  formatTaka,
} from '../data/catalog';
import { Locale, Translations } from '../data/i18n';

interface CustomFrameStudioProps {
  locale: Locale;
  t: Translations['custom'];
  onAddCustomFrame: (item: CartItem) => void;
}

const SAMPLE_PHOTOS = [
  {
    id: 'sample-blossom',
    label: 'Gold Blossom',
    url: purpleBlossomImg,
  },
  {
    id: 'sample-voyage',
    label: 'Coastal Ship',
    url: coastalVoyageImg,
  },
  {
    id: 'sample-ocean',
    label: 'Oceanic Swirl',
    url: oceanicGoldImg,
  },
];

const WALL_MODES = [
  { id: 'obsidian', label: 'Obsidian', bg: 'bg-[#0b0b0e]', wallText: 'text-[#a8a296]' },
  { id: 'charcoal', label: 'Warm Slate', bg: 'bg-[#1c1b19]', wallText: 'text-[#bdb6a8]' },
  { id: 'gallery', label: 'Ivory Plaster', bg: 'bg-[#dfd8cc]', wallText: 'text-[#524d44]' },
] as const;

export function CustomFrameStudio({ locale, t, onAddCustomFrame }: CustomFrameStudioProps) {
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>('Custom Wall Memory');
  const [sampleIdx, setSampleIdx] = useState(0);
  const [finishId, setFinishId] = useState<FrameFinishId>('brass');
  const [sizeId, setSizeId] = useState<ArtworkSizeId>('12x18');
  const [matId, setMatId] = useState<MatStyleId>('wide');
  const [wallMode, setWallMode] = useState<'obsidian' | 'charcoal' | 'gallery'>('obsidian');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeFinish = FRAME_FINISHES.find((f) => f.id === finishId) ?? FRAME_FINISHES[0];
  const activeMat = MAT_STYLES.find((m) => m.id === matId) ?? MAT_STYLES[0];
  const activeWall = WALL_MODES.find((w) => w.id === wallMode) ?? WALL_MODES[0];
  const activeImage = uploadedUrl ?? SAMPLE_PHOTOS[sampleIdx].url;

  const customPrice = useMemo(() => computeArtworkPrice(499, sizeId), [sizeId]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedUrl(reader.result);
        setUploadedName(file.name.replace(/\.[^.]+$/, '').slice(0, 32) || 'Custom Portrait');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustom = () => {
    const key = `custom-${finishId}-${sizeId}-${matId}-${Date.now()}`;
    onAddCustomFrame({
      key,
      productId: 'custom-photo-frame',
      title: `Custom Frame — ${uploadedUrl ? uploadedName : SAMPLE_PHOTOS[sampleIdx].label}`,
      customImageUrl: activeImage,
      finish: finishId,
      size: sizeId,
      mat: matId,
      unitPrice: customPrice,
      quantity: 1,
      isCustom: true,
    });
  };

  return (
    <section
      id="custom-studio"
      className="py-20 md:py-28 bg-[#0c0c0f] border-y border-white/[0.07] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-[640px] mb-12">
          <p className={`text-[12px] tracking-[0.18em] uppercase text-[#d4af37] mb-3 ${locale === 'bn' ? 'font-bn tracking-[0.04em] normal-case' : ''}`}>
            {t.kicker}
          </p>
          <h2
            className={`font-medium text-[#f5f0e8] leading-[1.08] ${locale === 'bn' ? 'font-bn text-[32px] sm:text-[40px]' : 'font-display text-[36px] sm:text-[46px]'}`}
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h2>
          <p className={`mt-3 text-[15px] text-[#a8a296] leading-[1.6] ${locale === 'bn' ? 'font-bn' : ''}`}>
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Live Wall Studio Preview */}
          <div
            className={`lg:col-span-7 relative rounded-sm border border-[#d4af37]/20 transition-colors duration-300 ${activeWall.bg} flex flex-col justify-between p-6 sm:p-10 min-h-[420px] sm:min-h-[520px] overflow-hidden`}
          >
            {/* Subtle overhead gallery spotlight wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[300px] rounded-full bg-[#e5c76b]/12 blur-3xl"
            />

            {/* Wall lighting switcher */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className={`text-[12px] tracking-[0.06em] ${activeWall.wallText}`}>
                Live Wall Preview
              </span>
              <div className="flex items-center gap-1 bg-black/35 backdrop-blur-sm p-1 rounded-sm border border-white/[0.1]">
                {WALL_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setWallMode(mode.id)}
                    className={`px-2.5 py-1 text-[11px] rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                      wallMode === mode.id
                        ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                        : 'text-[#d8d2c7] hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Framed piece render */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-8">
              <div
                className="relative transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_32px_70px_-14px_rgba(0,0,0,0.78)]"
                style={{
                  backgroundColor: activeFinish.borderHex,
                  padding: '18px',
                  boxShadow: `inset 0 1px 0 ${activeFinish.accentHex}, inset 0 -1px 0 rgba(0,0,0,0.65), 0 32px 70px -14px rgba(0,0,0,0.8)`,
                }}
              >
                <div
                  className={`relative transition-all duration-300 ${
                    matId === 'bleed' ? 'bg-transparent' : 'bg-[#f1ece2]'
                  } ${activeMat.paddingClass}`}
                >
                  <div className="relative w-[220px] sm:w-[320px] aspect-[4/3] overflow-hidden bg-[#121216]">
                    <img
                      src={activeImage}
                      alt="Custom framed preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="glass-reflection pointer-events-none absolute inset-0 opacity-75"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Dimension readout */}
            <div className={`relative z-10 flex items-center justify-between text-[12px] ${activeWall.wallText}`}>
              <span className="truncate max-w-[60%]">
                {uploadedUrl ? uploadedName : SAMPLE_PHOTOS[sampleIdx].label} · {activeFinish.name}
              </span>
              <span className="tabular-nums shrink-0">
                {SIZE_OPTIONS.find((s) => s.id === sizeId)?.label} ({SIZE_OPTIONS.find((s) => s.id === sizeId)?.dimensionsCm})
              </span>
            </div>
          </div>

          {/* Studio Configurator Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Upload Photo */}
              <div>
                <p className="text-[12px] tracking-[0.14em] uppercase text-[#a8a296] mb-3">
                  1. Choose Your Artwork
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 min-w-[180px] py-3 px-4 border border-dashed border-[#d4af37]/50 hover:border-[#d4af37] bg-[#141418] text-[#e5c76b] text-[13px] font-medium rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {uploadedUrl ? <ImagePlus className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
                    <span>{uploadedUrl ? 'Change Your Photo' : 'Upload Your Photo'}</span>
                  </button>
                  {uploadedUrl && (
                    <button
                      type="button"
                      onClick={() => setUploadedUrl(null)}
                      aria-label="Reset to gallery sample"
                      className="p-3 border border-white/[0.12] hover:border-[#d4af37]/50 text-[#c7c1b6] rounded-sm transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="mt-3 flex items-center gap-2 text-[12px] text-[#a8a296]">
                  <span>Or test with:</span>
                  {SAMPLE_PHOTOS.map((sample, idx) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => {
                        setUploadedUrl(null);
                        setSampleIdx(idx);
                      }}
                      className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${
                        !uploadedUrl && sampleIdx === idx
                          ? 'text-[#e5c76b] underline underline-offset-4'
                          : 'text-[#a8a296] hover:text-[#f5f0e8]'
                      }`}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frame Finish */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[12px] tracking-[0.14em] uppercase text-[#a8a296]">
                    2. Solid Wood Finish
                  </p>
                  <span className="text-[12px] text-[#e5c76b]">{activeFinish.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {FRAME_FINISHES.map((finish) => {
                    const selected = finishId === finish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setFinishId(finish.id)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-sm border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#1a1813] border-[#d4af37] text-[#f5f0e8]'
                            : 'bg-[#121216] border-white/[0.08] text-[#b9b2a4] hover:border-white/25'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full shrink-0 border border-white/20"
                          style={{ backgroundColor: finish.swatch }}
                        />
                        <span className="text-[12px] font-medium truncate">{finish.name}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[12px] text-[#8d877c]">{activeFinish.description}</p>
              </div>

              {/* Archival Mat Border */}
              <div>
                <p className="text-[12px] tracking-[0.14em] uppercase text-[#a8a296] mb-3">
                  3. Archival Border Style
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {MAT_STYLES.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setMatId(style.id)}
                      className={`py-2.5 px-2 text-[12px] rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                        matId === style.id
                          ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#e5c76b] font-medium'
                          : 'bg-[#121216] border-white/[0.08] text-[#b9b2a4] hover:border-white/25'
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <p className="text-[12px] tracking-[0.14em] uppercase text-[#a8a296] mb-3">
                  4. Frame Dimensions
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                  {SIZE_OPTIONS.map((size) => {
                    const price = computeArtworkPrice(499, size.id);
                    const selected = sizeId === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSizeId(size.id)}
                        className={`px-3 py-2.5 rounded-sm border flex items-center justify-between text-[12px] transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#1a1813] border-[#d4af37] text-[#f5f0e8]'
                            : 'bg-[#121216] border-white/[0.08] text-[#b9b2a4] hover:border-white/25'
                        }`}
                      >
                        <span className="font-medium tabular-nums">{size.label}</span>
                        <span className="tabular-nums text-[#e5c76b]">{formatTaka(price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Purchase action */}
            <div className="pt-5 border-t border-white/[0.08]">
              <div className="flex items-baseline justify-between mb-4">
                <div>
                  <p className={`text-[12px] text-[#a8a296] ${locale === 'bn' ? 'font-bn' : ''}`}>{t.commissionTotal}</p>
                  <p className={`text-[11px] text-[#8d877c] ${locale === 'bn' ? 'font-bn' : ''}`}>{t.includesNote}</p>
                </div>
                <p className="font-display text-[32px] text-[#e5c76b] tabular-nums leading-none">
                  {formatTaka(customPrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddCustom}
                className={`btn-gold w-full py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 cursor-pointer ${locale === 'bn' ? 'font-bn' : ''}`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.addBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
