import { Mail, MessageCircle, Phone, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { POLICY_DOCUMENTS, STORE_CONTACT } from '../data/catalog';
import { Locale, Translations } from '../data/i18n';
import { PolicyDocument } from '../types/store';

interface FooterProps {
  locale: Locale;
  t: Translations['footer'];
}

export function Footer({ locale, t }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyDocument | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="bg-[#060607] border-t border-[#d4af37]/15 pt-16 pb-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/[0.07]">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <p className="font-display text-[28px] tracking-[0.18em] text-[#f5f0e8]">
                CHITROMOY
              </p>
              <p className="font-bn mt-2 text-[14px] text-[#c9b270]">
                {t.tagline}
              </p>
              <p className={`mt-4 text-[13px] leading-[1.68] text-[#918b80] max-w-[34ch] ${locale === 'bn' ? 'font-bn' : ''}`}>
                {t.about}
              </p>
              <div className="mt-5 space-y-2 text-[13px] text-[#c7c1b6]">
                <a
                  href={`tel:${STORE_CONTACT.phone}`}
                  className="flex items-center gap-2.5 hover:text-[#e5c76b] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span className="tabular-nums">{STORE_CONTACT.phone}</span>
                </a>
                <a
                  href={`mailto:${STORE_CONTACT.email}`}
                  className="flex items-center gap-2.5 hover:text-[#e5c76b] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{STORE_CONTACT.email}</span>
                </a>
              </div>
            </div>

            {/* Help & Policies */}
            <div className="lg:col-span-2">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#e5c76b] mb-4">
                Collector Care
              </p>
              <ul className="space-y-2.5 text-[13px] text-[#a8a296]">
                {POLICY_DOCUMENTS.map((doc) => (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => setActivePolicy(doc)}
                      className="hover:text-[#f5f0e8] transition-colors text-left cursor-pointer"
                    >
                      {doc.title.replace(' & Returns', '')}
                    </button>
                  </li>
                ))}
                <li>
                  <a href="#track-order" className="hover:text-[#f5f0e8] transition-colors">
                    Track Your Order
                  </a>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#e5c76b] mb-4">
                Gallery
              </p>
              <ul className="space-y-2.5 text-[13px] text-[#a8a296]">
                <li>
                  <a href="#best-sellers" className="hover:text-[#f5f0e8] transition-colors">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="#collections" className="hover:text-[#f5f0e8] transition-colors">
                    All Collections
                  </a>
                </li>
                <li>
                  <a href="#custom-studio" className="hover:text-[#f5f0e8] transition-colors">
                    Custom Frame Studio
                  </a>
                </li>
                <li>
                  <a href="#showcases" className="hover:text-[#f5f0e8] transition-colors">
                    Residence Showcases
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-4">
              <p className={`text-[12px] tracking-[0.14em] uppercase text-[#e5c76b] mb-4 ${locale === 'bn' ? 'font-bn tracking-[0.04em] normal-case' : ''}`}>
                {t.releasesHeading}
              </p>
              <p className={`text-[13px] leading-[1.6] text-[#a8a296] mb-4 ${locale === 'bn' ? 'font-bn' : ''}`}>
                {t.releasesBody}
              </p>
              {subscribed ? (
                <p className={`py-3 px-4 border border-[#d4af37]/40 bg-[#12100b] rounded-sm text-[13px] text-[#e5c76b] ${locale === 'bn' ? 'font-bn' : ''}`}>
                  {t.joinedText}
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 h-11 px-3.5 bg-[#121216] border border-white/[0.12] focus:border-[#d4af37] rounded-sm text-[13px] text-[#f5f0e8] placeholder:text-[#7f7a70] outline-none"
                  />
                  <button
                    type="submit"
                    className={`btn-gold h-11 px-5 rounded-sm text-[12px] font-semibold tracking-[0.06em] whitespace-nowrap cursor-pointer ${locale === 'bn' ? 'font-bn' : ''}`}
                  >
                    {t.joinBtn}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Copyright & Payment Methods */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8d877c]">
            <p className={locale === 'bn' ? 'font-bn' : ''}>{t.copyright}</p>
            <div className="flex flex-wrap items-center gap-3 tracking-[0.06em] text-[11px] text-[#b9b2a4]">
              <span>COD</span>
              <span aria-hidden="true">·</span>
              <span>bKash</span>
              <span aria-hidden="true">·</span>
              <span>Nagad</span>
              <span aria-hidden="true">·</span>
              <span>VISA</span>
              <span aria-hidden="true">·</span>
              <span>Mastercard</span>
              <span aria-hidden="true">·</span>
              <span>AMEX</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Discreet WhatsApp Concierge button */}
      <a
        href={`https://wa.me/${STORE_CONTACT.phoneRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Chitromoy concierge on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#12100b]/95 border border-[#d4af37]/50 text-[#e5c76b] hover:bg-[#d4af37] hover:text-[#09090b] shadow-[0_12px_32px_rgba(0,0,0,0.6)] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePolicy.title}
          onClick={() => setActivePolicy(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] bg-[#0e0e11] border border-[#d4af37]/25 rounded-sm p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#d4af37]">
                  {activePolicy.updated}
                </p>
                <h3 className="mt-1 font-display text-[28px] text-[#f5f0e8]">
                  {activePolicy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="p-1 text-[#a8a296] hover:text-[#f5f0e8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-[14px] leading-[1.7] text-[#c7c1b6]">
              {activePolicy.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="mt-7 w-full py-2.5 border border-[#d4af37]/40 text-[#e5c76b] hover:bg-[#d4af37] hover:text-[#09090b] text-[12px] font-semibold tracking-[0.06em] rounded-sm transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
