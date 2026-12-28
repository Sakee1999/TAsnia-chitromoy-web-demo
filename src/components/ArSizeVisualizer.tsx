import {
  Camera,
  CameraOff,
  Crosshair,
  Grid3x3,
  Move,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Upload,
  X,
} from 'lucide-react';
import { ChangeEvent, PointerEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  CATALOG,
  FRAME_FINISHES,
  MAT_STYLES,
  SIZE_OPTIONS,
  computeArtworkPrice,
  formatTaka,
} from '../data/catalog';
import { Locale } from '../data/i18n';
import {
  ArtworkSizeId,
  CartItem,
  FrameFinishId,
  MatStyleId,
} from '../types/store';
import { ArtworkSvg } from './ArtworkSvg';

export interface ArInitialConfig {
  artworkIds: string[];
  finish: FrameFinishId;
  size: ArtworkSizeId;
  mat: MatStyleId;
  count: 1 | 2 | 3;
}

interface ArSizeVisualizerProps {
  open: boolean;
  locale: Locale;
  initialConfig?: ArInitialConfig | null;
  onClose: () => void;
  onAddToBag: (items: CartItem[]) => void;
}

const SIZE_INCHES: Record<ArtworkSizeId, { w: number; h: number }> = {
  '8x12': { w: 8, h: 12 },
  '12x18': { w: 12, h: 18 },
  '18x24': { w: 18, h: 24 },
  '24x36': { w: 24, h: 36 },
};

const STUDIO_BACKDROPS = [
  {
    id: 'obsidian',
    labelEn: 'Obsidian Room',
    labelBn: 'অবসিডিয়ান দেয়াল',
    className: 'bg-gradient-to-b from-[#17171c] via-[#101014] to-[#08080a]',
    textMuted: 'text-[#b8b1a3]',
  },
  {
    id: 'warm',
    labelEn: 'Warm Plaster',
    labelBn: 'ওয়ার্ম প্লাস্টার',
    className: 'bg-gradient-to-b from-[#453d33] via-[#342e27] to-[#231f1a]',
    textMuted: 'text-[#e2dacb]',
  },
  {
    id: 'ivory',
    labelEn: 'Ivory Wall',
    labelBn: 'আইভরি দেয়াল',
    className: 'bg-gradient-to-b from-[#e9e3d8] via-[#dbd4c7] to-[#c9c0b1]',
    textMuted: 'text-[#4e4940]',
  },
] as const;

