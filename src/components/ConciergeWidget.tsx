import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { STORE_CONTACT } from '../data/catalog';
import { Locale } from '../data/i18n';

interface ConciergeWidgetProps {
  locale: Locale;
}

type ConsultTopic = 'size' | 'curation' | 'combo' | 'bulk';
type RoomSpot = 'sofa' | 'bed' | 'dining' | 'office' | 'custom';

const ROOM_GUIDES: Record<
  RoomSpot,
  {
    labelEn: string;
    labelBn: string;
    sizeEn: string;
    sizeBn: string;
    noteEn: string;
    noteBn: string;
  }
> = {
  sofa: {
    labelEn: 'Above 3-Seat Sofa',
    labelBn: '৩-সিট সোফার উপরে',
    sizeEn: '24 × 36 in single, or 3 × (12 × 18 in)',
    sizeBn: '২৪ × ৩৬ ইঞ্চি (১টি), অথবা ৩ × (১২ × ১৮ ইঞ্চি)',
    noteEn: 'Aim to span 60–70% of sofa width, hung 15–20 cm above backrest.',
    noteBn: 'সোফার প্রস্থের ৬০–৭০% জুড়ে রাখুন এবং ব্যাকরেস্টের ৬–৮ ইঞ্চি উপরে ঝুলান।',
  },
  bed: {
    labelEn: 'Bedroom Headboard',
    labelBn: 'বেডরুম হেডবোর্ডের উপরে',
    sizeEn: '18 × 24 in pair, or 24 × 36 in centerpiece',
    sizeBn: '১৮ × ২৪ ইঞ্চি (২টি), অথবা ২৪ × ৩৬ ইঞ্চি (১টি)',
    noteEn: 'Matte Obsidian or Warm Teak Oak keeps evening lighting calm and glare-free.',
    noteBn: 'সন্ধ্যার আলোতে প্রশান্ত লুকের জন্য ম্যাট অবসিডিয়ান বা ওয়ার্ম টিক ওক সেরা।',
  },
  dining: {
    labelEn: 'Dining / Foyer Console',
    labelBn: 'ডাইনিং বা ফয়ার কনসোল',
    sizeEn: '18 × 24 in portrait, or 2 × (12 × 18 in)',
    sizeBn: '১৮ × ২৪ ইঞ্চি, অথবা ২ × (১২ × ১৮ ইঞ্চি)',
    noteEn: 'Keep artwork center around eye level (145 cm from floor).',
    noteBn: 'মেঝে থেকে প্রায় ৫৭ ইঞ্চি (চোখের সমান উচ্চতায়) ফ্রেমের কেন্দ্র রাখুন।',
  },
  office: {
    labelEn: 'Executive Office',
    labelBn: 'অফিস বা স্টাডি রুম',
    sizeEn: '24 × 36 in statement, or 3-piece vertical set',
    sizeBn: '২৪ × ৩৬ ইঞ্চি, অথবা ৩-পিস ভার্টিক্যাল সেট',
    noteEn: 'Champagne Brass or Matte Obsidian frames elevate dark timber desks.',
    noteBn: 'ডার্ক কাঠের ডেস্কের সাথে শ্যাম্পেইন ব্রাস বা ম্যাট অবসিডিয়ান ফ্রেম সবচেয়ে মানানসই।',
  },
  custom: {
    labelEn: 'Custom Wall Dimensions',
    labelBn: 'কাস্টম দেয়ালের মাপ',
    sizeEn: 'Share width × height on WhatsApp',
    sizeBn: 'হোয়াটসঅ্যাপে আপনার দেয়ালের মাপ পাঠান',
    noteEn: 'Our Dhaka framing team advises exact aspect ratio and mat balance.',
    noteBn: 'আমাদের ঢাকা স্টুডিও টিম সঠিক মাপ ও বর্ডার অনুপাত নির্ধারণ করে দেবে।',
  },
};

const TOPIC_OPTIONS: { id: ConsultTopic; en: string; bn: string }[] = [
  { id: 'size', en: 'Custom Size & Fit', bn: 'কাস্টম সাইজ পরামর্শ' },
  { id: 'curation', en: 'Art Curation', bn: 'আর্টওয়ার্ক নির্বাচন' },
  { id: 'combo', en: '3-Piece Wall Set', bn: '৩-পিস গ্যালারি ওয়াল' },
  { id: 'bulk', en: 'Home / Corporate Bulk', bn: 'অফিস বা বাল্ক অর্ডার' },
];

