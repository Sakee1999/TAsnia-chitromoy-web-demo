export type Locale = 'en' | 'bn';

export interface Translations {
  banner: {
    text: string;
    dismissLabel: string;
  };
  nav: {
    collections: string;
    comboBuilder: string;
    customStudio: string;
    compareFinishes: string;
    trackOrder: string;
    bag: string;
  };
  hero: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitleBn: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    ratingText: string;
    guaranteeNote: string;
  };
  proof: { value: string; label: string }[];
  collections: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    searchPlaceholder: string;
    saved: string;
    from: string;
    customize: string;
    quickAdd: string;
    emptyTitle: string;
    emptyBody: string;
    resetBtn: string;
  };
  combo: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    slotLeft: string;
    slotCenter: string;
    slotRight: string;
    wallLabel: string;
    frameFinishLabel: string;
    sizeLabel: string;
    matLabel: string;
    regularPrice: string;
    bundleDiscount: string;
    bundleTotal: string;
    addBundleBtn: string;
    shuffleBtn: string;
    lightingDay: string;
    lightingEvening: string;
    lightingGallery: string;
  };
  compare: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    artworkLabel: string;
    inspectLabel: string;
    fullView: string;
    cornerDetail: string;
    selectForStudio: string;
    specFinish: string;
    specWood: string;
    specBestWall: string;
    specSheen: string;
  };
  custom: {
    kicker: string;
    title: string;
    subtitle: string;
    livePreview: string;
    stepArt: string;
    uploadBtn: string;
    changeBtn: string;
    orTestWith: string;
    stepFinish: string;
    stepMat: string;
    stepSize: string;
    commissionTotal: string;
    includesNote: string;
    addBtn: string;
  };
  showcase: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    featuredTag: string;
    featuredMeta: string;
    shopPiece: string;
    whyKicker: string;
    whyTitleStart: string;
    whyTitleAccent: string;
    trackKicker: string;
    trackTitle: string;
    trackSubtitle: string;
    trackPlaceholder: string;
    trackBtn: string;
    sampleIds: string;
  };
  bag: {
    title: string;
    checkoutTitle: string;
    confirmedTitle: string;
    emptyTitle: string;
    emptyBody: string;
    exploreBtn: string;
    subtotal: string;
    delivery: string;
    complimentary: string;
    total: string;
    checkoutBtn: string;
    confirmOrderBtn: string;
    payableTotal: string;
    tierUnlocked: string;
    nextTierHint: string;
    freeShipUnlocked: string;
    freeShipHint: string;
  };
  footer: {
    tagline: string;
    about: string;
    careHeading: string;
    galleryHeading: string;
    releasesHeading: string;
    releasesBody: string;
    emailPlaceholder: string;
    joinBtn: string;
    joinedText: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    banner: {
      text: 'Tiered Privilege: Save 5% on 2 frames · 10% on 3 · 15% on 5+',
      dismissLabel: 'Dismiss announcement',
    },
    nav: {
      collections: 'Collections',
      comboBuilder: 'Combo Builder',
      customStudio: 'Custom Frame',
      compareFinishes: 'Compare Frames',
      trackOrder: 'Track Order',
      bag: 'Bag',
    },
    hero: {
      kicker: 'Fine Art Glass Frames · Dhaka, Bangladesh',
      titleStart: 'Unbox, Hang, Admire —',
      titleAccent: 'Art Made Easy',
      subtitleBn: 'আপনার দেয়ালে আভিজাত্যের ছোঁয়া',
      description:
        'Museum-grade wall art engineered for modern interiors. Genuine kiln-dried wood frames, 12-color pigment depth, and crystal anti-reflective glass — ready to hang in minutes.',
      primaryCta: 'Shop Best Sellers',
      secondaryCta: 'Build 3-Piece Wall Set',
      ratingText: '7,500+ Happy Customers',
      guaranteeNote: 'Free remake guarantee',
    },
    proof: [
      { value: '7,500+', label: 'Happy Homes Across Bangladesh' },
      { value: '4.9 / 5', label: 'Verified Collector Rating' },
      { value: 'Up to 15%', label: 'Automatic Bundle Privilege' },
      { value: '100% Wood', label: 'Solid Hardwood · Zero Plastic' },
    ],
    collections: {
      kicker: 'Curated Gallery Catalogue',
      titleStart: 'Most Loved',
      titleAccent: '& Best Sellers',
      subtitle:
        'Select any edition to customize solid wood finish, archival mat width, and wall scale with live price calculation.',
      searchPlaceholder: 'Search artwork or theme...',
      saved: 'Saved',
      from: 'From',
      customize: 'Customize Frame',
      quickAdd: 'Quick Add',
      emptyTitle: 'No matching works found',
      emptyBody: 'Try resetting your filters or explore our full curated gallery.',
      resetBtn: 'Show All Works',
    },
    combo: {
      kicker: 'Interactive Wall Designer',
      titleStart: 'Build Your',
      titleAccent: '3-Piece Combo Wall',
      subtitle:
        'Pair any three artworks above a sofa-scale wall preview, harmonize your wood moulding, and automatically unlock 10% off the complete gallery trio.',
      slotLeft: 'Left Piece',
      slotCenter: 'Center Anchor',
      slotRight: 'Right Piece',
      wallLabel: 'Wall Tone',
      frameFinishLabel: 'Unified Frame Moulding',
      sizeLabel: 'Scale (Each Frame)',
      matLabel: 'Archival Mat Style',
      regularPrice: 'Regular Total (3 frames)',
      bundleDiscount: '10% Trio Privilege',
      bundleTotal: 'Combo Set Total',
      addBundleBtn: 'Add 3-Piece Set to Bag',
      shuffleBtn: 'Curate Pairing',
      lightingDay: 'Warm Cove',
      lightingEvening: 'Evening Gallery',
      lightingGallery: 'Daylight Neutral',
    },
    compare: {
      kicker: 'Material Transparency',
      titleStart: 'Compare Frame Finishes',
      titleAccent: 'Side by Side',
      subtitle:
        'Evaluate all four solid hardwood mouldings holding the exact same artwork before choosing. Toggle corner detail to inspect mitered wood joinery and lip bevel.',
      artworkLabel: 'Preview Artwork',
      inspectLabel: 'Inspection View',
      fullView: 'Full Frame',
      cornerDetail: 'Corner Joinery',
      selectForStudio: 'Use in Combo Builder',
      specFinish: 'Finish',
      specWood: 'Timber & Coating',
      specBestWall: 'Ideal Wall Color',
      specSheen: 'Surface Sheen',
    },
    custom: {
      kicker: 'Bespoke Framing Studio',
      title: 'Frame Your Own Photograph',
      subtitle:
        'Upload any portrait, wedding memory, or calligraphy file to preview it inside our solid wood moulding and archival mat board before commissioning.',
      livePreview: 'Live Wall Preview',
      stepArt: '1. Choose Your Artwork',
      uploadBtn: 'Upload Your Photo',
      changeBtn: 'Change Your Photo',
      orTestWith: 'Or test with:',
      stepFinish: '2. Solid Wood Finish',
      stepMat: '3. Archival Border Style',
      stepSize: '4. Frame Dimensions',
      commissionTotal: 'Commission Total',
      includesNote: 'Includes 2mm glass & brass hanging kit',
      addBtn: 'Add Custom Frame to Bag',
    },
    showcase: {
      kicker: '#Chitromoy In Real Homes',
      titleStart: 'Styled Inside',
      titleAccent: 'Private Residences',
      subtitle:
        'Share a photograph of your finished wall to be featured in our seasonal collector journal and receive insider exhibition privileges.',
      featuredTag: 'Featured Residence · Gulshan 2, Dhaka',
      featuredMeta: 'Champagne Brass solid wood moulding · Anti-reflective glass',
      shopPiece: 'Shop This Piece',
      whyKicker: 'Why Collectors Choose Chitromoy',
      whyTitleStart: 'Built Like a Gallery Piece,',
      whyTitleAccent: 'Priced for Home',
      trackKicker: 'Concierge Fulfillment',
      trackTitle: 'Track Your Order',
      trackSubtitle:
        'Follow your piece from our 12-color printing press to solid wood joinery and insured fragile courier delivery.',
      trackPlaceholder: 'e.g. CH-7841',
      trackBtn: 'Track',
      sampleIds: 'Sample IDs:',
    },
    bag: {
      title: 'Your Bag',
      checkoutTitle: 'Delivery Details',
      confirmedTitle: 'Order Confirmed',
      emptyTitle: 'Your bag is empty',
      emptyBody: 'Add 2 frames for 5% off, 3 for 10% off, or 5+ frames for 15% off automatically.',
      exploreBtn: 'Explore Collection',
      subtotal: 'Subtotal',
      delivery: 'Insured Delivery',
      complimentary: 'Complimentary',
      total: 'Total',
      checkoutBtn: 'Proceed to Checkout',
      confirmOrderBtn: 'Confirm Order',
      payableTotal: 'Payable Total',
      tierUnlocked: 'privilege unlocked',
      nextTierHint: 'more for',
      freeShipUnlocked: 'Complimentary nationwide delivery unlocked.',
      freeShipHint: 'more for complimentary delivery.',
    },
    footer: {
      tagline: 'আপনার দেয়ালে আভিজাত্যের ছোঁয়া',
      about:
        'Genuine kiln-dried wood frames, 12-color archival pigment prints, and museum float glass crafted in Dhaka and delivered across Bangladesh.',
      careHeading: 'Collector Care',
      galleryHeading: 'Gallery',
      releasesHeading: 'Private Releases',
      releasesBody:
        'Receive new edition releases, curated wall pairing guides, and subscriber-only privileges.',
      emailPlaceholder: 'Enter email address',
      joinBtn: 'Join',
      joinedText: 'You are on the list. Welcome to the Chitromoy Collector Circle.',
      copyright: '© 2026 CHITROMOY. All Rights Reserved. Crafted With Passion And Powered By Excellence.',
    },
  },
  bn: {
    banner: {
      text: 'বান্ডেল ছাড়: ২টি ফ্রেমে ৫% · ৩টিতে ১০% · ৫+ ফ্রেমে স্বয়ংক্রিয় ১৫% ছাড়',
      dismissLabel: 'ঘোষণা বন্ধ করুন',
    },
    nav: {
      collections: 'কালেকশন',
      comboBuilder: 'কম্বো বিল্ডার',
      customStudio: 'কাস্টম ফ্রেম',
      compareFinishes: 'ফ্রেম তুলনা',
      trackOrder: 'অর্ডার ট্র্যাক',
      bag: 'ব্যাগ',
    },
    hero: {
      kicker: 'প্রিমিয়াম গ্লাস ফ্রেম ওয়াল আর্ট · ঢাকা, বাংলাদেশ',
      titleStart: 'আনবক্স করুন, ঝুলান, উপভোগ করুন —',
      titleAccent: 'দেয়ালে আভিজাত্যের ছোঁয়া',
      subtitleBn: 'খাঁটি কাঠের ফ্রেম ও ১২ রঙের ফাইন আর্ট প্রিন্ট',
      description:
        'আধুনিক ঘরের জন্য তৈরি মিউজিয়াম-গ্রেড ওয়াল আর্ট। খাঁটি কাঠের ফ্রেম, ১২ রঙের প্রিমিয়াম প্রিন্ট এবং অ্যান্টি-রিফ্লেক্টিভ গ্লাস — মিনিটেই দেয়াল সাজান।',
      primaryCta: 'বেস্ট সেলার দেখুন',
      secondaryCta: '৩-পিস কম্বো ওয়াল সাজান',
      ratingText: '৭,৫০০+ সন্তুষ্ট গ্রাহক',
      guaranteeNote: 'ফ্রি রিমেক গ্যারান্টি',
    },
    proof: [
      { value: '৭,৫০০+', label: 'সারা বাংলাদেশে সন্তুষ্ট পরিবার' },
      { value: '৪.৯ / ৫', label: 'ভেরিফায়েড ক্রেতা রেটিং' },
      { value: '১৫% পর্যন্ত', label: 'স্বয়ংক্রিয় বান্ডেল ছাড়' },
      { value: '১০০% কাঠ', label: 'খাঁটি কাঠের ফ্রেম · প্লাস্টিক নয়' },
    ],
    collections: {
      kicker: 'কিউরেটেড গ্যালারি কালেকশন',
      titleStart: 'সর্বাধিক প্রিয় ও',
      titleAccent: 'বেস্ট সেলার',
      subtitle:
        'যেকোনো আর্টওয়ার্কে ক্লিক করে কাঠের ফ্রেমের রঙ, বর্ডার এবং সাইজ অনুযায়ী লাইভ মূল্য দেখুন।',
      searchPlaceholder: 'আর্টওয়ার্ক বা থিম খুঁজুন...',
      saved: 'পছন্দ',
      from: 'শুরু',
      customize: 'ফ্রেম কাস্টমাইজ',
      quickAdd: 'দ্রুত যোগ করুন',
      emptyTitle: 'কোনো আর্টওয়ার্ক পাওয়া যায়নি',
      emptyBody: 'ফিল্টার রিসেট করুন অথবা সম্পূর্ণ কালেকশন ঘুরে দেখুন।',
      resetBtn: 'সব আর্টওয়ার্ক দেখুন',
    },
    combo: {
      kicker: 'ইন্টারেক্টিভ ওয়াল ডিজাইনার',
      titleStart: 'নিজেই সাজান আপনার',
      titleAccent: '৩-পিস কম্বো ওয়াল',
      subtitle:
        'সোফার মাপে দেয়ালে যেকোনো ৩টি আর্টওয়ার্ক পাশাপাশি দেখুন, পছন্দের কাঠের ফ্রেম বাছুন এবং সরাসরি ১০% বান্ডেল ছাড় পান।',
      slotLeft: 'বাম পাশের ফ্রেম',
      slotCenter: 'মাঝের মূল ফ্রেম',
      slotRight: 'ডান পাশের ফ্রেম',
      wallLabel: 'দেয়ালের রঙ',
      frameFinishLabel: 'একই ফ্রেম ফিনিশ',
      sizeLabel: 'সাইজ (প্রতিটি ফ্রেম)',
      matLabel: 'বর্ডার স্টাইল',
      regularPrice: 'নিয়মিত মূল্য (৩টি ফ্রেম)',
      bundleDiscount: '১০% কম্বো ছাড়',
      bundleTotal: 'কম্বো সেট মূল্য',
      addBundleBtn: '৩-পিস সেট ব্যাগে যোগ করুন',
      shuffleBtn: 'নতুন কম্বিনেশন',
      lightingDay: 'ওয়ার্ম লাইট',
      lightingEvening: 'সন্ধ্যার গ্যালারি',
      lightingGallery: 'ডেলাইট',
    },
    compare: {
      kicker: 'কাঠের মান ও তুলনা',
      titleStart: 'ফ্রেম ফিনিশ',
      titleAccent: 'পাশাপাশি তুলনা করুন',
      subtitle:
        'একই আর্টওয়ার্কে আমাদের ৪টি খাঁটি কাঠের ফিনিশ পাশাপাশি দেখে সিদ্ধান্ত নিন। কর্নার ডিটেইলে ক্লিক করে কাঠের জয়েন্ট দেখুন।',
      artworkLabel: 'প্রিভিউ আর্টওয়ার্ক',
      inspectLabel: 'ভিউ মোড',
      fullView: 'সম্পূর্ণ ফ্রেম',
      cornerDetail: 'কর্নার জয়েন্ট',
      selectForStudio: 'কম্বো বিল্ডারে ব্যবহার করুন',
      specFinish: 'ফিনিশ',
      specWood: 'কাঠ ও কোটিং',
      specBestWall: 'মানানসই দেয়াল',
      specSheen: 'সারফেস গ্লস',
    },
    custom: {
      kicker: 'কাস্টম ফ্রেমিং স্টুডিও',
      title: 'আপনার ছবিতে ফ্রেম!',
      subtitle:
        'যেকোনো পোর্ট্রেট, পারিবারিক ছবি বা ক্যালিগ্রাফি আপলোড করে অর্ডারের আগেই খাঁটি কাঠের ফ্রেমে লাইভ দেখে নিন।',
      livePreview: 'লাইভ ওয়াল প্রিভিউ',
      stepArt: '১. ছবি নির্বাচন করুন',
      uploadBtn: 'আপনার ছবি আপলোড করুন',
      changeBtn: 'অন্য ছবি দিন',
      orTestWith: 'অথবা টেস্ট করুন:',
      stepFinish: '২. খাঁটি কাঠের ফিনিশ',
      stepMat: '৩. বর্ডার স্টাইল',
      stepSize: '৪. ফ্রেমের সাইজ',
      commissionTotal: 'মোট মূল্য',
      includesNote: '২মিমি গ্লাস ও হ্যাঙ্গিং কিট সহ',
      addBtn: 'কাস্টম ফ্রেম ব্যাগে যোগ করুন',
    },
    showcase: {
      kicker: '#Chitromoy গ্রাহকদের ঘরে',
      titleStart: 'গ্রাহকদের',
      titleAccent: 'আসল দেয়ালের ছবি',
      subtitle:
        'আমাদের ফ্রেম দিয়ে সাজানো আপনার দেয়ালের ছবি শেয়ার করুন ও পরবর্তী কালেকশনে বিশেষ সুবিধা পান।',
      featuredTag: 'ফিচার্ড হোম · গুলশান ২, ঢাকা',
      featuredMeta: 'শ্যাম্পেইন ব্রাস কাঠের ফ্রেম · অ্যান্টি-রিফ্লেক্টিভ গ্লাস',
      shopPiece: 'এই আর্টওয়ার্কটি কিনুন',
      whyKicker: 'কেন চিত্রময় সেরা?',
      whyTitleStart: 'গ্যালারি মানের কাজ,',
      whyTitleAccent: 'সাধ্যের মধ্যে দাম',
      trackKicker: 'অর্ডার স্ট্যাটাস',
      trackTitle: 'আপনার অর্ডার ট্র্যাক করুন',
      trackSubtitle:
        '১২ রঙের প্রিন্টিং থেকে কাঠের ফ্রেমিং ও নিরাপদ ডেলিভারি পর্যন্ত প্রতিটি ধাপ লাইভ দেখুন।',
      trackPlaceholder: 'যেমন: CH-7841',
      trackBtn: 'ট্র্যাক করুন',
      sampleIds: 'নমুনা আইডি:',
    },
    bag: {
      title: 'আপনার ব্যাগ',
      checkoutTitle: 'ডেলিভারি তথ্য',
      confirmedTitle: 'অর্ডার নিশ্চিত হয়েছে',
      emptyTitle: 'আপনার ব্যাগ খালি',
      emptyBody: '২টি ফ্রেমে ৫%, ৩টিতে ১০%, এবং ৫+ ফ্রেমে স্বয়ংক্রিয় ১৫% ছাড় পান।',
      exploreBtn: 'কালেকশন দেখুন',
      subtotal: 'মোট পণ্যমূল্য',
      delivery: 'নিরাপদ ডেলিভারি',
      complimentary: 'ফ্রি',
      total: 'সর্বমোট',
      checkoutBtn: 'চেকআউট করুন',
      confirmOrderBtn: 'অর্ডার কনফার্ম করুন',
      payableTotal: 'মোট প্রদেয়',
      tierUnlocked: 'ছাড় সক্রিয় হয়েছে',
      nextTierHint: 'আরও যোগ করলে পাবেন',
      freeShipUnlocked: 'সারা বাংলাদেশে ফ্রি ডেলিভারি সক্রিয়।',
      freeShipHint: 'আরও যোগ করলে ফ্রি ডেলিভারি পাবেন।',
    },
    footer: {
      tagline: 'আপনার দেয়ালে আভিজাত্যের ছোঁয়া',
      about:
        'খাঁটি কাঠের ফ্রেম, ১২ রঙের ফাইন আর্ট প্রিন্ট এবং মিউজিয়াম গ্লাস — ঢাকায় তৈরি ও সারা বাংলাদেশে ডেলিভারি।',
      careHeading: 'ক্রেতা সেবা',
      galleryHeading: 'গ্যালারি',
      releasesHeading: 'নতুন কালেকশন আপডেট',
      releasesBody: 'নতুন আর্টওয়ার্ক রিলিজ ও বিশেষ বান্ডেল অফার পেতে যুক্ত থাকুন।',
      emailPlaceholder: 'ইমেইল লিখুন',
      joinBtn: 'যুক্ত হন',
      joinedText: 'আপনাকে ধন্যবাদ! নতুন রিলিজের খবর সবার আগে পৌঁছে যাবে।',
      copyright: '© ২০২৬ CHITROMOY. সর্বস্বত্ব সংরক্ষিত। যত্ন ও নিখুঁত কারুশিল্পে নির্মিত।',
    },
  },
};
