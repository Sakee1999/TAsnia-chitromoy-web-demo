import { Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArtworkCategory, ArtworkItem } from '../types/store';
import { CATEGORY_TABS, formatTaka } from '../data/catalog';
import { Locale, Translations } from '../data/i18n';
import { ArtworkSvg } from './ArtworkSvg';

interface CollectionSectionProps {
  items: ArtworkItem[];
  wishlistIds: string[];
  locale: Locale;
  t: Translations['collections'];
  onToggleWishlist: (id: string) => void;
  onSelectArtwork: (item: ArtworkItem) => void;
  onQuickAdd: (item: ArtworkItem) => void;
}

export function CollectionSection({
  items,
  wishlistIds,
  locale,
  t,
  onToggleWishlist,
  onSelectArtwork,
  onQuickAdd,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ArtworkCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (showWishlistOnly && !wishlistIds.includes(item.id)) return false;
      if (activeCategory !== 'all' && !item.categories.includes(activeCategory)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.titleBn.toLowerCase().includes(q) ||
        item.collection.toLowerCase().includes(q) ||
        item.categories.some((c) => c.includes(q))
      );
    });
  }, [items, activeCategory, searchQuery, showWishlistOnly, wishlistIds]);

  return (
    <section
      id="collections"
      className="py-20 md:py-28 bg-[#08080a] scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div id="best-sellers" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/[0.08] scroll-mt-28">
          <div className="max-w-[580px]">
            <p className={`text-[12px] tracking-[0.18em] uppercase text-[#d4af37] mb-3 ${locale === 'bn' ? 'font-bn tracking-[0.04em] normal-case' : ''}`}>
              {t.kicker}
            </p>
            <h2
              className={`text-[36px] sm:text-[46px] font-medium text-[#f5f0e8] leading-[1.08] ${locale === 'bn' ? 'font-bn text-[32px] sm:text-[40px]' : 'font-display'}`}
              style={{ textWrap: 'balance' }}
            >
              {t.titleStart} <span className={`${locale === 'bn' ? '' : 'italic'} text-gold-gradient`}>{t.titleAccent}</span>
            </h2>
            <p className={`mt-3 text-[15px] text-[#a8a296] leading-[1.6] ${locale === 'bn' ? 'font-bn' : ''}`}>
              {t.subtitle}
            </p>
          </div>

          {/* Search & Saved Filter */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-[270px]">
              <Search className="w-4 h-4 text-[#a8a296] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label="Search artwork collection"
                className="w-full h-11 pl-10 pr-9 bg-[#121216] border border-white/[0.1] focus:border-[#d4af37]/60 rounded-sm text-[13px] text-[#f5f0e8] placeholder:text-[#7f7a70] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#a8a296] hover:text-[#f5f0e8] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowWishlistOnly((prev) => !prev)}
              aria-pressed={showWishlistOnly}
              className={`h-11 px-4 rounded-sm border text-[12px] font-medium tracking-[0.04em] flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                showWishlistOnly
                  ? 'bg-[#d4af37]/15 border-[#d4af37]/60 text-[#e5c76b]'
                  : 'bg-[#121216] border-white/[0.1] text-[#c7c1b6] hover:border-[#d4af37]/40'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${showWishlistOnly ? 'fill-current' : ''}`} />
              <span className={locale === 'bn' ? 'font-bn' : ''}>{t.saved}</span>
              <span className="tabular-nums opacity-80">({wishlistIds.length})</span>
            </button>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mt-7 mb-10 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.id);
                  if (showWishlistOnly) setShowWishlistOnly(false);
                }}
                className={`px-4 py-2 text-[13px] rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 border cursor-pointer ${
                  active && !showWishlistOnly
                    ? 'bg-[#d4af37] text-[#09090b] border-[#d4af37] font-semibold'
                    : 'bg-transparent text-[#b9b2a4] border-white/[0.08] hover:text-[#f5f0e8] hover:border-[#d4af37]/40'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center border border-white/[0.08] bg-[#0e0e11] rounded-sm">
            <SlidersHorizontal className="w-6 h-6 text-[#d4af37] mx-auto mb-3 opacity-80" />
            <p className="font-display text-[26px] text-[#f5f0e8]">No matching works found</p>
            <p className="mt-2 text-[14px] text-[#a8a296]">
              Try resetting your filters or explore our full curated gallery.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setShowWishlistOnly(false);
              }}
              className="mt-6 px-5 py-2.5 text-[12px] font-medium tracking-[0.06em] border border-[#d4af37]/50 text-[#e5c76b] hover:bg-[#d4af37] hover:text-[#09090b] rounded-sm transition-colors cursor-pointer"
            >
              Show All Works
            </button>
          </div>
        ) : (
          /* Uniform 3-Column Luxury Gallery Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
            {filteredItems.map((item) => {
              const saved = wishlistIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col"
                >
                  {/* Visual frame slot — strictly uniform 4:3 */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121216] border border-white/[0.07] group-hover:border-[#d4af37]/45 transition-colors duration-300 rounded-sm">
                    <button
                      type="button"
                      onClick={() => onSelectArtwork(item)}
                      className="block w-full h-full text-left cursor-pointer"
                      aria-label={`View details and framing options for ${item.title}`}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={`${item.title} solid wood glass-framed wall art`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                      ) : item.svgVariant ? (
                        <ArtworkSvg
                          variant={item.svgVariant}
                          className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      ) : null}

                      {/* Subtle glass reflection sheen */}
                      <div
                        aria-hidden="true"
                        className="glass-reflection pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    </button>

                    {/* Minimal wishlist toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.id)}
                      aria-label={saved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                      className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#d4af37] text-[#09090b]'
                          : 'bg-[#08080a]/70 text-[#e6dfd3] hover:text-[#d4af37]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>

                    {/* Bottom quick bar revealed smoothly on hover / focus-within */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#060608]/92 via-[#060608]/55 to-transparent flex items-center gap-2 opacity-95 sm:opacity-0 sm:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-300">
                      <button
                        type="button"
                        onClick={() => onSelectArtwork(item)}
                        className={`flex-1 py-2 text-[12px] font-medium tracking-[0.04em] bg-[#16161b]/95 text-[#f5f0e8] border border-white/[0.14] hover:border-[#d4af37]/60 rounded-sm transition-colors cursor-pointer ${locale === 'bn' ? 'font-bn' : ''}`}
                      >
                        {t.customize}
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className={`flex-1 py-2 text-[12px] font-semibold tracking-[0.04em] bg-[#d4af37] text-[#09090b] hover:bg-[#e5c76b] rounded-sm transition-colors cursor-pointer ${locale === 'bn' ? 'font-bn' : ''}`}
                      >
                        {t.quickAdd}
                      </button>
                    </div>
                  </div>

                  {/* Clean unboxed editorial metadata */}
                  <div className="pt-4 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-[12px] text-[#a8a296]">
                      <span>{item.collection}</span>
                      {item.editionNote && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#c9b270]">{item.editionNote}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectArtwork(item)}
                      className="mt-1.5 text-left font-display text-[23px] font-medium text-[#f5f0e8] group-hover:text-[#e5c76b] transition-colors leading-[1.2] cursor-pointer"
                    >
                      {item.title}
                    </button>

                    <div className="mt-auto pt-3 flex items-baseline justify-between border-t border-white/[0.06] mt-3">
                      <span className="text-[14px] text-[#f5f0e8] tabular-nums">
                        <span className={`text-[#a8a296] text-[12px] mr-1.5 ${locale === 'bn' ? 'font-bn' : ''}`}>{t.from}</span>
                        {formatTaka(item.basePrice)}
                      </span>
                      <span className="text-[12px] text-[#a8a296] tabular-nums">
                        {item.rating.toFixed(1)} / 5 ({item.reviewCount})
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
