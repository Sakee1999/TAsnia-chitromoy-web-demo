import {
  ArrowLeft,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  BUNDLE_TIERS,
  FRAME_FINISHES,
  GIFT_OCCASION_PRESETS,
  GIFT_WRAP_FEE,
  GIFT_WRAP_STYLES,
  MAT_STYLES,
  SIZE_OPTIONS,
  STORE_CONTACT,
  formatTaka,
  formatTakaCompact,
  getBundleDiscountInfo,
} from '../data/catalog';
import { Locale, Translations } from '../data/i18n';
import {
  CartItem,
  GiftOccasionId,
  GiftOptions,
  GiftWrapStyleId,
  OrderRecord,
} from '../types/store';
import { ArtworkSvg } from './ArtworkSvg';

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  locale: Locale;
  t: Translations['bag'];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  onTrackOrder: (orderId: string) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

const DEFAULT_GIFT: GiftOptions = {
  enabled: false,
  wrapStyle: 'obsidian-gold',
  occasion: 'housewarming',
  recipientName: '',
  senderName: '',
  message:
    'May your new home always be filled with warmth, calm light, and lasting joy.',
  hidePricesOnSlip: true,
};

export function BagDrawer({
  open,
  items,
  locale,
  t,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}: BagDrawerProps) {
  const isBn = locale === 'bn';
  const [step, setStep] = useState<DrawerStep>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [gift, setGift] = useState<GiftOptions>(DEFAULT_GIFT);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Dhaka');
  const [zone, setZone] = useState<'inside-dhaka' | 'outside-dhaka'>('inside-dhaka');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'card'>('cod');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep('bag');
      setFormError(null);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalUnits = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const tierInfo = getBundleDiscountInfo(totalUnits);
  const discount = Math.round(subtotal * tierInfo.rate);
  const giftFee = items.length > 0 && gift.enabled ? GIFT_WRAP_FEE : 0;
  const afterDiscount = subtotal - discount + giftFee;
  const qualifiesFreeShip = afterDiscount >= STORE_CONTACT.freeShippingThreshold;
  const shipping =
    items.length === 0
      ? 0
      : qualifiesFreeShip
      ? 0
      : zone === 'inside-dhaka'
      ? STORE_CONTACT.insideDhakaShipping
      : STORE_CONTACT.outsideDhakaShipping;
  const total = afterDiscount + shipping;
  const maxTierUnits = BUNDLE_TIERS[BUNDLE_TIERS.length - 1].minUnits;
  const progressPercent = Math.min(100, (totalUnits / maxTierUnits) * 100);

  const activeWrap =
    GIFT_WRAP_STYLES.find((w) => w.id === gift.wrapStyle) ?? GIFT_WRAP_STYLES[0];

  const handleSelectOccasion = (occasionId: GiftOccasionId) => {
    const preset = GIFT_OCCASION_PRESETS.find((p) => p.id === occasionId);
    setGift((prev) => ({
      ...prev,
      occasion: occasionId,
      message:
        occasionId === 'custom'
          ? ''
          : isBn
          ? preset?.msgBn ?? ''
          : preset?.msgEn ?? '',
    }));
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError(
        isBn
          ? 'অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং ডেলিভারি ঠিকানা লিখুন।'
          : 'Please enter your name, phone number, and delivery address.'
      );
      return;
    }
    setFormError(null);

    const newOrderId = `CH-${Math.floor(8100 + Math.random() * 1899)}`;
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newOrder: OrderRecord = {
      orderId: newOrderId,
      placedAt: today,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim() || (zone === 'inside-dhaka' ? 'Dhaka' : 'Outside Dhaka'),
      zone,
      address: address.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      discount,
      giftFee: gift.enabled ? GIFT_WRAP_FEE : 0,
      gift: gift.enabled ? { ...gift } : undefined,
      shipping,
      total,
      statusStep: 0,
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    setStep('confirmed');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setGift(DEFAULT_GIFT);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[476px] h-full bg-[#0b0b0e] border-l border-[#d4af37]/20 flex flex-col shadow-[-24px_0_70px_rgba(0,0,0,0.85)]"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1 text-[#a8a296] hover:text-[#f5f0e8] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2
              className={`text-[24px] text-[#f5f0e8] leading-none ${
                isBn ? 'font-bn font-semibold text-[20px]' : 'font-display text-[26px]'
              }`}
            >
              {step === 'bag'
                ? `${t.title} (${totalUnits})`
                : step === 'checkout'
                ? t.checkoutTitle
                : t.confirmedTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-1.5 text-[#a8a296] hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bag View */}
        {step === 'bag' && (
          <>
            {/* Tiered Bundle Discount Progress (2 -> 5%, 3 -> 10%, 5 -> 15%) */}
            <div className="px-6 py-3.5 bg-[#12100b] border-b border-[#d4af37]/15 shrink-0">
              <div className="flex items-center justify-between gap-2 text-[12px] mb-2">
                <span className={`text-[#e8d9b5] ${isBn ? 'font-bn' : ''}`}>
                  {tierInfo.activeTier
                    ? `${isBn ? tierInfo.activeTier.labelBn : tierInfo.activeTier.labelEn} — ${t.tierUnlocked}`
                    : `Add ${tierInfo.unitsToNext} ${t.nextTierHint} 5% off`}
                </span>
                {tierInfo.activeTier && tierInfo.nextTier && (
                  <span className="text-[11px] text-[#c9b270] tabular-nums shrink-0">
                    +{tierInfo.unitsToNext} → {Math.round(tierInfo.nextTier.rate * 100)}%
                  </span>
                )}
              </div>

              <div className="relative h-[4px] w-full bg-white/[0.1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#d4af37] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-2 grid grid-cols-3 gap-1 text-[10px] tracking-[0.04em]">
                {BUNDLE_TIERS.map((tier) => {
                  const unlocked = totalUnits >= tier.minUnits;
                  return (
                    <div
                      key={tier.minUnits}
                      className={`tabular-nums ${
                        unlocked ? 'text-[#e5c76b] font-semibold' : 'text-[#7e786e]'
                      } ${
                        tier.minUnits === 3
                          ? 'text-center'
                          : tier.minUnits === 5
                          ? 'text-right'
                          : 'text-left'
                      }`}
                    >
                      {tier.minUnits} frames · {Math.round(tier.rate * 100)}% off
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Items + Gift Studio */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-[#d4af37]/70 mb-4" />
                  <p
                    className={`text-[24px] text-[#f5f0e8] ${
                      isBn ? 'font-bn font-semibold' : 'font-display text-[26px]'
                    }`}
                  >
                    {t.emptyTitle}
                  </p>
                  <p
                    className={`mt-2 text-[14px] text-[#a8a296] max-w-[30ch] ${
                      isBn ? 'font-bn' : ''
                    }`}
                  >
                    {t.emptyBody}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className={`btn-gold mt-6 px-6 py-3 text-[12px] font-semibold tracking-[0.06em] rounded-sm cursor-pointer ${
                      isBn ? 'font-bn' : ''
                    }`}
                  >
                    {t.exploreBtn}
                  </button>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <ul className="divide-y divide-white/[0.07]">
                    {items.map((item) => {
                      const finishName =
                        FRAME_FINISHES.find((f) => f.id === item.finish)?.name ?? item.finish;
                      const sizeLabel =
                        SIZE_OPTIONS.find((s) => s.id === item.size)?.label ?? item.size;
                      const matLabel =
                        MAT_STYLES.find((m) => m.id === item.mat)?.label ?? item.mat;
                      return (
                        <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                          <div className="w-20 h-16 rounded-sm overflow-hidden bg-[#141418] border border-white/[0.1] shrink-0">
                            {item.customImageUrl || item.image ? (
                              <img
                                src={item.customImageUrl ?? item.image}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            ) : item.svgVariant ? (
                              <ArtworkSvg variant={item.svgVariant} />
                            ) : null}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[14px] font-medium text-[#f5f0e8] truncate">
                                {item.title}
                              </p>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remove ${item.title}`}
                                className="p-1 text-[#7f7a70] hover:text-[#e5c76b] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-[11px] text-[#9c968b] mt-0.5">
                              {finishName} · {sizeLabel} · {matLabel}
                            </p>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center border border-white/[0.12] rounded-sm">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="w-7 h-7 flex items-center justify-center text-[#c7c1b6] hover:text-[#f5f0e8] cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-6 text-center text-[12px] tabular-nums text-[#f5f0e8]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, 1)}
                                  aria-label="Increase quantity"
                                  className="w-7 h-7 flex items-center justify-center text-[#c7c1b6] hover:text-[#f5f0e8] cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="text-[13px] font-medium text-[#e5c76b] tabular-nums">
                                {formatTaka(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Luxury Gold-Foil Gift Wrapping & Personalized Card */}
                  <div className="border border-[#d4af37]/25 bg-[#100f0c] rounded-sm overflow-hidden">
                    <label className="flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer select-none hover:bg-[#16140f] transition-colors">
                      <div className="flex items-center gap-3 min-w-0">
                        <Gift className="w-4 h-4 text-[#d4af37] shrink-0" />
                        <div className="min-w-0">
                          <p
                            className={`text-[13px] font-medium text-[#f5f0e8] leading-snug ${
                              isBn ? 'font-bn' : ''
                            }`}
                          >
                            {isBn
                              ? 'গোল্ড-ফয়েল গিফট র‍্যাপিং ও গ্রিটিং কার্ড'
                              : 'Gold-Foil Gift Wrap & Greeting Card'}
                          </p>
                          <p
                            className={`text-[11px] text-[#9c968b] truncate ${
                              isBn ? 'font-bn' : ''
                            }`}
                          >
                            {isBn
                              ? 'হাতে লেখা শুভেচ্ছা কার্ড সহ সারা দেশে উপহার ডেলিভারি'
                              : 'Wax-sealed card · Double-armored for Bangladesh delivery'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-[12px] text-[#e5c76b] font-medium tabular-nums">
                          +{formatTakaCompact(GIFT_WRAP_FEE)}
                        </span>
                        <input
                          type="checkbox"
                          checked={gift.enabled}
                          onChange={(e) =>
                            setGift((prev) => ({
                              ...prev,
                              enabled: e.target.checked,
                              message:
                                prev.message ||
                                (isBn
                                  ? GIFT_OCCASION_PRESETS[0].msgBn
                                  : GIFT_OCCASION_PRESETS[0].msgEn),
                            }))
                          }
                          className="w-4 h-4 accent-[#d4af37] cursor-pointer"
                        />
                      </div>
                    </label>

                    {gift.enabled && (
                      <div className="px-4 pb-4 pt-3 border-t border-[#d4af37]/15 space-y-4">
                        {/* Wrap Style Swatches */}
                        <div>
                          <p
                            className={`text-[10px] tracking-[0.14em] uppercase text-[#a8a296] mb-2 ${
                              isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                            }`}
                          >
                            {isBn ? 'র‍্যাপিং ও রিবনের রঙ' : 'Foil Wrap & Ribbon'}
                          </p>
                          <div className="grid grid-cols-3 gap-2">
                            {GIFT_WRAP_STYLES.map((style) => {
                              const selected = gift.wrapStyle === style.id;
                              return (
                                <button
                                  key={style.id}
                                  type="button"
                                  onClick={() =>
                                    setGift((prev) => ({
                                      ...prev,
                                      wrapStyle: style.id as GiftWrapStyleId,
                                    }))
                                  }
                                  className={`p-2 rounded-sm border text-left transition-colors cursor-pointer ${
                                    selected
                                      ? 'border-[#d4af37] bg-[#1a1813]'
                                      : 'border-white/[0.1] bg-[#141418] hover:border-white/25'
                                  }`}
                                >
                                  <div
                                    className="w-full h-5 rounded-[2px] mb-1.5 relative overflow-hidden border border-white/15"
                                    style={{ backgroundColor: style.paperBg }}
                                  >
                                    <span
                                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px]"
                                      style={{ backgroundColor: style.ribbonHex }}
                                    />
                                    <span
                                      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px]"
                                      style={{ backgroundColor: style.ribbonHex }}
                                    />
                                  </div>
                                  <span
                                    className={`block text-[10px] text-[#e6dfd3] truncate ${
                                      isBn ? 'font-bn' : ''
                                    }`}
                                  >
                                    {isBn ? style.nameBn : style.nameEn.split(' & ')[0]}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Occasion presets */}
                        <div>
                          <p
                            className={`text-[10px] tracking-[0.14em] uppercase text-[#a8a296] mb-2 ${
                              isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                            }`}
                          >
                            {isBn ? 'উপলক্ষ নির্বাচন করুন' : 'Occasion Message Preset'}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {GIFT_OCCASION_PRESETS.map((preset) => (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => handleSelectOccasion(preset.id)}
                                className={`px-2.5 py-1 text-[11px] rounded-sm border transition-colors cursor-pointer ${
                                  isBn ? 'font-bn' : ''
                                } ${
                                  gift.occasion === preset.id
                                    ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b]'
                                    : 'border-white/[0.1] bg-[#141418] text-[#a8a296] hover:text-[#f5f0e8]'
                                }`}
                              >
                                {isBn ? preset.labelBn : preset.labelEn}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Recipient & Sender */}
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            value={gift.recipientName}
                            onChange={(e) =>
                              setGift((prev) => ({ ...prev, recipientName: e.target.value }))
                            }
                            placeholder={isBn ? 'প্রাপকের নাম (To)' : 'To: Recipient Name'}
                            aria-label="Gift recipient name"
                            className={`h-9 px-2.5 bg-[#141418] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[12px] text-[#f5f0e8] placeholder:text-[#7f7a70] outline-none ${
                              isBn ? 'font-bn' : ''
                            }`}
                          />
                          <input
                            type="text"
                            value={gift.senderName}
                            onChange={(e) =>
                              setGift((prev) => ({ ...prev, senderName: e.target.value }))
                            }
                            placeholder={isBn ? 'প্রেরকের নাম (From)' : 'From: Your Name'}
                            aria-label="Gift sender name"
                            className={`h-9 px-2.5 bg-[#141418] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[12px] text-[#f5f0e8] placeholder:text-[#7f7a70] outline-none ${
                              isBn ? 'font-bn' : ''
                            }`}
                          />
                        </div>

                        {/* Custom message */}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span
                              className={`text-[10px] tracking-[0.1em] uppercase text-[#a8a296] ${
                                isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                              }`}
                            >
                              {isBn ? 'কার্ডের শুভেচ্ছা বার্তা' : 'Personalized Card Note'}
                            </span>
                            <span className="text-[10px] text-[#7e786e] tabular-nums">
                              {gift.message.length}/180
                            </span>
                          </div>
                          <textarea
                            rows={3}
                            maxLength={180}
                            value={gift.message}
                            onChange={(e) =>
                              setGift((prev) => ({ ...prev, message: e.target.value }))
                            }
                            placeholder={
                              isBn
                                ? 'আপনার নিজের শুভেচ্ছা বার্তা লিখুন...'
                                : 'Write your personal note for the foil-stamped card...'
                            }
                            className={`w-full p-2.5 bg-[#141418] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[12px] text-[#f5f0e8] placeholder:text-[#7f7a70] outline-none resize-none ${
                              isBn ? 'font-bn' : ''
                            }`}
                          />
                        </div>

                        {/* Live Wax-Sealed Greeting Card Preview */}
                        <div
                          className="p-4 rounded-sm border relative overflow-hidden"
                          style={{
                            backgroundColor: activeWrap.paperBg,
                            borderColor: activeWrap.ribbonHex,
                            color: activeWrap.cardText,
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-1.5 border pointer-events-none opacity-45"
                            style={{ borderColor: activeWrap.ribbonHex }}
                          />
                          <div className="relative z-10 text-center space-y-1.5 px-2">
                            <p
                              className="text-[9px] tracking-[0.22em] uppercase"
                              style={{ color: activeWrap.cardAccent }}
                            >
                              CHITROMOY · {isBn ? 'গিফট কার্ড' : 'GIFT CARD'}
                            </p>
                            <p className="text-[12px] font-medium">
                              {isBn ? 'প্রিয়' : 'Dear'}{' '}
                              {gift.recipientName.trim() || (isBn ? 'প্রিয়জন' : 'Recipient')},
                            </p>
                            <p
                              className={`text-[12px] leading-[1.55] italic opacity-90 ${
                                isBn ? 'font-bn not-italic' : 'font-display text-[15px]'
                              }`}
                            >
                              &ldquo;
                              {gift.message.trim() ||
                                (isBn
                                  ? 'আপনার শুভেচ্ছা বার্তা এখানে প্রদর্শিত হবে।'
                                  : 'Your personal message will appear here.')}
                              &rdquo;
                            </p>
                            <p
                              className="text-[11px] pt-1"
                              style={{ color: activeWrap.cardAccent }}
                            >
                              — {gift.senderName.trim() || (isBn ? 'শুভেচ্ছান্তে' : 'With warm wishes')}
                            </p>
                          </div>
                        </div>

                        {/* Hide Prices option */}
                        <label className="flex items-center gap-2 text-[11px] text-[#c7c1b6] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={gift.hidePricesOnSlip}
                            onChange={(e) =>
                              setGift((prev) => ({
                                ...prev,
                                hidePricesOnSlip: e.target.checked,
                              }))
                            }
                            className="w-3.5 h-3.5 accent-[#d4af37] cursor-pointer"
                          />
                          <span className={isBn ? 'font-bn' : ''}>
                            {isBn
                              ? 'ডেলিভারি স্লিপে পণ্যের দাম গোপন রাখুন'
                              : 'Hide item prices on the recipient packing slip'}
                          </span>
                        </label>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0e0e11] space-y-2 shrink-0">
                <div className="flex justify-between text-[13px] text-[#a8a296]">
                  <span className={isBn ? 'font-bn' : ''}>{t.subtotal}</span>
                  <span className="tabular-nums text-[#f5f0e8]">{formatTaka(subtotal)}</span>
                </div>
                {discount > 0 && tierInfo.activeTier && (
                  <div className="flex justify-between text-[13px] text-[#e5c76b]">
                    <span className={isBn ? 'font-bn' : ''}>
                      {isBn ? tierInfo.activeTier.labelBn : tierInfo.activeTier.labelEn}
                    </span>
                    <span className="tabular-nums">− {formatTaka(discount)}</span>
                  </div>
                )}
                {giftFee > 0 && (
                  <div className="flex justify-between text-[13px] text-[#d7c598]">
                    <span className={isBn ? 'font-bn' : ''}>
                      {isBn ? 'গোল্ড-ফয়েল গিফট র‍্যাপিং' : 'Gold-Foil Gift Wrap & Card'}
                    </span>
                    <span className="tabular-nums">+ {formatTaka(giftFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[13px] text-[#a8a296]">
                  <span className={isBn ? 'font-bn' : ''}>{t.delivery}</span>
                  <span className="tabular-nums text-[#f5f0e8]">
                    {shipping === 0 ? t.complimentary : formatTaka(shipping)}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/[0.08] flex justify-between items-baseline">
                  <span className={`text-[14px] font-medium text-[#f5f0e8] ${isBn ? 'font-bn' : ''}`}>
                    {t.total}
                  </span>
                  <span className="font-display text-[28px] text-[#e5c76b] tabular-nums leading-none">
                    {formatTaka(total)}
                  </span>
                </div>
                <p className={`text-[11px] text-[#8d877c] ${isBn ? 'font-bn' : ''}`}>
                  {qualifiesFreeShip
                    ? t.freeShipUnlocked
                    : `${formatTakaCompact(STORE_CONTACT.freeShippingThreshold - afterDiscount)} ${t.freeShipHint}`}
                </p>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className={`btn-gold w-full py-3.5 mt-1 rounded-sm text-[13px] font-semibold tracking-[0.06em] cursor-pointer ${
                    isBn ? 'font-bn' : ''
                  }`}
                >
                  {t.checkoutBtn}
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout View */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {gift.enabled && (
                <div className="p-3 bg-[#12100b] border border-[#d4af37]/30 rounded-sm flex items-center justify-between gap-2 text-[12px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <Gift className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span className={`text-[#e8d9b5] truncate ${isBn ? 'font-bn' : ''}`}>
                      {isBn
                        ? `গিফট র‍্যাপ: ${activeWrap.nameBn}`
                        : `Gift Wrap: ${activeWrap.nameEn}`}
                      {gift.recipientName ? ` → ${gift.recipientName}` : ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    className="text-[11px] text-[#d4af37] hover:underline shrink-0 cursor-pointer"
                  >
                    {isBn ? 'এডিট' : 'Edit'}
                  </button>
                </div>
              )}

              <div>
                <label className="block text-[12px] text-[#a8a296] mb-1.5" htmlFor="chk-name">
                  {gift.enabled
                    ? isBn
                      ? 'প্রাপকের সম্পূর্ণ নাম *'
                      : 'Recipient Full Name *'
                    : isBn
                    ? 'আপনার সম্পূর্ণ নাম *'
                    : 'Full Name *'}
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Farhana Rahman"
                  className="w-full h-11 px-3.5 bg-[#121216] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[14px] text-[#f5f0e8] outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] text-[#a8a296] mb-1.5" htmlFor="chk-phone">
                  {isBn ? 'মোবাইল নম্বর *' : 'Mobile Number *'}
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full h-11 px-3.5 bg-[#121216] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[14px] text-[#f5f0e8] outline-none"
                />
              </div>

              <div>
                <p className="text-[12px] text-[#a8a296] mb-1.5">
                  {isBn ? 'ডেলিভারি জোন' : 'Delivery Zone'}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setZone('inside-dhaka')}
                    className={`py-2.5 px-3 rounded-sm border text-[12px] transition-colors cursor-pointer ${
                      zone === 'inside-dhaka'
                        ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                        : 'border-white/[0.1] bg-[#121216] text-[#a8a296]'
                    }`}
                  >
                    Inside Dhaka (৳70)
                  </button>
                  <button
                    type="button"
                    onClick={() => setZone('outside-dhaka')}
                    className={`py-2.5 px-3 rounded-sm border text-[12px] transition-colors cursor-pointer ${
                      zone === 'outside-dhaka'
                        ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                        : 'border-white/[0.1] bg-[#121216] text-[#a8a296]'
                    }`}
                  >
                    Outside Dhaka (৳130)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[12px] text-[#a8a296] mb-1.5" htmlFor="chk-city">
                  {isBn ? 'শহর / জেলা' : 'City / District'}
                </label>
                <input
                  id="chk-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Dhaka / Chattogram / Sylhet"
                  className="w-full h-11 px-3.5 bg-[#121216] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[14px] text-[#f5f0e8] outline-none"
                />
              </div>

              <div>
                <label className="block text-[12px] text-[#a8a296] mb-1.5" htmlFor="chk-address">
                  {isBn ? 'সম্পূর্ণ ডেলিভারি ঠিকানা *' : 'Full Delivery Address *'}
                </label>
                <textarea
                  id="chk-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block / Area"
                  className="w-full p-3.5 bg-[#121216] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[14px] text-[#f5f0e8] outline-none resize-none"
                />
              </div>

              <div>
                <p className="text-[12px] text-[#a8a296] mb-1.5">
                  {isBn ? 'পেমেন্ট পদ্ধতি' : 'Payment Method'}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cod', label: 'Cash on Delivery' },
                    { id: 'bkash', label: 'bKash' },
                    { id: 'card', label: 'Card' },
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as 'cod' | 'bkash' | 'card')}
                      className={`py-2.5 px-2 rounded-sm border text-[11px] font-medium transition-colors cursor-pointer ${
                        paymentMethod === pm.id
                          ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#e5c76b]'
                          : 'border-white/[0.1] bg-[#121216] text-[#a8a296]'
                      }`}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>
                {gift.enabled && (
                  <p className={`mt-2 text-[11px] text-[#9c968b] ${isBn ? 'font-bn' : ''}`}>
                    {isBn
                      ? 'উপহারের রিবন ও কার্ড সুরক্ষিত রাখতে এটি অতিরিক্ত প্রোটেক্টিভ বক্সে প্যাক করে পাঠানো হবে।'
                      : 'Gift-wrapped orders ship inside a double-walled outer carton so the gold-foil ribbon arrives spotless.'}
                  </p>
                )}
              </div>

              {formError && (
                <p className="text-[12px] text-amber-300 bg-amber-950/40 border border-amber-500/30 px-3 py-2 rounded-sm">
                  {formError}
                </p>
              )}
            </div>

            <div className="px-6 py-5 border-t border-white/[0.08] bg-[#0e0e11] shrink-0">
              <div className="flex justify-between items-baseline mb-3">
                <span className={`text-[13px] text-[#a8a296] ${isBn ? 'font-bn' : ''}`}>
                  {t.payableTotal}
                </span>
                <span className="font-display text-[28px] text-[#e5c76b] tabular-nums leading-none">
                  {formatTaka(total)}
                </span>
              </div>
              <button
                type="submit"
                className={`btn-gold w-full py-3.5 rounded-sm text-[13px] font-semibold tracking-[0.06em] cursor-pointer ${
                  isBn ? 'font-bn' : ''
                }`}
              >
                {t.confirmOrderBtn}
              </button>
            </div>
          </form>
        )}

        {/* Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-10 flex flex-col justify-center text-center">
            <CheckCircle2 className="w-11 h-11 text-[#d4af37] mx-auto mb-4" />
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#c9b270]">
              Commission Received
            </p>
            <h3 className="mt-2 font-display text-[32px] text-[#f5f0e8]">
              Thank You, {confirmedOrder.customerName}
            </h3>
            <p className="mt-2 text-[14px] text-[#a8a296]">
              Order <strong className="text-[#e5c76b] tabular-nums">#{confirmedOrder.orderId}</strong>{' '}
              confirmed — preparing for printing & solid wood framing at our Dhaka studio.
            </p>

            <div className="mt-6 p-4 bg-[#121216] border border-white/[0.08] rounded-sm text-left text-[13px] space-y-2">
              <div className="flex justify-between">
                <span className="text-[#9c968b]">Recipient</span>
                <span className="text-[#f5f0e8]">{confirmedOrder.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9c968b]">Delivery</span>
                <span className="text-[#f5f0e8] truncate max-w-[60%] text-right">
                  {confirmedOrder.address}
                </span>
              </div>
              {confirmedOrder.gift?.enabled && (
                <div className="pt-2 border-t border-white/[0.06] space-y-1">
                  <div className="flex justify-between text-[#e5c76b]">
                    <span>Gold-Foil Gift Wrap</span>
                    <span className="tabular-nums">+{formatTaka(confirmedOrder.giftFee ?? GIFT_WRAP_FEE)}</span>
                  </div>
                  <p className="text-[11px] text-[#a8a296]">
                    Card to: {confirmedOrder.gift.recipientName || 'Recipient'}
                    {confirmedOrder.gift.hidePricesOnSlip ? ' · Prices hidden on slip' : ''}
                  </p>
                </div>
              )}
              {confirmedOrder.discount > 0 && (
                <div className="flex justify-between text-[#e5c76b]">
                  <span>Bundle Savings</span>
                  <span className="tabular-nums">− {formatTaka(confirmedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-white/[0.06]">
                <span className="text-[#9c968b]">Total Payable</span>
                <span className="text-[#e5c76b] font-semibold tabular-nums">
                  {formatTaka(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onTrackOrder(confirmedOrder.orderId);
                  onClose();
                }}
                className="btn-gold w-full py-3 rounded-sm text-[13px] font-semibold tracking-[0.06em] cursor-pointer"
              >
                Track Order #{confirmedOrder.orderId}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 rounded-sm border border-white/[0.12] text-[13px] text-[#e6dfd3] hover:border-[#d4af37]/50 transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
