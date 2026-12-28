import { Camera, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  ArtworkItem,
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
import { ArtworkSvg } from './ArtworkSvg';
import { ArInitialConfig } from './ArSizeVisualizer';

interface ProductDetailModalProps {
  artwork: ArtworkItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (item: CartItem) => void;
  onOpenAr: (config: ArInitialConfig) => void;
}

export function ProductDetailModal({
  artwork,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onOpenAr,
}: ProductDetailModalProps) {
  const [finishId, setFinishId] = useState<FrameFinishId>('obsidian');
  const [sizeId, setSizeId] = useState<ArtworkSizeId>('12x18');
  const [matId, setMatId] = useState<MatStyleId>('wide');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!artwork) return;
    setFinishId(artwork.recommendedFinish);
    setSizeId(artwork.defaultSize);
    setMatId('wide');
    setQuantity(1);
  }, [artwork]);

  useEffect(() => {
    if (!artwork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [artwork, onClose]);

  const unitPrice = useMemo(() => {
    if (!artwork) return 0;
    return computeArtworkPrice(artwork.basePrice, sizeId);
  }, [artwork, sizeId]);

  if (!artwork) return null;

  const activeFinish = FRAME_FINISHES.find((f) => f.id === finishId) ?? FRAME_FINISHES[0];

  const handleAdd = () => {
    onAddToBag({
      key: `${artwork.id}-${finishId}-${sizeId}-${matId}`,
      productId: artwork.id,
      title: artwork.title,
      image: artwork.image,
      svgVariant: artwork.svgVariant,
      finish: finishId,
      size: sizeId,
      mat: matId,
      unitPrice,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[1040px] max-h-[92vh] overflow-y-auto bg-[#0e0e11] border border-[#d4af37]/25 rounded-sm shadow-[0_32px_90px_-10px_rgba(0,0,0,0.9)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 rounded-full bg-[#08080a]/85 border border-white/[0.14] text-[#f5f0e8] hover:text-[#d4af37] hover:border-[#d4af37]/60 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Gallery Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#08080a] flex flex-col justify-center">
            <div
              className="mx-auto w-full max-w-[460px] transition-all duration-300 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]"
              style={{
                backgroundColor: activeFinish.borderHex,
                padding: '12px',
                boxShadow: `inset 0 1px 0 ${activeFinish.accentHex}, 0 24px 60px -12px rgba(0,0,0,0.85)`,
              }}
            >
              <div className={`aspect-[4/3] w-full overflow-hidden bg-[#121216] relative ${matId === 'wide' ? 'p-4 bg-[#f1ece2]' : matId === 'slim' ? 'p-2 bg-[#f1ece2]' : ''}`}>
                {artwork.image ? (
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : artwork.svgVariant ? (
                  <ArtworkSvg variant={artwork.svgVariant} />
                ) : null}
                <div
                  aria-hidden="true"
                  className="glass-reflection pointer-events-none absolute inset-0 opacity-60"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-[12px] text-[#918b80] border-t border-white/[0.06] pt-4">
              <span>Selected: {activeFinish.name}</span>
              <span className="tabular-nums">SKU {artwork.sku}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                onOpenAr({
                  artworkIds: [artwork.id],
                  finish: finishId,
                  size: sizeId,
                  mat: matId,
                  count: 1,
                });
                onClose();
              }}
              className="mt-4 w-full py-2.5 px-4 border border-[#d4af37]/40 bg-[#12100b] hover:bg-[#d4af37]/15 text-[#e5c76b] text-[12px] font-medium tracking-[0.05em] rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Preview Exact Size in AR Camera</span>
            </button>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#d4af37]">
              {artwork.collection}
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[36px] font-medium text-[#f5f0e8] leading-[1.12]">
              {artwork.title}
            </h2>
            <p className="font-bn text-[15px] text-[#c9b270] mt-1">{artwork.titleBn}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-[30px] text-[#e5c76b] tabular-nums">
                {formatTaka(unitPrice)}
              </span>
              <span className="text-[12px] text-[#a8a296]">
                {artwork.inStock ? 'In stock · Ships in 24–48 hrs' : 'Made to order'}
              </span>
            </div>

            <p className="mt-4 text-[14px] leading-[1.68] text-[#c7c1b6]">
              {artwork.description}
            </p>

            {/* Frame Finish */}
            <div className="mt-6">
              <p className="text-[12px] tracking-[0.12em] uppercase text-[#a8a296] mb-2.5">
                Frame Finish — <span className="text-[#f5f0e8] normal-case tracking-normal">{activeFinish.name}</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FRAME_FINISHES.map((finish) => (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => setFinishId(finish.id)}
                    className={`p-2 rounded-sm border flex items-center gap-2 text-left transition-colors cursor-pointer ${
                      finishId === finish.id
                        ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                        : 'border-white/[0.1] bg-[#121216] text-[#a8a296] hover:border-white/25'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0 border border-white/20"
                      style={{ backgroundColor: finish.swatch }}
                    />
                    <span className="text-[11px] truncate">{finish.name.split(' ').pop()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dimensions */}
            <div className="mt-5">
              <p className="text-[12px] tracking-[0.12em] uppercase text-[#a8a296] mb-2.5">
                Frame Size
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SIZE_OPTIONS.map((size) => {
                  const p = computeArtworkPrice(artwork.basePrice, size.id);
                  const active = sizeId === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`px-3 py-2.5 rounded-sm border flex items-center justify-between text-[12px] transition-colors cursor-pointer ${
                        active
                          ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                          : 'border-white/[0.1] bg-[#121216] text-[#b9b2a4] hover:border-white/25'
                      }`}
                    >
                      <span className="tabular-nums font-medium">{size.label}</span>
                      <span className="tabular-nums text-[#e5c76b]">{formatTaka(p)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mat Border */}
            <div className="mt-5">
              <p className="text-[12px] tracking-[0.12em] uppercase text-[#a8a296] mb-2.5">
                Border Style
              </p>
              <div className="grid grid-cols-3 gap-2">
                {MAT_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setMatId(style.id)}
                    className={`py-2 px-2 text-[11px] rounded-sm border transition-colors whitespace-nowrap cursor-pointer ${
                      matId === style.id
                        ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b] font-medium'
                        : 'border-white/[0.1] bg-[#121216] text-[#b9b2a4] hover:border-white/25'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-7 flex items-center gap-3">
              <div className="flex items-center border border-white/[0.14] rounded-sm bg-[#121216] h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#c7c1b6] hover:text-[#f5f0e8] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-[13px] font-medium tabular-nums text-[#f5f0e8]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#c7c1b6] hover:text-[#f5f0e8] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-gold flex-1 h-12 rounded-sm text-[13px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add · {formatTaka(unitPrice * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(artwork.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save artwork'}
                className={`w-12 h-12 rounded-sm border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isSaved
                    ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#d4af37]'
                    : 'border-white/[0.14] bg-[#121216] text-[#c7c1b6] hover:text-[#d4af37]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-2 text-[12px] text-[#9c968b]">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>Free remake guarantee if damaged in transit or color differs.</span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>{artwork.materials}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
