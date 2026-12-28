import { useEffect, useState } from 'react';
import { ArInitialConfig, ArSizeVisualizer } from './components/ArSizeVisualizer';
import { BagDrawer } from './components/BagDrawer';
import { CollectionSection } from './components/CollectionSection';
import { ComboWallBuilder } from './components/ComboWallBuilder';
import { ConciergeWidget } from './components/ConciergeWidget';
import { CustomFrameStudio } from './components/CustomFrameStudio';
import { Footer } from './components/Footer';
import { FrameCompareStudio } from './components/FrameCompareStudio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShowcaseAndCraft } from './components/ShowcaseAndCraft';
import { CATALOG, SEEDED_ORDERS, computeArtworkPrice } from './data/catalog';
import { Locale, TRANSLATIONS } from './data/i18n';
import { ArtworkItem, CartItem, FrameFinishId, OrderRecord } from './types/store';

const STORAGE_KEYS = {
  cart: 'chitromoy_cart_v1',
  wishlist: 'chitromoy_wishlist_v1',
  orders: 'chitromoy_orders_v1',
  locale: 'chitromoy_locale_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    const stored = loadJson<string>(STORAGE_KEYS.locale, 'en');
    return stored === 'bn' ? 'bn' : 'en';
  });
  const [showBanner, setShowBanner] = useState(true);
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkItem | null>(null);
  const [comboFinishId, setComboFinishId] = useState<FrameFinishId>('brass');
  const [cart, setCart] = useState<CartItem[]>(() => loadJson(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadJson(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadJson(STORAGE_KEYS.orders, SEEDED_ORDERS)
  );
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [arOpen, setArOpen] = useState(false);
  const [arConfig, setArConfig] = useState<ArInitialConfig | null>(null);

  const handleOpenAr = (config: ArInitialConfig) => {
    setArConfig(config);
    setArOpen(true);
  };

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.locale, JSON.stringify(locale));
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore quota errors on large custom data URLs
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      const serializable = orders.map((ord) => ({
        ...ord,
        items: ord.items.map((it) => ({
          ...it,
          customImageUrl: undefined,
        })),
      }));
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(serializable));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (incoming: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.key === incoming.key);
      if (existing) {
        return prev.map((i) =>
          i.key === incoming.key ? { ...i, quantity: i.quantity + incoming.quantity } : i
        );
      }
      return [...prev, incoming];
    });
    setToast(
      locale === 'bn'
        ? `"${incoming.title}" ব্যাগে যোগ করা হয়েছে`
        : `Added "${incoming.title}" to your bag`
    );
    setBagOpen(true);
  };

  const handleAddBundle = (bundleItems: CartItem[]) => {
    setCart((prev) => [...prev, ...bundleItems]);
    setToast(
      locale === 'bn'
        ? '৩-পিস কম্বো সেট ব্যাগে যোগ হয়েছে — ১০% ছাড় সক্রিয়'
        : '3-Piece combo set added — 10% trio privilege applied'
    );
    setBagOpen(true);
  };

  const handleQuickAdd = (item: ArtworkItem) => {
    const unitPrice = computeArtworkPrice(item.basePrice, item.defaultSize);
    handleAddToBag({
      key: `${item.id}-${item.recommendedFinish}-${item.defaultSize}-wide`,
      productId: item.id,
      title: item.title,
      image: item.image,
      svgVariant: item.svgVariant,
      finish: item.recommendedFinish,
      size: item.defaultSize,
      mat: 'wide',
      unitPrice,
      quantity: 1,
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      const art = CATALOG.find((c) => c.id === id);
      if (art) {
        setToast(exists ? `Removed "${art.title}" from saved` : `Saved "${art.title}"`);
      }
      return next;
    });
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setTrackedOrderId(order.orderId);
  };

  const handleTrackOrder = (orderId: string) => {
    setTrackedOrderId(orderId);
    const el = document.getElementById('track-order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenFeaturedWork = () => {
    const featured = CATALOG.find((item) => item.id === 'blue-gold-fluidity');
    if (featured) setSelectedArtwork(featured);
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f5f0e8]">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        showBanner={showBanner}
        onDismissBanner={() => setShowBanner(false)}
        locale={locale}
        onLocaleChange={setLocale}
        t={t}
      />

      <main>
        <Hero hasBanner={showBanner} locale={locale} t={t} />

        <CollectionSection
          items={CATALOG}
          wishlistIds={wishlistIds}
          locale={locale}
          t={t.collections}
          onToggleWishlist={handleToggleWishlist}
          onSelectArtwork={setSelectedArtwork}
          onQuickAdd={handleQuickAdd}
        />

        <ComboWallBuilder
          t={t.combo}
          finishId={comboFinishId}
          onFinishChange={setComboFinishId}
          onAddBundle={handleAddBundle}
          onOpenAr={handleOpenAr}
        />

        <FrameCompareStudio
          t={t.compare}
          onSelectFinishForCombo={setComboFinishId}
        />

        <CustomFrameStudio
          locale={locale}
          t={t.custom}
          onAddCustomFrame={handleAddToBag}
        />

        <ShowcaseAndCraft
          locale={locale}
          t={t.showcase}
          onOpenFeaturedWork={handleOpenFeaturedWork}
          orders={orders}
          trackedOrderId={trackedOrderId}
          onClearTrackedId={() => setTrackedOrderId(null)}
        />
      </main>

      <Footer locale={locale} t={t.footer} />

      <ProductDetailModal
        artwork={selectedArtwork}
        isSaved={selectedArtwork ? wishlistIds.includes(selectedArtwork.id) : false}
        onClose={() => setSelectedArtwork(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onOpenAr={handleOpenAr}
      />

      <ArSizeVisualizer
        open={arOpen}
        locale={locale}
        initialConfig={arConfig}
        onClose={() => setArOpen(false)}
        onAddToBag={handleAddBundle}
      />

      <BagDrawer
        open={bagOpen}
        items={cart}
        locale={locale}
        t={t.bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={handleTrackOrder}
      />

      <ConciergeWidget locale={locale} />

      {/* Quiet bottom-left toast confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 px-4 py-3 bg-[#14130f]/95 backdrop-blur-md border border-[#d4af37]/40 text-[#f5f0e8] text-[13px] rounded-sm shadow-[0_12px_32px_rgba(0,0,0,0.7)] animate-fade-up"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
