import heroObsidianImg from '../assets/images/hero_obsidian_trio_1798482473448.jpg';
import livingShowcaseImg from '../assets/images/art_living_showcase_1798482475522.jpg';
import purpleBlossomImg from '../assets/images/art_purple_blossom_1798482473321.jpg';
import coastalVoyageImg from '../assets/images/art_coastal_voyage_1798482473947.jpg';
import yellowBlossomImg from '../assets/images/art_yellow_blossom_1798482474588.jpg';
import oceanicGoldImg from '../assets/images/art_oceanic_gold_1798482476574.jpg';
import metallicTriptychImg from '../assets/images/art_metallic_triptych_1798486295571.jpg';
import sacredCalligraphyImg from '../assets/images/art_sacred_calligraphy_1798486296179.jpg';
import obsidianArchImg from '../assets/images/art_obsidian_arch_1798486296666.jpg';
import {
  ArtworkCategory,
  ArtworkItem,
  ArtworkSizeOption,
  CollectorReview,
  FrameFinish,
  MatStyleId,
  OrderRecord,
  PolicyDocument,
} from '../types/store';

export const BUNDLE_TIERS = [
  { minUnits: 2, rate: 0.05, labelEn: 'Pair Privilege (5% Off)', labelBn: 'পেয়ার ছাড় (৫%)' },
  { minUnits: 3, rate: 0.1, labelEn: 'Gallery Trio (10% Off)', labelBn: 'কম্বো ট্রিও (১০%)' },
  { minUnits: 5, rate: 0.15, labelEn: 'Collector Wall (15% Off)', labelBn: 'কালেক্টর ওয়াল (১৫%)' },
] as const;

export function getBundleDiscountInfo(totalUnits: number) {
  let activeTier: (typeof BUNDLE_TIERS)[number] | null = null;
  let nextTier: (typeof BUNDLE_TIERS)[number] | null = null;

  for (const tier of BUNDLE_TIERS) {
    if (totalUnits >= tier.minUnits) {
      activeTier = tier;
    } else if (!nextTier) {
      nextTier = tier;
    }
  }

  return {
    rate: activeTier?.rate ?? 0,
    activeTier,
    nextTier,
    unitsToNext: nextTier ? nextTier.minUnits - totalUnits : 0,
  };
}

export const FRAME_FINISH_SPECS: Record<
  string,
  { wood: string; wallPairing: string; sheen: string; lipProfile: string }
> = {
  obsidian: {
    wood: 'Kiln-dried mahogany · Hand-rubbed ebony stain',
    wallPairing: 'Ivory, warm greige, dark charcoal & travertine',
    sheen: 'Dead matte (8° satin)',
    lipProfile: '22mm architectural flat profile',
  },
  oak: {
    wood: 'Solid Asian teak-oak · Natural beeswax seal',
    wallPairing: 'Sage, warm white, olive plaster & slate',
    sheen: 'Low organic luster (18°)',
    lipProfile: '24mm soft bevel timber edge',
  },
  brass: {
    wood: 'Hardwood core · Brushed champagne gold leaf',
    wallPairing: 'Obsidian, emerald, navy & evening warm cove',
    sheen: 'Brushed metallic satin (32°)',
    lipProfile: '20mm slim gallery channel',
  },
  ivory: {
    wood: 'Hardwood core · Multi-coat architectural gesso',
    wallPairing: 'Dark walnut, moody teal, blush & concrete',
    sheen: 'Chalky bone matte (10°)',
    lipProfile: '22mm recessed crisp lip',
  },
};

export const GIFT_WRAP_FEE = 150;

