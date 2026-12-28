import { ArrowRight, Star } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';

interface HeroProps {
  hasBanner: boolean;
}

const PROOF_METRICS = [
  { value: '7,500+', label: 'Happy Homes Across Bangladesh' },
  { value: '4.9 / 5', label: 'Verified Collector Rating' },
  { value: '12-Color', label: 'Archival Fine Art Pigment Press' },
  { value: '100% Wood', label: 'Solid Hardwood · Zero Plastic' },
];

export function Hero({ hasBanner }: HeroProps) {
  return (
    <section
      id="top"
      className={`relative w-full ${hasBanner ? 'pt-[100px] md:pt-[108px]' : 'pt-[64px] md:pt-[72px]'}`}
    >
      {/* Full-bleed atmospheric obsidian gallery hero */}
      <div className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#08080a]">
        <img
          src={HERO_IMAGE}
          alt="Three luxury solid wood glass-framed paintings illuminated on a dark obsidian gallery wall"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[68%_center] scale-[1.01]"
        />

        {/* Measured directional scrim ensuring WCAG AA+ legibility across mobile and desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#08080a]/78 to-[#08080a]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-[#08080a]/45"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 py-16 md:py-24">
          <div className="max-w-[600px]">
            <p className="animate-fade-up text-[12px] tracking-[0.2em] uppercase text-[#d4af37] mb-5">
              Fine Art Glass Frames · Dhaka, Bangladesh
            </p>

            <h1
              className="animate-fade-up-delay-1 font-display font-medium text-[#f5f0e8] leading-[1.06] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(2.65rem, 5vw, 4.4rem)', textWrap: 'balance' }}
            >
              Unbox, Hang, Admire —{' '}
              <span className="italic text-gold-gradient">Art Made Easy</span>
            </h1>

            <p className="animate-fade-up-delay-2 font-bn mt-5 text-[18px] sm:text-[20px] text-[#e6d7b2] tracking-[0.01em]">
              আপনার দেয়ালে আভিজাত্যের ছোঁয়া
            </p>

            <p className="animate-fade-up-delay-2 mt-3 text-[15px] sm:text-[16px] leading-[1.68] text-[#c7c1b6] max-w-[49ch]">
              Museum-grade wall art engineered for modern interiors. Genuine kiln-dried wood
              frames, 12-color pigment depth, and crystal anti-reflective glass — ready to hang
              in minutes.
            </p>

            <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#collections"
                className="btn-gold px-7 py-3.5 text-[13px] font-semibold tracking-[0.08em] rounded-sm inline-flex items-center gap-2.5 whitespace-nowrap"
              >
                <span>Shop Best Sellers</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#custom-studio"
                className="group text-[13px] font-medium tracking-[0.05em] text-[#e6dfd3] hover:text-[#e5c76b] transition-colors inline-flex items-center gap-2 py-2 whitespace-nowrap border-b border-[#d4af37]/35 hover:border-[#d4af37]"
              >
                <span>Frame Your Own Photo</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="animate-fade-up-delay-3 mt-8 flex items-center gap-3 text-[13px] text-[#b9b2a4]">
              <div className="flex items-center gap-0.5 text-[#d4af37]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="tabular-nums text-[#f5f0e8] font-medium">7,500+ Happy Customers</span>
              <span aria-hidden="true">·</span>
              <span>Free remake guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width hairline proof strip directly below hero fold */}
      <div className="border-y border-[#d4af37]/15 bg-[#0c0c0f]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.06]">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="py-6 px-4 sm:px-6 text-center lg:text-left">
              <p className="font-display text-[26px] sm:text-[30px] font-medium text-[#e5c76b] tabular-nums leading-none">
                {item.value}
              </p>
              <p className="mt-2 text-[12px] tracking-[0.04em] text-[#a8a296]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
