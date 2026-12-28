export type ArtworkCategory =
  | 'all'
  | 'best-sellers'
  | 'floral'
  | 'abstract'
  | 'landscape'
  | 'combo'
  | 'islamic';

export type FrameFinishId = 'obsidian' | 'oak' | 'ivory' | 'brass';

export type MatStyleId = 'wide' | 'slim' | 'bleed';

export type ArtworkSizeId = '8x12' | '12x18' | '18x24' | '24x36';

export interface FrameFinish {
  id: FrameFinishId;
  name: string;
  swatch: string;
  borderHex: string;
  accentHex: string;
  description: string;
}

export interface ArtworkSizeOption {
  id: ArtworkSizeId;
  label: string;
  dimensionsCm: string;
  priceMultiplier: number;
  baseAdd: number;
}

export interface ArtworkItem {
  id: string;
  sku: string;
  title: string;
  titleBn: string;
  collection: string;
  categories: Exclude<ArtworkCategory, 'all'>[];
  basePrice: number;
  image?: string;
  svgVariant?: 'calligraphy' | 'triptych' | 'noir-geometry';
  editionNote?: string;
  description: string;
  materials: string;
  recommendedFinish: FrameFinishId;
  defaultSize: ArtworkSizeId;
  inStock: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  image?: string;
  customImageUrl?: string;
  svgVariant?: 'calligraphy' | 'triptych' | 'noir-geometry';
  finish: FrameFinishId;
  size: ArtworkSizeId;
  mat: MatStyleId;
  unitPrice: number;
  quantity: number;
  isCustom?: boolean;
}

export type GiftWrapStyleId = 'obsidian-gold' | 'ivory-champagne' | 'emerald-brass';

export type GiftOccasionId =
  | 'housewarming'
  | 'wedding'
  | 'eid'
  | 'anniversary'
  | 'birthday'
  | 'custom';

export interface GiftOptions {
  enabled: boolean;
  wrapStyle: GiftWrapStyleId;
  occasion: GiftOccasionId;
  recipientName: string;
  senderName: string;
  message: string;
  hidePricesOnSlip: boolean;
}

export interface OrderRecord {
  orderId: string;
  placedAt: string;
  customerName: string;
  phone: string;
  city: string;
  zone: 'inside-dhaka' | 'outside-dhaka';
  address: string;
  paymentMethod: 'cod' | 'bkash' | 'card';
  items: CartItem[];
  subtotal: number;
  discount: number;
  giftFee?: number;
  gift?: GiftOptions;
  shipping: number;
  total: number;
  statusStep: number; // 0: Confirmed, 1: Crafting & Framing, 2: Quality Inspected, 3: Out for Delivery, 4: Delivered
}

export interface PolicyDocument {
  id: string;
  title: string;
  updated: string;
  paragraphs: string[];
}

export interface CollectorReview {
  id: string;
  author: string;
  location: string;
  workPurchased: string;
  rating: number;
  quote: string;
  outcome: string;
  image: string;
}