export const GIFT_WRAP_STYLES = [
  {
    id: 'obsidian-gold' as const,
    nameEn: 'Obsidian & Gold Foil',
    nameBn: 'অবসিডিয়ান ও গোল্ড ফয়েল',
    paperBg: '#111114',
    ribbonHex: '#d4af37',
    cardText: '#f5f0e8',
    cardAccent: '#e5c76b',
  },
  {
    id: 'ivory-champagne' as const,
    nameEn: 'Ivory & Champagne',
    nameBn: 'আইভরি ও শ্যাম্পেইন',
    paperBg: '#efeae0',
    ribbonHex: '#b89128',
    cardText: '#1c1915',
    cardAccent: '#8c6b17',
  },
  {
    id: 'emerald-brass' as const,
    nameEn: 'Emerald & Brass',
    nameBn: 'এমেরাল্ড ও ব্রাস',
    paperBg: '#0f231e',
    ribbonHex: '#d4af37',
    cardText: '#f2efe9',
    cardAccent: '#e5c76b',
  },
];

export const GIFT_OCCASION_PRESETS = [
  {
    id: 'housewarming' as const,
    labelEn: 'Housewarming',
    labelBn: 'গৃহপ্রবেশ',
    msgEn: 'May your new home always be filled with warmth, calm light, and lasting joy.',
    msgBn: 'আপনার নতুন ঘর সর্বদা শান্তি, উষ্ণ আলো ও আনন্দে ভরে থাকুক।',
  },
  {
    id: 'wedding' as const,
    labelEn: 'Wedding',
    labelBn: 'শুভ বিবাহ',
    msgEn: 'Wishing you a lifetime of grace, shared memories, and beauty inside your home.',
    msgBn: 'আপনাদের নতুন জীবনের প্রতিটি দিন ভালোবাসা ও সৌন্দর্যে ভরে উঠুক।',
  },
  {
    id: 'eid' as const,
    labelEn: 'Eid Mubarak',
    labelBn: 'ঈদ মোবারক',
    msgEn: 'Eid Mubarak! Sending warmest wishes and timeless beauty for your family space.',
    msgBn: 'ঈদ মোবারক! আপনার ও আপনার পরিবারের জন্য রইল আন্তরিক শুভেচ্ছা ও ভালোবাসা।',
  },
  {
    id: 'anniversary' as const,
    labelEn: 'Anniversary',
    labelBn: 'বিবাহবার্ষিকী',
    msgEn: 'Celebrating another luminous chapter together. May your home always reflect your love.',
    msgBn: 'একসাথে কাটানো আরও একটি সুন্দর বছরের শুভেচ্ছা। ভালোবাসা চিরস্থায়ী হোক।',
  },
  {
    id: 'birthday' as const,
    labelEn: 'Birthday',
    labelBn: 'জন্মদিন',
    msgEn: 'Wishing you a year filled with inspiration, serene mornings, and joyful moments.',
    msgBn: 'শুভ জন্মদিন! আপনার আগামী প্রতিটি দিন হোক আনন্দ ও সফলতায় উজ্জ্বল।',
  },
  {
    id: 'custom' as const,
    labelEn: 'Custom Note',
    labelBn: 'নিজের বার্তা',
    msgEn: '',
    msgBn: '',
  },
];

export const STORE_CONTACT = {
  phone: '+8801312332110',
  phoneRaw: '8801312332110',
  email: 'chitromoy@gmail.com',
  studioAddress: 'House 14, Road 7, Banani, Dhaka 1213, Bangladesh',
  discountThreshold: 3,
  discountRate: 0.1,
  freeShippingThreshold: 2500,
  insideDhakaShipping: 70,
  outsideDhakaShipping: 130,
};

export const HERO_IMAGE = heroObsidianImg;
export const LIVING_SHOWCASE_IMAGE = livingShowcaseImg;

export const CATEGORY_TABS: { id: ArtworkCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'best-sellers', label: 'Best Sellers' },
  { id: 'floral', label: 'Botanical & Floral' },
  { id: 'abstract', label: 'Abstract & Gold' },
  { id: 'landscape', label: 'Landscapes' },
  { id: 'combo', label: 'Combo Sets' },
  { id: 'islamic', label: 'Islamic Art' },
];

