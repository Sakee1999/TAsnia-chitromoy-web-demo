import { ArrowRight, Star } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { Locale, Translations } from '../data/i18n';

interface HeroProps {
  hasBanner: boolean;
  locale: Locale;
  t: Translations;
}

export function Hero({ hasBanner, locale, t }: HeroProps) {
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

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#08080a]/78 to-[#08080a]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-[#08080a]/45"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 py-16 md:py-24">
          <div className="max-w-[610px]">
            <p className={`animate-fade-up text-[12px] tracking-[0.2em] uppercase text-[#d4af37] mb-5 ${locale === 'bn' ? 'font-bn tracking-[0.06em] normal-case text-[13px]' : ''}`}>
              {t.hero.kicker}
            </p>

            <h1
              className={`animate-fade-up-delay-1 font-medium text-[#f5f0e8] leading-[1.08] tracking-[-0.015em] ${
                locale === 'bn' ? 'font-bn leading-[1.22]' : 'font-display'
              }`}
              style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.2rem)', textWrap: 'balance' }}
            >
              {t.hero.titleStart}{' '}
              <span className={`${locale === 'bn' ? 'not-italic' : 'italic'} text-gold-gradient`}>
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 font-bn mt-5 text-[18px] sm:text-[20px] text-[#e6d7b2] tracking-[0.01em]">
              {t.hero.subtitleBn}
            </p>

            <p className={`animate-fade-up-delay-2 mt-3 text-[15px] sm:text-[16px] leading-[1.68] text-[#c7c1b6] max-w-[49ch] ${locale === 'bn' ? 'font-bn' : ''}`}>
              {t.hero.description}
            </p>

            <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#collections"
                className={`btn-gold px-7 py-3.5 text-[13px] font-semibold tracking-[0.06em] rounded-sm inline-flex items-center gap-2.5 whitespace-nowrap ${locale === 'bn' ? 'font-bn' : ''}`}
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#combo-builder"
                className={`group text-[13px] font-medium tracking-[0.04em] text-[#e6dfd3] hover:text-[#e5c76b] transition-colors inline-flex items-center gap-2 py-2 whitespace-nowrap border-b border-[#d4af37]/35 hover:border-[#d4af37] ${locale === 'bn' ? 'font-bn' : ''}`}
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3 text-[13px] text-[#b9b2a4]">
              <div className="flex items-center gap-0.5 text-[#d4af37]" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className={`tabular-nums text-[#f5f0e8] font-medium ${locale === 'bn' ? 'font-bn' : ''}`}>
                {t.hero.ratingText}
              </span>
              <span aria-hidden="true">·</span>
              <span className={locale === 'bn' ? 'font-bn' : ''}>{t.hero.guaranteeNote}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width hairline proof strip directly below hero fold */}
      <div className="border-y border-[#d4af37]/15 bg-[#0c0c0f]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.06]">
          {t.proof.map((item) => (
            <div key={item.label} className="py-6 px-4 sm:px-6 text-center lg:text-left">
              <p className={`text-[26px] sm:text-[30px] font-medium text-[#e5c76b] tabular-nums leading-none ${locale === 'bn' ? 'font-bn text-[22px] sm:text-[26px]' : 'font-display'}`}>
                {item.value}
              </p>
              <p className={`mt-2 text-[12px] tracking-[0.03em] text-[#a8a296] ${locale === 'bn' ? 'font-bn' : ''}`}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
