import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  showBanner: boolean;
  onDismissBanner: () => void;
}

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#best-sellers', label: 'Best Sellers' },
  { href: '#custom-studio', label: 'Custom Frame' },
  { href: '#showcases', label: 'Showcases' },
  { href: '#track-order', label: 'Track Order' },
];

export function Header({ bagCount, onOpenBag, showBanner, onDismissBanner }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 z-40">
      {showBanner && (
        <div className="h-9 bg-[#12100b] border-b border-[#d4af37]/20 px-4 flex items-center justify-center relative">
          <p className="text-[12px] tracking-[0.03em] text-[#e8d9b5] truncate pr-6">
            <span className="font-bn">কার্টে ৩টি পণ্য যোগ করুন, স্বয়ংক্রিয় ৫% ছাড়</span>
            <span className="hidden sm:inline text-[#a8a296] mx-2" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-[#c9b270]">Automatic 5% privilege on 3+ works</span>
          </p>
          <button
            type="button"
            onClick={onDismissBanner}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#a8a296] hover:text-[#f5f0e8] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header
        className={`h-[64px] md:h-[72px] transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-[#08080a]/92 backdrop-blur-xl border-[#d4af37]/15'
            : 'bg-[#08080a]/72 backdrop-blur-md border-white/[0.06]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-display text-[26px] md:text-[28px] font-semibold tracking-[0.18em] text-[#f5f0e8] hover:text-[#e5c76b] transition-colors whitespace-nowrap shrink-0"
          >
            CHITROMOY
          </a>

          {/* Zone 2: 5 concise single-line links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.04em] text-[#c7c1b6]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#f5f0e8] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-[#d4af37] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBag}
              className="btn-gold px-4 sm:px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] rounded-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bag</span>
              <span className="tabular-nums opacity-90">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 text-[#f5f0e8] hover:text-[#d4af37] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0c0c0f]/98 backdrop-blur-xl border-b border-[#d4af37]/20 px-6 py-5">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] text-[#e6dfd3] hover:text-[#d4af37] border-b border-white/[0.06] last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