export const FRAME_FINISHES: FrameFinish[] = [
  {
    id: 'obsidian',
    name: 'Matte Obsidian',
    swatch: '#141416',
    borderHex: '#151518',
    accentHex: '#2C2C32',
    description: 'Hand-rubbed ebony stain on kiln-dried mahogany.',
  },
  {
    id: 'oak',
    name: 'Warm Teak Oak',
    swatch: '#8B6542',
    borderHex: '#7A5434',
    accentHex: '#A77E54',
    description: 'Natural satin wax preserving organic timber grain.',
  },
  {
    id: 'brass',
    name: 'Champagne Brass',
    swatch: '#C5A037',
    borderHex: '#B69028',
    accentHex: '#E3C66A',
    description: 'Brushed metallic gold leaf over hardwood moulding.',
  },
  {
    id: 'ivory',
    name: 'Gallery Ivory',
    swatch: '#E9E3D8',
    borderHex: '#DFD8CC',
    accentHex: '#F7F3EC',
    description: 'Low-sheen architectural gesso finish in warm bone.',
  },
];

export const SIZE_OPTIONS: ArtworkSizeOption[] = [
  { id: '8x12', label: '8 × 12 in', dimensionsCm: '20 × 30 cm', priceMultiplier: 1, baseAdd: 0 },
  { id: '12x18', label: '12 × 18 in', dimensionsCm: '30 × 45 cm', priceMultiplier: 1, baseAdd: 300 },
  { id: '18x24', label: '18 × 24 in', dimensionsCm: '45 × 60 cm', priceMultiplier: 1, baseAdd: 800 },
  { id: '24x36', label: '24 × 36 in', dimensionsCm: '60 × 90 cm', priceMultiplier: 1, baseAdd: 1600 },
];

export const MAT_STYLES: { id: MatStyleId; label: string; paddingClass: string }[] = [
  { id: 'wide', label: 'Wide Gallery Mat', paddingClass: 'p-5 sm:p-7' },
  { id: 'slim', label: 'Slim Ivory Mat', paddingClass: 'p-2.5 sm:p-3.5' },
  { id: 'bleed', label: 'Edge-to-Edge', paddingClass: 'p-0' },
];

export function computeArtworkPrice(basePrice: number, sizeId: string): number {
  const option = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0];
  return basePrice + option.baseAdd;
}

