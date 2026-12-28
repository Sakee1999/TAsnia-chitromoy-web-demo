interface ArtworkSvgProps {
  variant: 'calligraphy' | 'triptych' | 'noir-geometry';
  className?: string;
}

/** Bespoke architectural obsidian-and-gold framed vector compositions for secondary catalog editions. */
export function ArtworkSvg({ variant, className = '' }: ArtworkSvgProps) {
  if (variant === 'calligraphy') {
    return (
      <svg
        viewBox="0 0 800 600"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Sacred Calligraphy Horizon framed gold-foil edition"
      >
        <defs>
          <radialGradient id="cg-spot" cx="50%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#2A2620" />
            <stop offset="60%" stopColor="#101013" />
            <stop offset="100%" stopColor="#070709" />
          </radialGradient>
          <linearGradient id="cg-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4E3A2" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8E6C18" />
          </linearGradient>
          <linearGradient id="cg-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="65%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#cg-spot)" />
        {/* Frame shadow */}
        <rect x="206" y="72" width="400" height="466" rx="2" fill="#000" opacity="0.55" />
        {/* Outer solid wood frame */}
        <rect x="196" y="60" width="408" height="468" fill="#17171B" stroke="#2F2C24" strokeWidth="3" />
        {/* Thin gold inner lip */}
        <rect x="216" y="80" width="368" height="428" fill="#F2EDE3" stroke="#C5A037" strokeWidth="1.5" />
        {/* Matte obsidian art field */}
        <rect x="242" y="106" width="316" height="376" fill="#0C0D10" />
        {/* Concentric Islamic star geometry */}
        <g transform="translate(400 294)">
          <circle r="118" fill="none" stroke="url(#cg-gold)" strokeWidth="1" opacity="0.45" />
          <circle r="98" fill="none" stroke="url(#cg-gold)" strokeWidth="1.2" opacity="0.7" />
          <rect x="-66" y="-66" width="132" height="132" fill="none" stroke="url(#cg-gold)" strokeWidth="1.4" />
          <rect
            x="-66"
            y="-66"
            width="132"
            height="132"
            fill="none"
            stroke="url(#cg-gold)"
            strokeWidth="1.4"
            transform="rotate(45)"
          />
          <circle r="48" fill="none" stroke="url(#cg-gold)" strokeWidth="1.8" />
          {/* Poetic crescent + vertical flourish */}
          <path
            d="M 0 -28 A 28 28 0 1 0 22 18 A 22 22 0 1 1 0 -28 Z"
            fill="url(#cg-gold)"
          />
          <line x1="-88" y1="138" x2="88" y2="138" stroke="url(#cg-gold)" strokeWidth="1" opacity="0.65" />
          <path
            d="M -40 132 Q -10 112 20 132 T 46 124"
            fill="none"
            stroke="url(#cg-gold)"
            strokeWidth="1.5"
            opacity="0.85"
          />
        </g>
        {/* Subtle glass sheen */}
        <polygon points="242,106 558,106 430,482 242,482" fill="url(#cg-glass)" />
      </svg>
    );
  }

  if (variant === 'triptych') {
    return (
      <svg
        viewBox="0 0 800 600"
        className={`w-full h-full object-cover ${className}`}
        role="img"
        aria-label="Metallic Floral 3-Piece framed triptych gallery set"
      >
        <defs>
          <radialGradient id="tr-spot" cx="50%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#26231D" />
            <stop offset="55%" stopColor="#111115" />
            <stop offset="100%" stopColor="#070709" />
          </radialGradient>
          <linearGradient id="tr-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4E3A2" />
            <stop offset="55%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8E6C18" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#tr-spot)" />
        {/* Console ledge */}
        <rect x="60" y="485" width="680" height="18" fill="#181614" />
        <rect x="60" y="485" width="680" height="1.5" fill="#D4AF37" opacity="0.22" />
        {/* Left frame */}
        <g transform="translate(88 122)">
          <rect x="6" y="10" width="184" height="316" fill="#000" opacity="0.5" />
          <rect width="184" height="316" fill="#B59029" />
          <rect x="9" y="9" width="166" height="298" fill="#EFEAE0" />
          <rect x="22" y="22" width="140" height="272" fill="#0E1114" />
          <path d="M92 260 C92 190 70 150 56 105" stroke="url(#tr-gold)" strokeWidth="1.8" fill="none" />
          <ellipse cx="64" cy="112" rx="18" ry="9" transform="rotate(-35 64 112)" fill="none" stroke="url(#tr-gold)" strokeWidth="1.5" />
          <ellipse cx="106" cy="164" rx="22" ry="10" transform="rotate(28 106 164)" fill="none" stroke="url(#tr-gold)" strokeWidth="1.5" />
          <circle cx="88" cy="188" r="14" fill="url(#tr-gold)" opacity="0.2" />
        </g>
        {/* Center frame */}
        <g transform="translate(308 102)">
          <rect x="6" y="10" width="184" height="356" fill="#000" opacity="0.55" />
          <rect width="184" height="356" fill="#B59029" />
          <rect x="9" y="9" width="166" height="338" fill="#EFEAE0" />
          <rect x="22" y="22" width="140" height="312" fill="#0D0D10" />
          <circle cx="92" cy="150" r="46" fill="url(#tr-gold)" opacity="0.24" />
          <path d="M92 308 C92 215 92 135 92 84" stroke="url(#tr-gold)" strokeWidth="2" fill="none" />
          <path d="M92 154 Q52 128 52 92 Q78 96 92 154" fill="none" stroke="url(#tr-gold)" strokeWidth="1.6" />
          <path d="M92 154 Q132 128 132 92 Q106 96 92 154" fill="none" stroke="url(#tr-gold)" strokeWidth="1.6" />
          <path d="M92 210 Q48 184 54 152 Q84 166 92 210" fill="none" stroke="url(#tr-gold)" strokeWidth="1.6" />
          <path d="M92 210 Q136 184 130 152 Q100 166 92 210" fill="none" stroke="url(#tr-gold)" strokeWidth="1.6" />
        </g>
        {/* Right frame */}
        <g transform="translate(528 122)">
          <rect x="6" y="10" width="184" height="316" fill="#000" opacity="0.5" />
          <rect width="184" height="316" fill="#B59029" />
          <rect x="9" y="9" width="166" height="298" fill="#EFEAE0" />
          <rect x="22" y="22" width="140" height="272" fill="#0E1114" />
          <path d="M92 260 C92 195 114 148 128 102" stroke="url(#tr-gold)" strokeWidth="1.8" fill="none" />
          <ellipse cx="116" cy="112" rx="18" ry="9" transform="rotate(32 116 112)" fill="none" stroke="url(#tr-gold)" strokeWidth="1.5" />
          <ellipse cx="78" cy="166" rx="22" ry="10" transform="rotate(-24 78 166)" fill="none" stroke="url(#tr-gold)" strokeWidth="1.5" />
          <circle cx="96" cy="196" r="14" fill="url(#tr-gold)" opacity="0.2" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 600"
      className={`w-full h-full object-cover ${className}`}
      role="img"
      aria-label="Obsidian Arch Study framed diptych artwork"
    >
      <defs>
        <radialGradient id="ng-spot" cx="50%" cy="25%" r="76%">
          <stop offset="0%" stopColor="#262421" />
          <stop offset="60%" stopColor="#0F0F12" />
          <stop offset="100%" stopColor="#070709" />
        </radialGradient>
        <linearGradient id="ng-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4A4" />
          <stop offset="52%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#896818" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#ng-spot)" />
      {/* Left Diptych */}
      <g transform="translate(132 108)">
        <rect x="8" y="10" width="248" height="378" fill="#000" opacity="0.55" />
        <rect width="248" height="378" fill="#17171B" stroke="#302D27" strokeWidth="2.5" />
        <rect x="14" y="14" width="220" height="350" fill="#ECE6DB" />
        <rect x="30" y="30" width="188" height="318" fill="#111216" />
        <path d="M56 318 L56 172 A68 68 0 0 1 192 172 L192 318 Z" fill="url(#ng-gold)" opacity="0.88" />
        <path d="M84 318 L84 206 A40 40 0 0 1 164 206 L164 318 Z" fill="#0C0D10" />
        <circle cx="124" cy="118" r="18" fill="#F5F0E8" opacity="0.9" />
      </g>
      {/* Right Diptych */}
      <g transform="translate(420 108)">
        <rect x="8" y="10" width="248" height="378" fill="#000" opacity="0.55" />
        <rect width="248" height="378" fill="#17171B" stroke="#302D27" strokeWidth="2.5" />
        <rect x="14" y="14" width="220" height="350" fill="#ECE6DB" />
        <rect x="30" y="30" width="188" height="318" fill="#0F1115" />
        <circle cx="124" cy="186" r="72" fill="none" stroke="url(#ng-gold)" strokeWidth="2" />
        <path d="M124 88 L124 284" stroke="url(#ng-gold)" strokeWidth="1.2" opacity="0.7" />
        <path d="M56 186 A68 68 0 0 1 192 186 Z" fill="url(#ng-gold)" opacity="0.85" />
        <rect x="74" y="256" width="100" height="58" fill="none" stroke="#F5F0E8" strokeWidth="1.2" opacity="0.4" />
      </g>
    </svg>
  );
}