const LOCATION_OPTIONS = [
  { id: 'dhaka', en: 'Dhaka City (24–48 hrs)', bn: 'ঢাকা সিটি (২৪–৪৮ ঘণ্টা)' },
  { id: 'chattogram', en: 'Chattogram', bn: 'চট্টগ্রাম' },
  { id: 'sylhet', en: 'Sylhet', bn: 'সিলেট' },
  { id: 'nationwide', en: 'Other District (Nationwide)', bn: 'অন্যান্য জেলা (সারা বাংলাদেশ)' },
];

export function ConciergeWidget({ locale }: ConciergeWidgetProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'consult' | 'direct'>('consult');
  const [topic, setTopic] = useState<ConsultTopic>('size');
  const [roomSpot, setRoomSpot] = useState<RoomSpot>('sofa');
  const [location, setLocation] = useState('dhaka');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const guide = ROOM_GUIDES[roomSpot];

  const whatsappUrl = useMemo(() => {
    const topicText =
      TOPIC_OPTIONS.find((item) => item.id === topic)?.[locale === 'bn' ? 'bn' : 'en'] ??
      'Consultation';
    const roomText = locale === 'bn' ? guide.labelBn : guide.labelEn;
    const locText =
      LOCATION_OPTIONS.find((item) => item.id === location)?.[locale === 'bn' ? 'bn' : 'en'] ??
      'Dhaka';

    const message =
      locale === 'bn'
        ? `আসসালামু আলাইকুম চিত্রময় কনসিয়ার্জ,\nআমি একটি পরামর্শ চাই:\n• বিষয়: ${topicText}\n• স্থান: ${roomText}\n• ডেলিভারি এলাকা: ${locText}${
            note.trim() ? `\n• দেয়ালের বিবরণ: ${note.trim()}` : ''
          }`
        : `Hello Chitromoy Concierge,\nI would like a framing consultation:\n• Topic: ${topicText}\n• Placement: ${roomText}\n• Location: ${locText}${
            note.trim() ? `\n• Notes: ${note.trim()}` : ''
          }`;

    return `https://wa.me/${STORE_CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;
  }, [topic, roomSpot, location, note, locale, guide]);

  const quickShortcuts =
    locale === 'bn'
      ? [
          {
            label: 'দেয়ালের ছবি পাঠিয়ে সঠিক সাইজ জানুন',
            text: 'আসসালামু আলাইকুম, আমি আমার দেয়ালের ছবি পাঠাতে চাই সঠিক ফ্রেম সাইজ জানার জন্য।',
          },
          {
            label: 'কাস্টম ছবির ফ্রেমিং কোটেশন চান',
            text: 'আমি আমার নিজের ছবির জন্য খাঁটি কাঠের গ্লাস ফ্রেমের মূল্য জানতে চাই।',
          },
          {
            label: 'সারা দেশে ডেলিভারি ও চার্জ জানুন',
            text: 'ঢাকার বাইরে নিরাপদ ডেলিভারি সময় ও চার্জ সম্পর্কে জানতে চাই।',
          },
        ]
      : [
          {
            label: 'Send a wall photo for exact sizing advice',
            text: 'Hello Chitromoy, I would like to share a photo of my wall for sizing advice.',
          },
          {
            label: 'Request a custom photo framing quote',
            text: 'Hello Chitromoy, I would like a quote for custom solid wood framing of my photo.',
          },
          {
            label: 'Check nationwide courier & fragile packing',
            text: 'Hello Chitromoy, could you share delivery time and fragile packaging details for my district?',
          },
        ];

  const isBn = locale === 'bn';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Floating Concierge Panel */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Chitromoy WhatsApp and Live Concierge"
          className="w-[calc(100vw-2.5rem)] max-w-[388px] max-h-[calc(100vh-7.5rem)] flex flex-col bg-[#0c0c0f] border border-[#d4af37]/30 rounded-sm shadow-[0_28px_80px_-10px_rgba(0,0,0,0.92)] overflow-hidden animate-fade-up"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#12100b] border-b border-[#d4af37]/20 flex items-start justify-between gap-3 shrink-0">
            <div>
              <p
                className={`text-[10px] tracking-[0.18em] uppercase text-[#d4af37] ${
                  isBn ? 'font-bn tracking-[0.04em] normal-case text-[11px]' : ''
                }`}
              >
                {isBn ? 'ঢাকা স্টুডিও ও সারা দেশ' : 'Dhaka Studio & Nationwide'}
              </p>
              <h3
                className={`mt-1 text-[#f5f0e8] leading-tight ${
                  isBn ? 'font-bn text-[19px] font-semibold' : 'font-display text-[24px] font-medium'
                }`}
              >
                {isBn ? 'চিত্রময় কনসিয়ার্জ' : 'Private Framing Concierge'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isBn ? 'কনসিয়ার্জ বন্ধ করুন' : 'Close concierge'}
              className="p-1.5 text-[#a8a296] hover:text-[#f5f0e8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="px-5 pt-3 bg-[#0c0c0f] border-b border-white/[0.08] flex gap-6 shrink-0">
            <button
              type="button"
              onClick={() => setTab('consult')}
              className={`pb-3 text-[12px] font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                isBn ? 'font-bn' : ''
              } ${
                tab === 'consult'
                  ? 'border-[#d4af37] text-[#e5c76b]'
                  : 'border-transparent text-[#9c968b] hover:text-[#f5f0e8]'
              }`}
            >
              {isBn ? 'সাইজ ও আর্ট পরামর্শ' : 'Size & Art Consult'}
            </button>
            <button
              type="button"
              onClick={() => setTab('direct')}
              className={`pb-3 text-[12px] font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                isBn ? 'font-bn' : ''
              } ${
                tab === 'direct'
                  ? 'border-[#d4af37] text-[#e5c76b]'
                  : 'border-transparent text-[#9c968b] hover:text-[#f5f0e8]'
              }`}
            >
              {isBn ? 'সরাসরি যোগাযোগ' : 'Direct Channels'}
            </button>
          </div>

          {/* Panel Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {tab === 'consult' ? (
              <div className="space-y-4">
                {/* Topic selector */}
                <div>
                  <p
                    className={`text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2 ${
                      isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                    }`}
                  >
                    {isBn ? 'কোন বিষয়ে সাহায্য প্রয়োজন?' : 'How may we advise you?'}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {TOPIC_OPTIONS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTopic(item.id)}
                        className={`px-2.5 py-2 text-[11px] rounded-sm border text-left transition-colors cursor-pointer truncate ${
                          isBn ? 'font-bn' : ''
                        } ${
                          topic === item.id
                            ? 'border-[#d4af37] bg-[#1a1813] text-[#f5f0e8]'
                            : 'border-white/[0.08] bg-[#131317] text-[#a8a296] hover:border-white/25'
                        }`}
                      >
                        {isBn ? item.bn : item.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Placement selector */}
                <div>
                  <label
                    htmlFor="concierge-spot"
                    className={`block text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-1.5 ${
                      isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                    }`}
                  >
                    {isBn ? 'কোথায় ফ্রেমটি ঝুলাবেন?' : 'Wall Placement'}
                  </label>
                  <select
                    id="concierge-spot"
                    value={roomSpot}
                    onChange={(e) => setRoomSpot(e.target.value as RoomSpot)}
                    className={`w-full h-10 px-3 bg-[#131317] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[12px] text-[#f5f0e8] outline-none ${
                      isBn ? 'font-bn' : ''
                    }`}
                  >
                    {(Object.keys(ROOM_GUIDES) as RoomSpot[]).map((key) => (
                      <option key={key} value={key} className="bg-[#121216] text-[#f5f0e8]">
                        {isBn ? ROOM_GUIDES[key].labelBn : ROOM_GUIDES[key].labelEn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Live proportion recommendation */}
                <div className="p-3.5 bg-[#12100b] border border-[#d4af37]/25 rounded-sm">
                  <div className="flex items-center gap-2 text-[11px] text-[#e5c76b] font-medium">
                    <Ruler className="w-3.5 h-3.5 shrink-0" />
                    <span className={isBn ? 'font-bn' : ''}>
                      {isBn ? 'প্রস্তাবিত ফ্রেম মাপ' : 'Recommended Wall Scale'}
                    </span>
                  </div>
                  <p className={`mt-1 text-[13px] font-medium text-[#f5f0e8] tabular-nums ${isBn ? 'font-bn' : ''}`}>
                    {isBn ? guide.sizeBn : guide.sizeEn}
                  </p>
                  <p className={`mt-1 text-[11px] leading-[1.55] text-[#b9b2a4] ${isBn ? 'font-bn' : ''}`}>
                    {isBn ? guide.noteBn : guide.noteEn}
                  </p>
                </div>

                {/* Location */}
                <div>
                  <label
                    htmlFor="concierge-city"
                    className={`block text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-1.5 ${
                      isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                    }`}
                  >
                    {isBn ? 'ডেলিভারি এলাকা' : 'Delivery City'}
                  </label>
                  <select
                    id="concierge-city"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={`w-full h-10 px-3 bg-[#131317] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[12px] text-[#f5f0e8] outline-none ${
                      isBn ? 'font-bn' : ''
                    }`}
                  >
                    {LOCATION_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id} className="bg-[#121216] text-[#f5f0e8]">
                        {isBn ? opt.bn : opt.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional note */}
                <div>
                  <label
                    htmlFor="concierge-note"
                    className={`block text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-1.5 ${
                      isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                    }`}
                  >
                    {isBn ? 'দেয়ালের রঙ বা মাপ (ঐচ্ছিক)' : 'Wall Color or Dimensions (Optional)'}
                  </label>
                  <textarea
                    id="concierge-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      isBn
                        ? 'যেমন: অফ-হোয়াইট দেয়াল, ৬ ফুট চওড়া...'
                        : 'e.g. warm ivory wall, 6 ft wide...'
                    }
                    className={`w-full p-2.5 bg-[#131317] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[12px] text-[#f5f0e8] placeholder:text-[#7a746a] outline-none resize-none ${
                      isBn ? 'font-bn' : ''
                    }`}
                  />
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-gold w-full py-3 rounded-sm text-[12px] font-semibold tracking-[0.06em] flex items-center justify-center gap-2 ${
                    isBn ? 'font-bn' : ''
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isBn ? 'হোয়াটসঅ্যাপে পরামর্শ নিন' : 'Continue on WhatsApp'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Quick WhatsApp prompts */}
                <div>
                  <p
                    className={`text-[11px] tracking-[0.12em] uppercase text-[#a8a296] mb-2.5 ${
                      isBn ? 'font-bn normal-case tracking-[0.02em]' : ''
                    }`}
                  >
                    {isBn ? 'দ্রুত হোয়াটসঅ্যাপ বার্তা' : 'Quick WhatsApp Inquiries'}
                  </p>
                  <div className="space-y-2">
                    {quickShortcuts.map((shortcut) => (
                      <a
                        key={shortcut.label}
                        href={`https://wa.me/${STORE_CONTACT.phoneRaw}?text=${encodeURIComponent(
                          shortcut.text
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#131317] border border-white/[0.08] hover:border-[#d4af37]/50 rounded-sm text-[12px] text-[#e6dfd3] hover:text-[#e5c76b] transition-colors ${
                          isBn ? 'font-bn' : ''
                        }`}
                      >
                        <span className="truncate">{shortcut.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#d4af37]" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Direct Contact Lines */}
                <div className="pt-4 border-t border-white/[0.08] space-y-3 text-[12px] text-[#c7c1b6]">
                  <a
                    href={`tel:${STORE_CONTACT.phone}`}
                    className="flex items-center gap-3 hover:text-[#e5c76b] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span className="tabular-nums">{STORE_CONTACT.phone}</span>
                  </a>
                  <a
                    href={`mailto:${STORE_CONTACT.email}`}
                    className="flex items-center gap-3 hover:text-[#e5c76b] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span>{STORE_CONTACT.email}</span>
                  </a>
                  <p className="flex items-start gap-3 text-[#9c968b]">
                    <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>{STORE_CONTACT.studioAddress}</span>
                  </p>
                  <p className="flex items-center gap-3 text-[#9c968b]">
                    <Clock className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span className={isBn ? 'font-bn' : ''}>
                      {isBn
                        ? 'প্রতিদিন সকাল ১০টা – রাত ১০টা (ঢাকা)'
                        : 'Daily · 10:00 AM – 10:00 PM BST'}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Collapsed Floating Luxury Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={isBn ? 'কনসিয়ার্জ খুলুন' : 'Open Chitromoy WhatsApp concierge'}
        className={`group flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full border transition-all duration-200 shadow-[0_14px_38px_rgba(0,0,0,0.75)] cursor-pointer ${
          open
            ? 'bg-[#d4af37] border-[#e5c76b] text-[#09090b]'
            : 'bg-[#100f0b]/95 backdrop-blur-md border-[#d4af37]/55 text-[#f5f0e8] hover:border-[#e5c76b] hover:-translate-y-0.5'
        }`}
      >
        {open ? (
          <X className="w-4 h-4 shrink-0" />
        ) : (
          <MessageCircle className="w-4 h-4 text-[#d4af37] shrink-0" />
        )}
        <span
          className={`text-[12px] font-medium tracking-[0.04em] whitespace-nowrap ${
            isBn ? 'font-bn' : ''
          }`}
        >
          {open
            ? isBn
              ? 'বন্ধ করুন'
              : 'Close'
            : isBn
            ? 'কনসিয়ার্জ'
            : 'Concierge'}
        </span>
      </button>
    </div>
  );
}