export const CATALOG: ArtworkItem[] = [
  {
    id: 'royal-purple-blossom',
    sku: 'CH-1041',
    title: 'Royal Purple Blossom Tree',
    titleBn: 'রয়াল পার্পল ব্লসম ট্রি',
    collection: 'Botanical & Gold Leaf',
    categories: ['best-sellers', 'floral'],
    basePrice: 399,
    image: purpleBlossomImg,
    editionNote: 'Best Seller',
    description:
      'Rich amethyst blossoms sweep across a luminous hammered gold-leaf field. Printed on our 12-color archival fine art engine and sealed beneath optical-grade glass inside a genuine hardwood frame.',
    materials: 'Solid kiln-dried wood · 2mm anti-reflective glass · 12-color cotton rag print',
    recommendedFinish: 'oak',
    defaultSize: '12x18',
    inStock: true,
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: 'oceanic-gold-swirl',
    sku: 'CH-1088',
    title: 'Oceanic Gold Swirl',
    titleBn: 'ওশানিক গোল্ড সোয়ার্ল',
    collection: 'Abstract Relief',
    categories: ['best-sellers', 'abstract'],
    basePrice: 399,
    image: oceanicGoldImg,
    editionNote: 'Collector Favorite',
    description:
      'Deep abyssal teal and obsidian ridges interwoven with 24k metallic gold leaf stippling. Designed to command evening living rooms and executive studies under warm recessed lighting.',
    materials: 'Solid matte obsidian moulding · 2mm optical glass · 12-color archival pigment',
    recommendedFinish: 'obsidian',
    defaultSize: '18x24',
    inStock: true,
    rating: 5.0,
    reviewCount: 284,
  },
  {
    id: 'coastal-voyage',
    sku: 'CH-1029',
    title: 'Coastal Voyage',
    titleBn: 'কোস্টাল ভয়েজ',
    collection: 'Maritime Heritage',
    categories: ['best-sellers', 'landscape'],
    basePrice: 399,
    image: coastalVoyageImg,
    description:
      'A classic tall-masted vessel navigating sunlit emerald swells. Crisp museum white matting draws depth from the sea spray while honoring traditional gallery proportions.',
    materials: 'Hand-rubbed ebony hardwood · Acid-free ivory mat · Clear float glass',
    recommendedFinish: 'obsidian',
    defaultSize: '12x18',
    inStock: true,
    rating: 4.9,
    reviewCount: 196,
  },
  {
    id: 'yellow-blossom-branch',
    sku: 'CH-1054',
    title: 'Yellow Blossom Branch',
    titleBn: 'ইয়েলো ব্লসম ব্রাঞ্চ',
    collection: 'Botanical & Gold Leaf',
    categories: ['best-sellers', 'floral'],
    basePrice: 399,
    image: yellowBlossomImg,
    description:
      'Amber-gold florals suspended against moody slate-teal mist. Brings luminous warmth to neutral interiors, dining foyers, and reading corners without visual clutter.',
    materials: 'Solid teak-oak timber · Archival museum pigment · Ready-to-hang brass wire',
    recommendedFinish: 'oak',
    defaultSize: '12x18',
    inStock: true,
    rating: 4.8,
    reviewCount: 241,
  },
  {
    id: 'blue-gold-fluidity',
    sku: 'CH-2012',
    title: 'Blue Gold Fluidity',
    titleBn: 'ব্লু গোল্ড ফ্লুইডিটি',
    collection: 'Residence Signature',
    categories: ['best-sellers', 'abstract'],
    basePrice: 599,
    image: livingShowcaseImg,
    editionNote: 'Gallery Edition',
    description:
      'Sweeping veins of royal indigo, warm ivory marble, and liquid champagne gold. Our most requested focal statement for modern Dhaka apartments and penthouse lounges.',
    materials: 'Brushed brass-leaf hardwood · Anti-glare glass · 310gsm museum paper',
    recommendedFinish: 'brass',
    defaultSize: '24x36',
    inStock: true,
    rating: 5.0,
    reviewCount: 178,
  },
  {
    id: 'metallic-floral-triptych',
    sku: 'CH-3001',
    title: 'Metallic Floral 3-Piece Set',
    titleBn: 'মেটালিক ফ্লোরাল ৩-পিস সেট',
    collection: 'Curated Combo Sets',
    categories: ['combo', 'floral', 'abstract'],
    basePrice: 1099,
    image: metallicTriptychImg,
    svgVariant: 'triptych',
    editionNote: '3-Frame Set',
    description:
      'A perfectly proportioned gallery wall triptych balancing obsidian negative space, botanical line art, and brushed gold foil. Arrives calibrated with a hanging alignment guide.',
    materials: 'Three matched solid wood frames · 12-color pigment · Alignment template',
    recommendedFinish: 'brass',
    defaultSize: '12x18',
    inStock: true,
    rating: 4.9,
    reviewCount: 142,
  },
  {
    id: 'sacred-calligraphy-horizon',
    sku: 'CH-4018',
    title: 'Sacred Calligraphy Horizon',
    titleBn: 'ইসলামিক ক্যালিগ্রাফি আর্ট',
    collection: 'Islamic Heritage',
    categories: ['islamic', 'abstract'],
    basePrice: 499,
    image: sacredCalligraphyImg,
    svgVariant: 'calligraphy',
    editionNote: 'Signature Piece',
    description:
      'Refined geometric medallions and classical calligraphic poise rendered in luminous champagne gold over deep matte obsidian. Crafted for serene prayer spaces and grand entryways.',
    materials: 'Obsidian solid mahogany · Metallic-effect archival ink · 2mm glass',
    recommendedFinish: 'obsidian',
    defaultSize: '18x24',
    inStock: true,
    rating: 5.0,
    reviewCount: 205,
  },
  {
    id: 'noir-geometry-diptych',
    sku: 'CH-3019',
    title: 'Obsidian Arch Study',
    titleBn: 'অবসিডিয়ান আর্চ স্টাডি',
    collection: 'Curated Combo Sets',
    categories: ['combo', 'abstract'],
    basePrice: 1149,
    image: obsidianArchImg,
    svgVariant: 'noir-geometry',
    editionNote: '2-Frame Set',
    description:
      'Architectural arches and celestial brass planes designed for minimalist studios, executive offices, and contemporary dining alcoves.',
    materials: 'Matched solid hardwood diptych · Crisp ivory mat · Brass D-rings',
    recommendedFinish: 'obsidian',
    defaultSize: '12x18',
    inStock: true,
    rating: 4.9,
    reviewCount: 89,
  },
];

