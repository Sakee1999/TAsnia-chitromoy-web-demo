import { ArrowRight, CheckCircle2, PackageCheck, Search, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  COLLECTOR_REVIEWS,
  CRAFT_PILLARS,
  LIVING_SHOWCASE_IMAGE,
  ORDER_STEPS,
  formatTaka,
} from '../data/catalog';
import { OrderRecord } from '../types/store';

interface ShowcaseAndCraftProps {
  onOpenFeaturedWork: () => void;
  orders: OrderRecord[];
  trackedOrderId: string | null;
  onClearTrackedId: () => void;
}

export function ShowcaseAndCraft({
  onOpenFeaturedWork,
  orders,
  trackedOrderId,
  onClearTrackedId,
}: ShowcaseAndCraftProps) {
  const [query, setQuery] = useState(trackedOrderId ?? 'CH-7841');
  const [activeOrderId, setActiveOrderId] = useState<string>(trackedOrderId ?? 'CH-7841');
  const [notFound, setNotFound] = useState(false);

  const effectiveId = trackedOrderId ?? activeOrderId;
  const matchedOrder = orders.find(
    (o) => o.orderId.toLowerCase() === effectiveId.trim().toLowerCase()
  );

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().replace(/^#/, '').toUpperCase();
    onClearTrackedId();
    const found = orders.find((o) => o.orderId.toUpperCase() === cleaned);
    if (found) {
      setActiveOrderId(found.orderId);
      setNotFound(false);
    } else {
      setActiveOrderId(cleaned);
      setNotFound(true);
    }
  };

  return (
    <>
      {/* Residence Showcase & Collector Stories */}
      <section id="showcases" className="py-20 md:py-28 bg-[#08080a] scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-[600px]">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#d4af37] mb-3">
                #Chitromoy In Real Homes
              </p>
              <h2
                className="font-display text-[36px] sm:text-[46px] font-medium text-[#f5f0e8] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Styled Inside <span className="italic text-gold-gradient">Private Residences</span>
              </h2>
              <p className="mt-3 text-[15px] text-[#a8a296] leading-[1.6]">
                Share a photograph of your finished wall to be featured in our seasonal collector
                journal and receive insider exhibition privileges.
              </p>
            </div>
            <p className="font-bn text-[15px] text-[#d7c598] max-w-[34ch]">
              রিয়েল প্রোডাক্ট প্রিভিউ — প্রতিটি প্রোডাক্টের কোয়ালিটি ১০০% এমনই।
            </p>
          </div>

          {/* Full-bleed Featured Interior Room with Interactive Hotspot */}
          <div className="relative rounded-sm overflow-hidden border border-[#d4af37]/20 aspect-[16/9] max-h-[560px] w-full bg-[#111114] group">
            <img
              src={LIVING_SHOWCASE_IMAGE}
              alt="Blue Gold Fluidity luxury glass-framed artwork displayed inside a warm evening living room"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#060608]/88 via-[#060608]/20 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12px] tracking-[0.14em] uppercase text-[#e5c76b]">
                  Featured Residence · Gulshan 2, Dhaka
                </p>
                <p className="mt-1 font-display text-[28px] sm:text-[34px] text-[#f5f0e8] leading-tight">
                  Blue Gold Fluidity — 24 × 36 in
                </p>
                <p className="text-[13px] text-[#c7c1b6] mt-1">
                  Champagne Brass solid wood moulding · Anti-reflective glass
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenFeaturedWork}
                className="btn-gold px-6 py-3 text-[12px] font-semibold tracking-[0.07em] rounded-sm inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap cursor-pointer"
              >
                <span>Shop This Piece</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3-Column Verified Collector Reviews */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {COLLECTOR_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="pt-6 border-t border-white/[0.1] flex flex-col"
              >
                <div className="flex items-center gap-1 text-[#d4af37]" aria-label={`${review.rating} out of 5 stars`}>
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-[15px] leading-[1.68] text-[#e6dfd3] flex-1">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <p className="mt-3 text-[12px] text-[#c9b270]">{review.outcome}</p>
                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center gap-3">
                  <img
                    src={review.image}
                    alt={`${review.workPurchased} installed preview`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-sm object-cover border border-white/[0.12] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-[#f5f0e8] truncate">
                      {review.author}
                    </p>
                    <p className="text-[12px] text-[#a8a296] truncate">
                      {review.location} · {review.workPurchased}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Chitromoy Standard ("Why's Us?") */}
      <section className="py-20 md:py-24 bg-[#0c0c0f] border-y border-white/[0.07]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-[540px] mb-14">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#d4af37] mb-3">
              Why Collectors Choose Chitromoy
            </p>
            <h2
              className="font-display text-[36px] sm:text-[44px] font-medium text-[#f5f0e8] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Built Like a Gallery Piece, <span className="italic text-gold-gradient">Priced for Home</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {CRAFT_PILLARS.map((pillar) => (
              <div key={pillar.index} className="pt-6 border-t border-[#d4af37]/30">
                <p className="font-display text-[15px] text-[#d4af37] tracking-[0.12em]">
                  {pillar.index}.
                </p>
                <h3 className="font-bn mt-3 text-[22px] font-semibold text-[#f5f0e8] leading-snug">
                  {pillar.titleBn}
                </h3>
                <p className="mt-1 text-[13px] tracking-[0.04em] text-[#c9b270]">
                  {pillar.titleEn}
                </p>
                <p className="font-bn mt-4 text-[14px] leading-[1.75] text-[#c7c1b6]">
                  {pillar.bodyBn}
                </p>
                <p className="mt-3 text-[13px] leading-[1.6] text-[#918b80]">
                  {pillar.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Order Module */}
      <section id="track-order" className="py-20 md:py-24 bg-[#08080a] scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#d4af37] mb-3">
                Concierge Fulfillment
              </p>
              <h2 className="font-display text-[36px] sm:text-[42px] font-medium text-[#f5f0e8] leading-[1.1]">
                Track Your Order
              </h2>
              <p className="mt-3 text-[15px] text-[#a8a296] leading-[1.6]">
                Follow your piece from our 12-color printing press to solid wood joinery and
                insured fragile courier delivery.
              </p>

              <form onSubmit={handleTrackSubmit} className="mt-7 flex gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#a8a296] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. CH-7841"
                    aria-label="Enter order number"
                    className="w-full h-12 pl-10 pr-4 bg-[#121216] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[14px] text-[#f5f0e8] placeholder:text-[#7f7a70] outline-none uppercase tracking-[0.04em]"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold h-12 px-6 rounded-sm text-[13px] font-semibold tracking-[0.06em] whitespace-nowrap cursor-pointer"
                >
                  Track
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-[#918b80]">
                <span>Sample IDs:</span>
                {orders.slice(0, 3).map((ord) => (
                  <button
                    key={ord.orderId}
                    type="button"
                    onClick={() => {
                      onClearTrackedId();
                      setQuery(ord.orderId);
                      setActiveOrderId(ord.orderId);
                      setNotFound(false);
                    }}
                    className="text-[#c9b270] hover:text-[#e5c76b] underline underline-offset-4 cursor-pointer tabular-nums"
                  >
                    #{ord.orderId}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0e0e11] border border-white/[0.09] rounded-sm p-6 sm:p-8">
              {notFound || !matchedOrder ? (
                <div className="py-10 text-center">
                  <PackageCheck className="w-7 h-7 text-[#a8a296] mx-auto mb-3" />
                  <p className="font-display text-[24px] text-[#f5f0e8]">Order not found</p>
                  <p className="mt-2 text-[14px] text-[#a8a296]">
                    Verify your order number (for example CH-7841) or contact our concierge at{' '}
                    <a href="tel:+8801312332110" className="text-[#e5c76b] underline underline-offset-4">
                      +8801312332110
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-white/[0.08]">
                    <div>
                      <p className="text-[12px] text-[#a8a296]">
                        Order <span className="text-[#e5c76b] font-semibold tabular-nums">#{matchedOrder.orderId}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>Placed {matchedOrder.placedAt}</span>
                      </p>
                      <p className="mt-1 font-display text-[26px] text-[#f5f0e8]">
                        {ORDER_STEPS[matchedOrder.statusStep]?.label ?? 'Processing'}
                      </p>
                    </div>
                    <p className="text-[15px] font-semibold text-[#e5c76b] tabular-nums">
                      {formatTaka(matchedOrder.total)}
                    </p>
                  </div>

                  {/* Stepper timeline */}
                  <ol className="mt-6 grid grid-cols-1 sm:grid-cols-5 gap-4">
                    {ORDER_STEPS.map((step, idx) => {
                      const done = idx <= matchedOrder.statusStep;
                      const current = idx === matchedOrder.statusStep;
                      return (
                        <li key={step.label} className="relative">
                          <div className="flex items-center gap-2 sm:flex-col sm:items-start">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                done ? 'text-[#d4af37]' : 'text-white/20'
                              }`}
                            />
                            <div>
                              <p
                                className={`text-[12px] font-medium leading-tight ${
                                  current
                                    ? 'text-[#e5c76b]'
                                    : done
                                    ? 'text-[#f5f0e8]'
                                    : 'text-[#736e66]'
                                }`}
                              >
                                {step.label}
                              </p>
                              <p className="mt-1 text-[11px] text-[#8d877c] leading-snug">
                                {step.note}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#a8a296]">
                    <span>
                      Recipient: <strong className="text-[#e6dfd3] font-medium">{matchedOrder.customerName}</strong> · {matchedOrder.address}
                    </span>
                    <span className="uppercase tracking-[0.06em] text-[#c9b270]">
                      {matchedOrder.paymentMethod === 'cod'
                        ? 'Cash on Delivery'
                        : matchedOrder.paymentMethod === 'bkash'
                        ? 'bKash Payment'
                        : 'Card Payment'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