export function ArSizeVisualizer({
  open,
  locale,
  initialConfig,
  onClose,
  onAddToBag,
}: ArSizeVisualizerProps) {
  const isBn = locale === 'bn';

  const [sourceMode, setSourceMode] = useState<'room' | 'camera' | 'photo'>('room');
  const [studioBackdrop, setStudioBackdrop] = useState<'obsidian' | 'warm' | 'ivory'>('warm');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraStarting, setCameraStarting] = useState(false);
  const [uploadedWallUrl, setUploadedWallUrl] = useState<string | null>(null);

  const [layoutCount, setLayoutCount] = useState<1 | 2 | 3>(1);
  const [artworkIds, setArtworkIds] = useState<[string, string, string]>([
    CATALOG[0].id,
    CATALOG[1].id,
    CATALOG[3].id,
  ]);
  const [finishId, setFinishId] = useState<FrameFinishId>('obsidian');
  const [sizeId, setSizeId] = useState<ArtworkSizeId>('18x24');
  const [matId, setMatId] = useState<MatStyleId>('wide');

  // Physical scale calibration: visible wall width in inches (default 96 in = 8 ft)
  const [wallWidthInches, setWallWidthInches] = useState(96);
  const [gapInches, setGapInches] = useState(3);
  const [showGuides, setShowGuides] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(true);

  // Drag offset in px
  const [offset, setOffset] = useState({ x: 0, y: -24 });
  const dragState = useRef<{ active: boolean; startX: number; startY: number; baseX: number; baseY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidthPx, setStageWidthPx] = useState(720);

  // Apply initial config whenever opened
  useEffect(() => {
    if (!open) return;
    if (initialConfig) {
      setLayoutCount(initialConfig.count);
      setFinishId(initialConfig.finish);
      setSizeId(initialConfig.size);
      setMatId(initialConfig.mat);
      setArtworkIds([
        initialConfig.artworkIds[0] ?? CATALOG[0].id,
        initialConfig.artworkIds[1] ?? CATALOG[1].id,
        initialConfig.artworkIds[2] ?? CATALOG[3].id,
      ]);
    }
    setOffset({ x: 0, y: -20 });
    setCameraError(null);
  }, [open, initialConfig]);

  // Measure live stage width for accurate inch-to-pixel calibration
  useEffect(() => {
    if (!open || !stageRef.current) return;
    const node = stageRef.current;
    const updateWidth = () => {
      setStageWidthPx(Math.max(300, node.getBoundingClientRect().width));
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(node);
    return () => ro.disconnect();
  }, [open]);

  // Cleanup camera stream on close or unmount
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (!open) {
      stopCamera();
      setSourceMode('room');
    }
    return () => stopCamera();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const startCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        isBn
          ? 'এই ব্রাউজারে লাইভ ক্যামেরা সমর্থিত নয়। অনুগ্রহ করে দেয়ালের ছবি আপলোড করুন।'
          : 'Live camera is unavailable in this browser. Upload a wall photo or use the calibrated room view.'
      );
      setSourceMode('room');
      return;
    }

    setCameraStarting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setSourceMode('camera');
      // Attach after state update paints video element
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 40);
    } catch {
      setCameraError(
        isBn
          ? 'ক্যামেরা অ্যাক্সেস পাওয়া যায়নি। আপনার দেয়ালের ছবি আপলোড করে সঠিক মাপ দেখুন।'
          : 'Camera permission was blocked or unavailable. Upload a photo of your wall to calibrate exact sizing.'
      );
      setSourceMode('room');
    } finally {
      setCameraStarting(false);
    }
  };

  const handleUploadWallPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    stopCamera();
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedWallUrl(reader.result);
        setSourceMode('photo');
        setCameraError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: offset.x,
      baseY: offset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    setOffset({
      x: Math.max(-360, Math.min(360, dragState.current.baseX + dx)),
      y: Math.max(-240, Math.min(200, dragState.current.baseY + dy)),
    });
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    dragState.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const activeFinish = FRAME_FINISHES.find((f) => f.id === finishId) ?? FRAME_FINISHES[0];
  const activeBackdrop =
    STUDIO_BACKDROPS.find((b) => b.id === studioBackdrop) ?? STUDIO_BACKDROPS[1];

  const dims = SIZE_INCHES[sizeId];
  const pxPerInch = stageWidthPx / wallWidthInches;
  // Clamp gracefully so frames remain visually inspectable on tiny/wide screens
  const frameWidthPx = Math.max(46, Math.round(dims.w * pxPerInch));
  const frameHeightPx = Math.max(69, Math.round(dims.h * pxPerInch));
  const gapPx = layoutCount > 1 ? Math.max(6, Math.round(gapInches * pxPerInch)) : 0;

  const totalSpanInches = layoutCount * dims.w + (layoutCount - 1) * gapInches;
  const totalSpanCm = Math.round(totalSpanInches * 2.54);
  const singleWidthCm = Math.round(dims.w * 2.54);
  const singleHeightCm = Math.round(dims.h * 2.54);
  const gapCm = Math.round(gapInches * 2.54 * 10) / 10;

  const activeWorks = useMemo(() => {
    const ids = layoutCount === 1 ? [artworkIds[0]] : layoutCount === 2 ? artworkIds.slice(0, 2) : artworkIds;
    return ids.map((id) => CATALOG.find((c) => c.id === id) ?? CATALOG[0]);
  }, [artworkIds, layoutCount]);

  const totalPrice = useMemo(() => {
    const subtotal = activeWorks.reduce(
      (sum, art) => sum + computeArtworkPrice(art.basePrice, sizeId),
      0
    );
    const rate = layoutCount === 2 ? 0.05 : layoutCount === 3 ? 0.1 : 0;
    return {
      subtotal,
      rate,
      discount: Math.round(subtotal * rate),
      final: Math.round(subtotal * (1 - rate)),
    };
  }, [activeWorks, sizeId, layoutCount]);

  const handleAddSet = () => {
    const ts = Date.now();
    const items: CartItem[] = activeWorks.map((art, i) => ({
      key: `ar-${art.id}-${finishId}-${sizeId}-${matId}-${i}-${ts}`,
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
    onAddToBag(items);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050507]/96 backdrop-blur-md flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Augmented Reality Wall Size Visualizer"
    >
      {/* Top Bar */}
      <div className="h-16 px-4 sm:px-6 bg-[#0a0a0d] border-b border-[#d4af37]/20 flex items-center justify-between gap-4 shrink-0">
        <div className="min-w-0">
          <p className={`text-[10px] tracking-[0.18em] uppercase text-[#d4af37] ${isBn ? 'font-bn tracking-[0.04em] normal-case' : ''}`}>
            {isBn ? 'অগমেন্টেড রিয়েলিটি সাইজ গাইড' : 'AR Wall Scale & Spacing'}
          </p>
          <h2 className={`text-[#f5f0e8] leading-tight truncate ${isBn ? 'font-bn text-[17px] font-semibold' : 'font-display text-[23px] font-medium'}`}>
            {isBn ? 'ক্যামেরায় ফ্রেমের আসল মাপ দেখুন' : 'Live Wall Size Visualizer'}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowGuides((g) => !g)}
            className={`px-3 py-2 text-[11px] rounded-sm border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              showGuides
                ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b]'
                : 'border-white/[0.12] text-[#b9b2a4] hover:text-[#f5f0e8]'
            }`}
          >
            <Grid3x3 className="w-3.5 h-3.5" />
            <span className={`hidden sm:inline ${isBn ? 'font-bn' : ''}`}>
              {isBn ? 'মাপের লাইন' : 'Guides'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setControlsOpen((c) => !c)}
            className="lg:hidden px-3 py-2 text-[11px] rounded-sm border border-white/[0.12] text-[#e6dfd3] cursor-pointer"
          >
            {controlsOpen ? (isBn ? 'লুকান' : 'Hide') : (isBn ? 'নিয়ন্ত্রণ' : 'Controls')}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AR size visualizer"
            className="w-9 h-9 rounded-sm border border-white/[0.12] text-[#f5f0e8] hover:border-[#d4af37] hover:text-[#d4af37] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split Viewport */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Live AR Stage */}
        <div
          ref={stageRef}
          className={`relative flex-1 min-h-[340px] overflow-hidden select-none flex items-center justify-center ${
            sourceMode === 'room' ? activeBackdrop.className : 'bg-black'
          }`}
        >
          {/* Live Camera Stream */}
          {sourceMode === 'camera' && (
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Uploaded Wall Photo */}
          {sourceMode === 'photo' && uploadedWallUrl && (
            <img
              src={uploadedWallUrl}
              alt="Uploaded wall background for frame scale preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Subtle Eye-Level & Calibration Grid Overlay */}
          {showGuides && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {/* Subtle vertical wall rule grid (1 ft intervals) */}
              <div
                className="w-full h-full opacity-[0.14]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(212,175,55,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.35) 1px, transparent 1px)',
                  backgroundSize: `${Math.max(24, pxPerInch * 12)}px ${Math.max(24, pxPerInch * 12)}px`,
                }}
              />
              {/* Eye-level horizontal line */}
              <div className="absolute inset-x-0 top-[46%] border-t border-dashed border-[#d4af37]/50 flex justify-end pr-4">
                <span className=" -mt-5 text-[10px] tracking-[0.1em] uppercase text-[#e5c76b] bg-black/65 px-2 py-0.5 rounded-sm">
                  {isBn ? 'আই-লেভেল ৫৭"' : 'Eye Level · 57" / 145 cm'}
                </span>
              </div>
              {/* Subtle floor reference ruler at bottom */}
              <div className="absolute bottom-3 inset-x-6 flex items-center justify-between text-[10px] text-[#e5c76b]/90 tabular-nums">
                <span className="bg-black/60 px-2 py-0.5 rounded-sm">0 ft</span>
                <span className="h-[1px] flex-1 mx-2 bg-[#d4af37]/45" />
                <span className="bg-black/60 px-2 py-0.5 rounded-sm">
                  {isBn ? 'দৃশ্যমান দেয়াল:' : 'Visible Wall:'} {(wallWidthInches / 12).toFixed(1)} ft ({Math.round(wallWidthInches * 2.54)} cm)
                </span>
              </div>
            </div>
          )}

          {/* Top Left Camera / Photo Source Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto bg-black/65 backdrop-blur-md p-1 rounded-sm border border-white/[0.14]">
              <button
                type="button"
                onClick={sourceMode === 'camera' ? () => { stopCamera(); setSourceMode('room'); } : startCamera}
                disabled={cameraStarting}
                className={`px-3 py-1.5 text-[11px] rounded-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  sourceMode === 'camera'
                    ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                    : 'text-[#e6dfd3] hover:text-[#e5c76b]'
                }`}
              >
                {sourceMode === 'camera' ? (
                  <CameraOff className="w-3.5 h-3.5" />
                ) : (
                  <Camera className="w-3.5 h-3.5" />
                )}
                <span className={isBn ? 'font-bn' : ''}>
                  {cameraStarting
                    ? isBn
                      ? 'চালু হচ্ছে...'
                      : 'Starting...'
                    : sourceMode === 'camera'
                    ? isBn
                      ? 'ক্যামেরা বন্ধ'
                      : 'Stop Camera'
                    : isBn
                    ? 'লাইভ ক্যামেরা'
                    : 'Live Camera'}
                </span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadWallPhoto}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`px-3 py-1.5 text-[11px] rounded-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  sourceMode === 'photo'
                    ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                    : 'text-[#e6dfd3] hover:text-[#e5c76b]'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span className={isBn ? 'font-bn' : ''}>
                  {isBn ? 'দেয়ালের ছবি' : 'Wall Photo'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setSourceMode('room');
                }}
                className={`px-3 py-1.5 text-[11px] rounded-sm transition-colors cursor-pointer ${
                  sourceMode === 'room'
                    ? 'bg-[#d4af37] text-[#09090b] font-semibold'
                    : 'text-[#e6dfd3] hover:text-[#e5c76b]'
                }`}
              >
                <span className={isBn ? 'font-bn' : ''}>
                  {isBn ? 'স্টুডিও ওয়াল' : 'Studio Wall'}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOffset({ x: 0, y: -20 })}
              className="pointer-events-auto px-2.5 py-1.5 text-[11px] rounded-sm bg-black/65 backdrop-blur-md border border-white/[0.14] text-[#e6dfd3] hover:text-[#e5c76b] inline-flex items-center gap-1 cursor-pointer"
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isBn ? 'মাঝে আনুন' : 'Center'}</span>
            </button>
          </div>

          {/* Camera Error Banner */}
          {cameraError && (
            <div className="absolute top-16 left-4 right-4 z-30 max-w-[440px] px-3.5 py-2.5 bg-[#19140a]/95 border border-[#d4af37]/45 text-[12px] text-[#f3dfb0] rounded-sm">
              {cameraError}
            </div>
          )}

          {/* Draggable Exact-Scale Framed Cluster */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            }}
            className="relative z-10 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none"
          >
            {/* Total span dimension callout above cluster */}
            {showGuides && (
              <div className="mb-3 w-full flex flex-col items-center">
                <div className="px-2.5 py-0.5 rounded-sm bg-black/75 border border-[#d4af37]/45 text-[11px] text-[#e5c76b] tabular-nums whitespace-nowrap">
                  {isBn ? 'মোট প্রস্থ' : 'Total Span'}: {totalSpanInches}&quot; ({totalSpanCm} cm)
                </div>
                <div className="mt-1 w-full flex items-center">
                  <span className="w-[1px] h-2 bg-[#d4af37]" />
                  <span className="flex-1 h-[1px] bg-[#d4af37]" />
                  <span className="w-[1px] h-2 bg-[#d4af37]" />
                </div>
              </div>
            )}

            {/* Frames Row */}
            <div className="flex items-center" style={{ gap: `${gapPx}px` }}>
              {activeWorks.map((art, idx) => (
                <div key={`${art.id}-${idx}`} className="relative flex items-center">
                  {/* Single Frame Rendered at Calibrated Aspect Ratio */}
                  <div
                    className="relative transition-all duration-200 shadow-[0_26px_54px_-10px_rgba(0,0,0,0.75)]"
                    style={{
                      width: `${frameWidthPx}px`,
                      height: `${frameHeightPx}px`,
                      backgroundColor: activeFinish.borderHex,
                      padding: `${Math.max(4, Math.round(frameWidthPx * 0.055))}px`,
                      boxShadow: `inset 0 1px 0 ${activeFinish.accentHex}, 0 26px 54px -10px rgba(0,0,0,0.78)`,
                    }}
                  >
                    <div
                      className={`w-full h-full overflow-hidden relative ${
                        matId === 'bleed' ? 'bg-transparent' : 'bg-[#f1ece2]'
                      }`}
                      style={{
                        padding:
                          matId === 'wide'
                            ? `${Math.max(4, Math.round(frameWidthPx * 0.09))}px`
                            : matId === 'slim'
                            ? `${Math.max(2, Math.round(frameWidthPx * 0.045))}px`
                            : '0px',
                      }}
                    >
                      {art.image ? (
                        <img
                          src={art.image}
                          alt={art.title}
                          draggable={false}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      ) : art.svgVariant ? (
                        <ArtworkSvg variant={art.svgVariant} className="pointer-events-none" />
                      ) : null}
                      <div
                        aria-hidden="true"
                        className="glass-reflection pointer-events-none absolute inset-0 opacity-60"
                      />
                    </div>
                  </div>

                  {/* Live Gap Spacing Marker */}
                  {showGuides && idx < activeWorks.length - 1 && (
                    <div
                      className="absolute left-full top-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                      style={{ width: `${gapPx}px` }}
                    >
                      <span className="text-[9px] text-[#e5c76b] bg-black/80 px-1 rounded-[2px] tabular-nums whitespace-nowrap -mt-5">
                        {gapInches}&quot;
                      </span>
                      <span className="w-full h-[1px] bg-[#d4af37]/80" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Single frame height readout */}
            {showGuides && (
              <div className="mt-2.5 flex items-center gap-2 text-[10px] text-[#f5f0e8] bg-black/75 border border-white/[0.15] px-2.5 py-0.5 rounded-sm tabular-nums whitespace-nowrap">
                <Ruler className="w-3 h-3 text-[#d4af37]" />
                <span>
                  {dims.w}&quot; × {dims.h}&quot; ({singleWidthCm} × {singleHeightCm} cm)
                </span>
                {layoutCount > 1 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {isBn ? 'ফাঁকা' : 'Gap'} {gapInches}&quot; ({gapCm} cm)
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Drag Hint */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-1.5 text-[11px] text-[#e6dfd3]/85 bg-black/55 backdrop-blur-sm px-3 py-1 rounded-sm whitespace-nowrap">
            <Move className="w-3 h-3 text-[#d4af37]" />
            <span className={isBn ? 'font-bn' : ''}>
              {isBn ? 'ফ্রেমটি ড্র্যাগ করে দেয়ালে বসান' : 'Drag frames to position on your wall'}
            </span>
          </div>
        </div>

        {/* Right Calibration & Specification Rail */}
        {controlsOpen && (
          <aside className="w-full lg:w-[340px] max-h-[44vh] lg:max-h-none bg-[#0c0c0f] border-t lg:border-t-0 lg:border-l border-white/[0.1] flex flex-col shrink-0 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Studio wall tone picker (when in room mode) */}
              {sourceMode === 'room' && (
                <div>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                    {isBn ? 'দেয়ালের রঙ' : 'Studio Wall Tone'}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {STUDIO_BACKDROPS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setStudioBackdrop(b.id)}
                        className={`py-2 px-1.5 text-[11px] rounded-sm border transition-colors whitespace-nowrap truncate cursor-pointer ${
                          studioBackdrop === b.id
                            ? 'border-[#d4af37] bg-[#1a1813] text-[#e5c76b]'
                            : 'border-white/[0.08] bg-[#141418] text-[#b9b2a4]'
                        }`}
                      >
                        {isBn ? b.labelBn : b.labelEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Wall Width Calibration Slider */}
              <div>
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="uppercase tracking-[0.1em] text-[#a8a296]">
                    {isBn ? 'দেয়ালের প্রস্থ ক্যালিব্রেশন' : 'Wall Width Calibration'}
                  </span>
                  <span className="text-[#e5c76b] tabular-nums font-medium">
                    {(wallWidthInches / 12).toFixed(1)} ft
                  </span>
                </div>
                <input
                  type="range"
                  min={48}
                  max={144}
                  step={6}
                  value={wallWidthInches}
                  onChange={(e) => setWallWidthInches(Number(e.target.value))}
                  aria-label="Visible wall width in inches"
                  className="w-full accent-[#d4af37] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#7e786e] tabular-nums">
                  <span>4 ft (close)</span>
                  <span>8 ft (sofa)</span>
                  <span>12 ft (room)</span>
                </div>
              </div>

              {/* Layout Count */}
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {isBn ? 'ফ্রেম বিন্যাস' : 'Wall Layout'}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setLayoutCount(cnt)}
                      className={`py-2 text-[12px] rounded-sm border transition-colors cursor-pointer ${
                        layoutCount === cnt
                          ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b] font-semibold'
                          : 'border-white/[0.08] bg-[#141418] text-[#b9b2a4]'
                      }`}
                    >
                      {cnt} {cnt === 1 ? 'Frame' : 'Set'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gap Spacing Slider (for 2 & 3 frames) */}
              {layoutCount > 1 && (
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="uppercase tracking-[0.1em] text-[#a8a296]">
                      {isBn ? 'ফ্রেমের মধ্যবর্তী দূরত্ব' : 'Frame Spacing Gap'}
                    </span>
                    <span className="text-[#e5c76b] tabular-nums font-medium">
                      {gapInches}&quot; ({gapCm} cm)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={gapInches}
                    onChange={(e) => setGapInches(Number(e.target.value))}
                    aria-label="Spacing between frames in inches"
                    className="w-full accent-[#d4af37] cursor-pointer"
                  />
                </div>
              )}

              {/* Size Selector */}
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {isBn ? 'প্রতিটি ফ্রেমের সাইজ' : 'Frame Dimensions'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SIZE_OPTIONS.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`py-2 px-2.5 rounded-sm border text-[12px] tabular-nums transition-colors cursor-pointer ${
                        sizeId === size.id
                          ? 'border-[#d4af37] bg-[#1a1813] text-[#e5c76b] font-medium'
                          : 'border-white/[0.08] bg-[#141418] text-[#b9b2a4]'
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Selector */}
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {isBn ? 'কাঠের ফ্রেম ফিনিশ' : 'Wood Finish'}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {FRAME_FINISHES.map((finish) => (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setFinishId(finish.id)}
                      className={`p-2 rounded-sm border flex items-center gap-2 text-[11px] transition-colors cursor-pointer ${
                        finishId === finish.id
                          ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                          : 'border-white/[0.08] bg-[#141418] text-[#a8a296]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: finish.swatch }}
                      />
                      <span className="truncate">{finish.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mat Border */}
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2">
                  {isBn ? 'বর্ডার স্টাইল' : 'Mat Style'}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {MAT_STYLES.map((mat) => (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => setMatId(mat.id)}
                      className={`py-2 px-1.5 text-[11px] rounded-sm border transition-colors whitespace-nowrap truncate cursor-pointer ${
                        matId === mat.id
                          ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b]'
                          : 'border-white/[0.08] bg-[#141418] text-[#b9b2a4]'
                      }`}
                    >
                      {mat.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setWallWidthInches(96);
                  setGapInches(3);
                  setOffset({ x: 0, y: -20 });
                }}
                className="w-full py-2 text-[11px] text-[#a8a296] hover:text-[#f5f0e8] inline-flex items-center justify-center gap-1.5 border border-white/[0.08] rounded-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isBn ? 'স্কেল রিসেট করুন' : 'Reset Calibration'}</span>
              </button>
            </div>

            {/* Bottom Add to Bag Summary */}
            <div className="p-5 border-t border-white/[0.08] bg-[#0a0a0d] shrink-0 space-y-2.5">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] text-[#a8a296]">
                  {layoutCount === 1
                    ? isBn
                      ? 'একক ফ্রেম মূল্য'
                      : 'Single Frame'
                    : `${layoutCount}-Frame Set ${
                        totalPrice.rate > 0 ? `(${Math.round(totalPrice.rate * 100)}% off)` : ''
                      }`}
                </span>
                <span className="font-display text-[26px] text-[#e5c76b] tabular-nums leading-none">
                  {formatTaka(totalPrice.final)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAddSet}
                className="btn-gold w-full py-3 rounded-sm text-[12px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className={isBn ? 'font-bn' : ''}>
                  {isBn
                    ? `এই মাপটি ব্যাগে যোগ করুন`
                    : `Add ${layoutCount === 1 ? 'Frame' : `${layoutCount}-Piece Set`} to Bag`}
                </span>
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