export const COLLECTOR_REVIEWS: CollectorReview[] = [
  {
    id: 'rev-1',
    author: 'Farhana Rahman',
    location: 'Gulshan 2, Dhaka',
    workPurchased: 'Blue Gold Fluidity (24 × 36 in)',
    rating: 5,
    quote:
      'The wood joinery and anti-reflective glass look indistinguishable from an imported gallery piece. Our living room finally feels complete under warm evening lights.',
    outcome: 'Ordered a matching dining room pair 10 days later.',
    image: livingShowcaseImg,
  },
  {
    id: 'rev-2',
    author: 'Tanvir Ahmed Chowdhury',
    location: 'Nasirabad, Chattogram',
    workPurchased: 'Oceanic Gold Swirl (18 × 24 in)',
    rating: 5,
    quote:
      'Packaging arrived completely intact in Chattogram with corner guards and bubble armor. The texture depth printed in 12 colors genuinely fools guests into thinking it is hand-painted.',
    outcome: 'Delivered in 48 hours via safe courier.',
    image: oceanicGoldImg,
  },
  {
    id: 'rev-3',
    author: 'Nadia Islam',
    location: 'Dhanmondi, Dhaka',
    workPurchased: 'Royal Purple Blossom Tree (12 × 18 in)',
    rating: 5,
    quote:
      'I was worried online frame shops would use cheap plastic moulding. Chitromoy sent genuine solid wood with a clean brass hanger attached — unboxed and on my wall in three minutes.',
    outcome: 'Rated 5/5 for timber finish and color vibrancy.',
    image: purpleBlossomImg,
  },
];

export const SEEDED_ORDERS: OrderRecord[] = [
  {
    orderId: 'CH-7841',
    placedAt: '26 Dec 2026',
    customerName: 'Samira Karim',
    phone: '+8801711-XXXXXX',
    city: 'Dhaka',
    zone: 'inside-dhaka',
    address: 'Banani, Road 11, Dhaka',
    paymentMethod: 'cod',
    items: [
      {
        key: 'seed-1',
        productId: 'oceanic-gold-swirl',
        title: 'Oceanic Gold Swirl',
        image: oceanicGoldImg,
        finish: 'obsidian',
        size: '18x24',
        mat: 'wide',
        unitPrice: 1199,
        quantity: 1,
      },
    ],
    subtotal: 1199,
    discount: 0,
    shipping: 70,
    total: 1269,
    statusStep: 3,
  },
  {
    orderId: 'CH-7842',
    placedAt: '27 Dec 2026',
    customerName: 'Mahmudul Hasan',
    phone: '+8801819-XXXXXX',
    city: 'Sylhet',
    zone: 'outside-dhaka',
    address: 'Zindabazar, Sylhet',
    paymentMethod: 'bkash',
    items: [
      {
        key: 'seed-2',
        productId: 'royal-purple-blossom',
        title: 'Royal Purple Blossom Tree',
        image: purpleBlossomImg,
        finish: 'oak',
        size: '12x18',
        mat: 'slim',
        unitPrice: 699,
        quantity: 3,
      },
    ],
    subtotal: 2097,
    discount: 105,
    shipping: 130,
    total: 2122,
    statusStep: 1,
  },
];

export const ORDER_STEPS = [
  { label: 'Order Confirmed', note: 'Received by our Dhaka studio' },
  { label: 'Printing & Framing', note: '12-color pigment & solid wood joinery' },
  { label: 'Quality Inspected', note: 'Glass seal & protective corner armor' },
  { label: 'Out for Delivery', note: 'With our insured fragile courier' },
  { label: 'Delivered', note: 'Ready to unbox, hang, and admire' },
];

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'shipping',
    title: 'Shipping Policy',
    updated: 'Updated 2026',
    paragraphs: [
      'Every Chitromoy frame is hand-assembled to order inside our Dhaka workshop using triple-layer foam, hardwood corner guards, and moisture-resistant outer crating.',
      'Inside Dhaka City: 24–48 hours delivery at ৳70 flat rate. Outside Dhaka nationwide: 3–5 business days at ৳130 flat rate. Orders totaling ৳2,500 or above qualify for complimentary insured shipping.',
    ],
  },
  {
    id: 'returns',
    title: '100% Love-It Guarantee & Returns',
    updated: 'Updated 2026',
    paragraphs: [
      'If your glass arrives cracked during transit or the print tone does not meet your expectation, notify us within 72 hours with a quick photograph via WhatsApp (+8801312332110) or email (chitromoy@gmail.com).',
      'We reprint, reframe, and reship a brand-new piece entirely free of charge — as many times as required until you are genuinely proud of the wall.',
    ],
  },
  {
    id: 'glass-frame',
    title: 'About Our Solid Wood & Glass Frames',
    updated: 'Craftsmanship Notes',
    paragraphs: [
      'We never use brittle PVC, fiber, or plastic strips. Every moulding is milled from kiln-dried hardwood, finished with satin obsidian, teak oak, gesso ivory, or brushed champagne-brass tones.',
      'Prints are produced on our 12-color archival fine art press so subtle gold gradients, impasto highlights, and shadow depth remain crisp for decades behind crystal-clear 2mm float glass.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy & Terms',
    updated: 'Updated 2026',
    paragraphs: [
      'Customer names, delivery addresses, phone numbers, and uploaded custom photographs are used exclusively to fulfill your framing commission and coordinate courier delivery.',
      'Custom photos uploaded in the studio preview stay securely inside your browser session and are never published or shared without explicit collector permission.',
    ],
  },
];

export const CRAFT_PILLARS = [
  {
    index: '01',
    titleBn: 'খাঁটি কাঠের ফ্রেম',
    titleEn: 'Genuine Solid Wood Frames',
    bodyBn:
      'আমরা প্লাস্টিক বা ফাইবার নয়, খাঁটি কাঠের ফ্রেম ব্যবহার করি। ঘরের সৌন্দর্য বাড়াতে ও দেয়াল সাজাতে কাঠের ফ্রেমই দেয় প্রিমিয়াম ও দৃষ্টিনন্দন লুক।',
    bodyEn:
      'Milled exclusively from kiln-dried hardwood—never hollow plastic or fiberboard—for enduring architectural weight and refined mitered corners.',
  },
  {
    index: '02',
    titleBn: 'হ্যান্ড-পেইন্টেড মনে হয় এমন প্রিন্ট',
    titleEn: '12-Color Archival Fine Art Print',
    bodyBn:
      'আমাদের ১২ রঙের ফাইন আর্ট প্রিন্টারে প্রিন্টগুলো এতটাই নিখুঁত হয়, দেখে মনে হবে যেন শিল্পী নিজে হাতে এঁকেছেন ছবিগুলো।',
    bodyEn:
      'Extended pigment gamut reproduces subtle gold-leaf warmth, layered brushstrokes, and velvet obsidian blacks with museum clarity.',
  },
  {
    index: '03',
    titleBn: 'ভালো লাগার গ্যারান্টি',
    titleEn: '100% Free Remake Guarantee',
    bodyBn:
      'আপনার অর্ডার করা ফ্রেম যদি প্রত্যাশা অনুযায়ী না হয়, আমরা তা একদম বিনামূল্যে আবার করে দেব — যতবার প্রয়োজন, ততবার।',
    bodyEn:
      'Zero transit risk. Any glass flaw or color mismatch is rebuilt and dispatched at zero cost to you until it hangs perfectly.',
  },
];

export function formatTaka(amount: number): string {
  return `Tk ${amount.toLocaleString('en-BD', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatTakaCompact(amount: number): string {
  return `৳${Math.round(amount).toLocaleString('en-BD')}`;
}
