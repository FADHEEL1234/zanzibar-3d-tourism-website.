import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "sw" | "en" | "ar" | "fr" | "it" | "de" | "es";
export type CurrencyCode = "USD" | "TZS" | "EUR" | "GBP";

export const WHATSAPP_DISPLAY = "+255 618 180 128";
export const WHATSAPP_RAW = "255618180128";

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_RAW}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to 1 USD
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "TZS", symbol: "TSh ", rate: 2650 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "GBP", symbol: "£", rate: 0.79 },
];

export interface LanguageMeta {
  code: Lang;
  name: string;
  englishName: string;
  flag: string;
  region: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageMeta[] = [
  { code: "sw", name: "Kiswahili", englishName: "Swahili", flag: "🇹🇿", region: "Zanzibar • Tanzania", dir: "ltr" },
  { code: "en", name: "English", englishName: "English", flag: "🇬🇧", region: "International", dir: "ltr" },
  { code: "ar", name: "العربية", englishName: "Arabic", flag: "🇴🇲", region: "الشرق الأوسط • عُمان", dir: "rtl" },
  { code: "fr", name: "Français", englishName: "French", flag: "🇫🇷", region: "France • Europe", dir: "ltr" },
  { code: "it", name: "Italiano", englishName: "Italian", flag: "🇮🇹", region: "Italia", dir: "ltr" },
  { code: "de", name: "Deutsch", englishName: "German", flag: "🇩🇪", region: "Deutschland • DACH", dir: "ltr" },
  { code: "es", name: "Español", englishName: "Spanish", flag: "🇪🇸", region: "España • LatAm", dir: "ltr" },
];

export type DestinationId = "nungwi" | "kendwa" | "paje" | "stonetown" | "jozani" | "prison";

export interface CustomPlanSelection {
  days: number;
  guests: number;
  tierName: string;
  activities: string[];
  totalFormatted: string;
}

export interface ExtraFeaturesTranslations {
  navPlanner: string;
  nav3D: string;
  heroDayMode: string;
  heroSunsetMode: string;
  artifacts3d: {
    badge: string;
    title: string;
    subtitle: string;
    rotateHint: string;
    bookRelated: string;
    items: {
      dhow: { title: string; subtitle: string; desc: string; origin: string };
      door: { title: string; subtitle: string; desc: string; origin: string };
      spices: { title: string; subtitle: string; desc: string; origin: string };
    };
  };
  planner: {
    badge: string;
    title: string;
    subtitle: string;
    daysLabel: string;
    daysUnit: string;
    travelersLabel: string;
    stayTierLabel: string;
    tiers: {
      bungalow: { name: string; desc: string };
      riad: { name: string; desc: string };
      villa: { name: string; desc: string };
    };
    addonsLabel: string;
    addons: {
      safariBlue: string;
      mnemba: string;
      spiceCooking: string;
      jozaniWalk: string;
      sunsetTaarab: string;
    };
    summaryTitle: string;
    itineraryPreview: string;
    dayPrefix: string;
    perPerson: string;
    estimatedTotal: string;
    applyToBooking: string;
  };
  islandGuide: {
    badge: string;
    title: string;
    subtitle: string;
    localTime: string;
    waterTemp: string;
    tideTitle: string;
    tideStatus: string;
    windTitle: string;
    windStatus: string;
    phrasebookTitle: string;
    phrasebookSubtitle: string;
    listenBtn: string;
    phrases: Array<{ sw: string; phonetic: string; meaning: string }>;
  };
  concierge: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    welcomeMsg: string;
    inputPlaceholder: string;
    quickPrompts: {
      visa: { q: string; a: string };
      bestTime: { q: string; a: string };
      beaches: { q: string; a: string };
      spices: { q: string; a: string };
    };
    fallbackAnswer: string;
  };
}

export interface Translations {
  langPicker: {
    buttonLabel: string;
    chooseTitle: string;
    chooseSubtitle: string;
    currentLabel: string;
  };
  nav: {
    home: string;
    destinations: string;
    gallery: string;
    about: string;
    book: string;
    bookNow: string;
    contactLabel: string;
  };
  hero: {
    welcome: string;
    titleHighlight: string;
    titleRest: string;
    subtitle: string;
    bookNow: string;
    chooseLangBtn: string;
    exploreHint: string;
    location: string;
    locationValue: string;
    beaches: string;
    culture: string;
    nature: string;
    beachesDesc: string;
    cultureDesc: string;
    natureDesc: string;
    hotspotNungwi: string;
    hotspotStoneTown: string;
    hotspotJozani: string;
    hotspotDhow: string;
  };
  destinations: {
    badge: string;
    title: string;
    subtitle: string;
    perPerson: string;
    bookTour: string;
    regions: {
      north: string;
      south: string;
      west: string;
      stoneTown: string;
    };
    items: Record<
      DestinationId,
      {
        name: string;
        desc: string;
        tag: string;
      }
    >;
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
    captions: {
      dhow: string;
      stoneTown: string;
      palms: string;
      paje: string;
      spices: string;
      tortoise: string;
    };
  };
  about: {
    badge: string;
    title: string;
    spiceCaption: string;
    spiceLocation: string;
    desc1: string;
    desc2: string;
    location: string;
    locationDesc: string;
    climate: string;
    climateDesc: string;
    activities: string;
    activitiesDesc: string;
    facts: string;
    factsDesc: string;
  };
  booking: {
    badge: string;
    title: string;
    subtitle: string;
    choosePlaceholder: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    destination: string;
    date: string;
    guests: string;
    transport: string;
    transportValue: string;
    duration: string;
    durationValue: string;
    group: string;
    groupValue: string;
    submit: string;
    successTitle: string;
    successDesc: string;
    bookAnother: string;
  };
  footer: {
    desc: string;
    quickLinks: string;
    contact: string;
    newsletter: string;
    newsletterDesc: string;
    emailPlaceholder: string;
    subscribedMsg: string;
    privacy: string;
    terms: string;
    copyright: string;
  };
  extra: ExtraFeaturesTranslations;
}

const extraTranslations: Record<Lang, ExtraFeaturesTranslations> = {
  sw: {
    navPlanner: "Bajeti & Ratiba",
    nav3D: "Urithi 3D",
    heroDayMode: "Mchana",
    heroSunsetMode: "Machweo",
    artifacts3d: {
      badge: "Makumbusho ya Kidijitali ya 3D",
      title: "Gundua Urithi wa Zanzibar kwa 3D",
      subtitle: "Zungusha na chunguza alama tatu maarufu za utamaduni wa Mji Mkongwe na Bahari ya Hindi.",
      rotateHint: "Sogeza kipanya au gusa kuona picha halisi kwa kina cha 3D",
      bookRelated: "Weka Ziara ya Kivutio Hiki",
      items: {
        dhow: {
          title: "Jahazi la Asili la Kizanzibari",
          subtitle: "Usafiri wa Bahari ya Hindi",
          desc: "Majahazi yanachongwa kwa mikono huko Nungwi kwa kutumia mbao imara za mninga bila ramani za kisasa, yakitumia tanga jeupe la pembetatu kusafiri kwa upepo wa kusi na kaskazi.",
          origin: "Nungwi • Kaskazini Unguja",
        },
        door: {
          title: "Mlango wa Nakshi wa Mji Mkongwe",
          subtitle: "Sanaa ya Karne ya 19",
          desc: "Milango maarufu ya Stone Town imepambwa kwa misumari mikubwa ya shaba na nakshi za minyororo, maua ya yungiyungi na maandishi ya dua yanayoashiria ukarimu na ulinzi.",
          origin: "Stone Town • Urithi wa UNESCO",
        },
        spices: {
          title: "Kikapu cha Karafuu na Viungo",
          subtitle: "Harufu ya Kisiwa cha Marashi",
          desc: "Zanzibar inazalisha karafuu bora zaidi duniani pamoja na mdalasini, kungumanga, iliki na vanila zinazokuzwa katika mashamba ya Kizimbani.",
          origin: "Kizimbani • Mashamba ya Viungo",
        },
      },
    },
    planner: {
      badge: "Kikokotoo cha Bajeti ya Safari",
      title: "Panga Ratiba na Gharama za Safari Yako",
      subtitle: "Chagua siku, aina ya malazi na shughuli unazopenda ili kupata makadirio ya bei papo hapo kwa sarafu unayoitaka.",
      daysLabel: "Idadi ya Siku Visiwani",
      daysUnit: "Siku",
      travelersLabel: "Idadi ya Wasafiri",
      stayTierLabel: "Aina ya Malazi",
      tiers: {
        bungalow: { name: "Bungalow la Ufukweni", desc: "Malazi tulivu karibu na bahari yenye kifungua kinywa" },
        riad: { name: "Hoteli ya Asili (Boutique Riad)", desc: "Chumba cha kifahari chenye nakshi za Kizanzibari na bwawa" },
        villa: { name: "Villa ya Kifahari Nyota 5", desc: "Huduma zote zimejumuishwa na ufukwe binafsi" },
      },
      addonsLabel: "Ongeza Shughuli za Utalii",
      addons: {
        safariBlue: "Safari Blue kwa Jahazi na Chakula cha Baharini",
        mnemba: "Kupiga Mbizi na Pomboo Kisiwa cha Mnemba",
        spiceCooking: "Ziara ya Viungo na Darasa la Mapishi ya Kiswahili",
        jozaniWalk: "Matembezi Msitu wa Jozani na Kima Wekundu",
        sunsetTaarab: "Safari ya Machweo na Muziki wa Taarab",
      },
      summaryTitle: "Muhtasari wa Mpango Wako",
      itineraryPreview: "Ratiba Iliyopendekezwa",
      dayPrefix: "Siku ya",
      perPerson: "Kwa kila msafiri",
      estimatedTotal: "Jumla ya Makadirio",
      applyToBooking: "Tumia Mpango Huu Kuweka Nafasi",
    },
    islandGuide: {
      badge: "Taarifa za Kisiwa Moja kwa Moja",
      title: "Hali ya Bahari na Kamusi ya Kiswahili",
      subtitle: "Fuatilia hali ya hewa ya Zanzibar leo na ujifunze maneno muhimu ya Kiswahili yenye sauti.",
      localTime: "Saa za Zanzibar (EAT)",
      waterTemp: "Joto la Maji Baharini",
      tideTitle: "Hali ya Kupwa na Kujaa",
      tideStatus: "Maji Kujaa • Bora Kuogelea Nungwi",
      windTitle: "Upepo wa Pwani (Paje)",
      windStatus: "Nyuzi 16 Knots • Bora kwa Kitesurfing",
      phrasebookTitle: "Maneno Muhimu ya Kiswahili",
      phrasebookSubtitle: "Bonyeza kusikiliza matamshi kabla hujafika Zanzibar",
      listenBtn: "Sikiliza",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "JAHM-boh / ha-BAH-ree", meaning: "Salamu ya kirafiki unapokutana na mtu" },
        { sw: "Karibu sana Zanzibar", phonetic: "ka-REE-boo SAH-na", meaning: "Ukaribisho mchangamfu visiwani" },
        { sw: "Asante sana", phonetic: "ah-SAHN-teh SAH-na", meaning: "Kushukuru kwa heshima kubwa" },
        { sw: "Hakuna matata", phonetic: "ha-KOO-na ma-TAH-ta", meaning: "Hakuna wasiwasi, kila kitu kiko sawa" },
        { sw: "Bei gani hii?", phonetic: "BAY GAH-nee hee", meaning: "Kuuliza bei sokoni Darajani au Forodhani" },
        { sw: "Safari njema!", phonetic: "sa-FAH-ree NJEH-ma", meaning: "Kuwatakia wasafiri heri ya safari" },
      ],
    },
    concierge: {
      buttonLabel: "Msaidizi wa Safari",
      title: "Mshauri wa Zanzibar3D",
      subtitle: "Uliza chochote kuhusu safari yako",
      welcomeMsg: "Karibu! Mimi ni msaidizi wako wa Zanzibar3D. Chagua swali hapa chini au uulize kuhusu fukwe, viza, au gharama.",
      inputPlaceholder: "Andika swali lako hapa...",
      quickPrompts: {
        visa: {
          q: "Je, ninahitaji Viza kuingia Zanzibar?",
          a: "Wageni wengi hupata Viza wanapowasili Uwanja wa Ndege wa Abeid Amani Karume ($50–$100) au kupitia e-Visa mtandaoni. Pia bima ya lazima ya usafiri ya Zanzibar ($44) inahitajika kwa wageni wa kimataifa.",
        },
        bestTime: {
          q: "Wakati gani ni bora kutembelea?",
          a: "Juni hadi Oktoba na Desemba hadi Februari ni miezi mikavu yenye jua zuri na bahari tulivu (28°C)—bora kwa fukwe na kupiga mbizi.",
        },
        beaches: {
          q: "Ufukwe upi unafaa zaidi?",
          a: "Nungwi na Kendwa kaskazini zina maji ya kuogelea mchana kutwa na machweo mazuri. Paje na Jambiani mashariki ni tulivu na bora kwa kitesurfing.",
        },
        spices: {
          q: "Ziara ya Viungo inajumuisha nini?",
          a: "Utatembelea mashamba ya Kizimbani kuona na kuonja karafuu, vanila, mdalasini, kungumanga, pamoja na kukwea mnazi na chakula cha mchana cha Pilau!",
        },
      },
      fallbackAnswer: "Asante kwa swali lako! Timu yetu ya Mji Mkongwe inaweza kukuandalia majibu na ratiba maalum—tumia sehemu ya 'Bajeti & Ratiba' au fomu ya kuweka nafasi hapa chini.",
    },
  },

  en: {
    navPlanner: "Trip Builder",
    nav3D: "3D Artifacts",
    heroDayMode: "Daylight",
    heroSunsetMode: "Sunset",
    artifacts3d: {
      badge: "Interactive 3D Cultural Museum",
      title: "Inspect Zanzibar's Icons in 3D",
      subtitle: "Rotate and examine three handcrafted symbols of Swahili maritime history, Stone Town architecture, and island spices.",
      rotateHint: "Move cursor or touch to inspect real Zanzibar in 3D depth",
      bookRelated: "Book Matching Experience",
      items: {
        dhow: {
          title: "Traditional Wooden Dhow",
          subtitle: "Indian Ocean Sailing Craft",
          desc: "Hand-built on Nungwi beach from African mahogany without blueprints, traditional lateen-rigged dhows have sailed monsoon trade winds between Zanzibar, Oman, and India for centuries.",
          origin: "Nungwi Shipyards • North Coast",
        },
        door: {
          title: "Carved Stone Town Door",
          subtitle: "19th-Century Swahili Artistry",
          desc: "Adorned with heavy brass studs originally inspired by Indian palace gates, carved lotus blossoms, and protective chain motifs symbolizing prosperity and hospitality.",
          origin: "Stone Town • UNESCO World Heritage",
        },
        spices: {
          title: "Royal Spice Harvest Basket",
          subtitle: "Aromas of the Spice Island",
          desc: "Zanzibar's fertile volcanic-coral soil produces prized cloves, nutmeg wrapped in crimson mace, Ceylon cinnamon bark, green cardamom, and fragrant vanilla pods.",
          origin: "Kizimbani • Organic Spice Farms",
        },
      },
    },
    planner: {
      badge: "Interactive Cost & Itinerary Builder",
      title: "Build Your Custom Zanzibar Trip",
      subtitle: "Customize your stay duration, hotel style, and ocean excursions with instant multi-currency pricing.",
      daysLabel: "Island Stay Duration",
      daysUnit: "Days",
      travelersLabel: "Number of Travelers",
      stayTierLabel: "Accommodation Style",
      tiers: {
        bungalow: { name: "Beachfront Eco-Bungalow", desc: "Cozy palm-thatched oceanfront stay with tropical breakfast" },
        riad: { name: "Boutique Swahili Riad", desc: "Restored coral-stone heritage suite & courtyard pool" },
        villa: { name: "5-Star Private Ocean Villa", desc: "All-inclusive luxury villa with infinity plunge pool" },
      },
      addonsLabel: "Select Island Experiences",
      addons: {
        safariBlue: "Safari Blue Sandbank & Lobster Dhow Feast",
        mnemba: "Mnemba Atoll Coral Snorkeling & Dolphins",
        spiceCooking: "Spice Plantation Tour & Swahili Cooking Class",
        jozaniWalk: "Jozani Red Colobus Forest & Mangrove Walk",
        sunsetTaarab: "Sunset Dhow Sail with Live Taarab Music",
      },
      summaryTitle: "Your Custom Safari Summary",
      itineraryPreview: "Generated Day-by-Day Highlights",
      dayPrefix: "Day",
      perPerson: "Per traveler",
      estimatedTotal: "Estimated Package Total",
      applyToBooking: "Lock In & Send to Booking Form",
    },
    islandGuide: {
      badge: "Live Archipelago Guide",
      title: "Ocean Conditions & Swahili Phrasebook",
      subtitle: "Check current Zanzibar beach conditions and practice essential Swahili phrases with audio pronunciation.",
      localTime: "Zanzibar Local Time (EAT)",
      waterTemp: "Indian Ocean Temp",
      tideTitle: "Current Tide Forecast",
      tideStatus: "High Tide • Ideal Swimming at Nungwi",
      windTitle: "Trade Winds (Paje Lagoon)",
      windStatus: "16 Knots SE • Prime Kitesurfing",
      phrasebookTitle: "Essential Swahili Phrasebook",
      phrasebookSubtitle: "Tap any phrase to hear native pronunciation",
      listenBtn: "Listen",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "JAHM-boh / ha-BAH-ree", meaning: "Hello / How are you?" },
        { sw: "Karibu sana Zanzibar", phonetic: "ka-REE-boo SAH-na", meaning: "You are very welcome to Zanzibar" },
        { sw: "Asante sana", phonetic: "ah-SAHN-teh SAH-na", meaning: "Thank you very much" },
        { sw: "Hakuna matata", phonetic: "ha-KOO-na ma-TAH-ta", meaning: "No worries, everything is great" },
        { sw: "Bei gani hii?", phonetic: "BAY GAH-nee hee", meaning: "How much does this cost? (at spice markets)" },
        { sw: "Safari njema!", phonetic: "sa-FAH-ree NJEH-ma", meaning: "Have a wonderful journey!" },
      ],
    },
    concierge: {
      buttonLabel: "Ask Zanzibar Guide",
      title: "Zanzibar3D Concierge",
      subtitle: "Instant island travel advice",
      welcomeMsg: "Karibu! I'm your virtual Zanzibar island guide. Tap a topic below or ask me about visas, beaches, spices, or weather.",
      inputPlaceholder: "Ask about Zanzibar...",
      quickPrompts: {
        visa: {
          q: "Do I need a Visa & Travel Insurance?",
          a: "Most visitors can obtain a Tanzania Visa on arrival at Zanzibar Airport ($50–$100) or online via e-Visa. Mandatory Zanzibar Inbound Travel Insurance ($44) is also required for international arrivals.",
        },
        bestTime: {
          q: "When is the best time to visit?",
          a: "June–October and December–February offer dry, sunny skies (28–31°C) and crystal-clear turquoise water for diving and beach relaxation.",
        },
        beaches: {
          q: "Which beach coast is best for me?",
          a: "North Coast (Nungwi & Kendwa) offers tide-free swimming and lively sunsets. South-East (Paje & Jambiani) is breezy, relaxed, and world-famous for kitesurfing.",
        },
        spices: {
          q: "What happens on a Spice Tour?",
          a: "You'll walk organic farms in Kizimbani tasting fresh cloves, nutmeg, cinnamon, and tropical fruits, watch coconut tree climbers, and enjoy spiced pilau lunch!",
        },
      },
      fallbackAnswer: "Great question! Use our Trip Builder above to calculate exact costs in your currency, or submit your dates in the Booking section and our Stone Town team will reply within 2 hours.",
    },
  },

  ar: {
    navPlanner: "مخطط الرحلة",
    nav3D: "متحف 3D",
    heroDayMode: "نهار مشمس",
    heroSunsetMode: "وقت الغروب",
    artifacts3d: {
      badge: "المتحف التفاعلي ثلاثي الأبعاد",
      title: "استكشف رموز زنجبار التراثية بتقنية 3D",
      subtitle: "قم بتدوير وفحص أهم معالم التراث البحري والعمارة العُمانية السواحيلية وتوابل الجزيرة.",
      rotateHint: "اسحب لتدوير المجسم ثلاثي الأبعاد",
      bookRelated: "احجز تجربة مرتبطة",
      items: {
        dhow: {
          title: "مركب الداو الخشبي التقليدي",
          subtitle: "تراث الملاحة في المحيط الهندي",
          desc: "تُصنع مراكب الداو يدوياً على شواطئ نونجوي، وقد ربطت زنجبار بعُمان والخليج والهند عبر الرياح الموسمية لقرون طويلة.",
          origin: "نونجوي • الساحل الشمالي",
        },
        door: {
          title: "باب ستون تاون الخشبي المنحوت",
          subtitle: "فن العمارة في القرن التاسع عشر",
          desc: "تشتهر أبواب زنجبار التاريخية بالمسامير النحاسية البارزة والنقوش العربية والزخارف النباتية التي ترمز للكرم والأمان.",
          origin: "ستون تاون • تراث اليونسكو",
        },
        spices: {
          title: "سلة القرنفل والتوابل الملكية",
          subtitle: "عبير جزيرة التوابل",
          desc: "تنتج مزارع زنجبار أجود أنواع القرنفل وجوزة الطيب والقرفة والهيل والفانيليا الطبيعية في العالم.",
          origin: "كيزيمباني • مزارع التوابل",
        },
      },
    },
    planner: {
      badge: "حاسبة التكلفة وبرنامج الرحلة",
      title: "صمّم برنامج رحلتك وميزانيتك",
      subtitle: "اختر عدد الأيام ومستوى الإقامة والأنشطة البحرية لتحصل على تكلفة فورية بالعملة المفضلة لديك.",
      daysLabel: "مدة الإقامة في الجزيرة",
      daysUnit: "أيام",
      travelersLabel: "عدد المسافرين",
      stayTierLabel: "مستوى الإقامة",
      tiers: {
        bungalow: { name: "كوخ شاطئي استوائي", desc: "إقامة مريحة مباشرة على البحر مع إفطار يومي" },
        riad: { name: "فندق تراثي بوتيك (رياض)", desc: "أجنحة تاريخية فاخرة في ستون تاون مع مسبح" },
        villa: { name: "فيلا ملكية ٥ نجوم على المحيط", desc: "إقامة شاملة كلياً مع مسبح خاص وشاطئ مستقل" },
      },
      addonsLabel: "أضف جولات وأنشطة بحرية",
      addons: {
        safariBlue: "رحلة سفاري بلو البحرية ومأدبة المأكولات البحرية",
        mnemba: "الغوص السطحي ومشاهدة الدلافين في جزيرة منيمبا",
        spiceCooking: "جولة مزارع التوابل وتجربة الطبخ السواحيلي",
        jozaniWalk: "زيارة غابة جوزاني وقرود الكولوبوس النادرة",
        sunsetTaarab: "إبحار عند الغروب مع موسيقى الطرب الزنجباري",
      },
      summaryTitle: "ملخص رحلتك المخصصة",
      itineraryPreview: "أبرز محطات البرنامج اليومي",
      dayPrefix: "اليوم",
      perPerson: "لكل مسافر",
      estimatedTotal: "إجمالي التكلفة التقديرية",
      applyToBooking: "اعتماد البرنامج والانتقال للحجز",
    },
    islandGuide: {
      badge: "دليل الجزيرة المباشر",
      title: "حالة البحر وعبارات سواحيلية مفيدة",
      subtitle: "تعرّف على أجواء الشواطئ اليوم وتعلّم أهم الكلمات السواحيلية بالنطق الصوتي.",
      localTime: "التوقيت المحلي في زنجبار",
      waterTemp: "حرارة مياه المحيط",
      tideTitle: "حالة المد والجزر",
      tideStatus: "مد مرتفع • مثالي للسباحة في نونجوي",
      windTitle: "رياح الساحل (شاطئ باجي)",
      windStatus: "١٦ عقدة • مثالية للرياضات الشراعية",
      phrasebookTitle: "تعلّم عبارات سواحيلية للسياح",
      phrasebookSubtitle: "اضغط للاستماع إلى النطق الصوتي",
      listenBtn: "استمع",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "جامبو / هاباري", meaning: "مرحباً / كيف حالك؟" },
        { sw: "Karibu sana Zanzibar", phonetic: "كاريبو سانا زنجبار", meaning: "أهلاً وسهلاً بك في زنجبار" },
        { sw: "Asante sana", phonetic: "أسانتي سانا", meaning: "شكراً جزيلاً" },
        { sw: "Hakuna matata", phonetic: "هاكونا ماتاتا", meaning: "لا توجد مشكلة، كل شيء بخير" },
        { sw: "Bei gani hii?", phonetic: "بي غاني هي؟", meaning: "كم سعر هذا؟ (في أسواق التوابل)" },
        { sw: "Safari njema!", phonetic: "سفاري نجيما", meaning: "رحلة سعيدة وموفقة!" },
      ],
    },
    concierge: {
      buttonLabel: "مساعد السفر",
      title: "مستشار زنجبار الذكي",
      subtitle: "إجابات فورية لرحلتك",
      welcomeMsg: "مرحباً بك! أنا مرشدك الافتراضي لزنجبار. اختر سؤالاً سريعاً أدناه أو اكتب سؤالك حول التأشيرة أو الشواطئ.",
      inputPlaceholder: "اكتب سؤالك عن زنجبار...",
      quickPrompts: {
        visa: {
          q: "هل أحتاج إلى تأشيرة وتأمين سفر؟",
          a: "يمكن لمعظم الزوار الحصول على تأشيرة عند الوصول لمطار زنجبار (50–100 دولار) أو إلكترونياً، مع تأمين السفر الإلزامي لزنجبار (44 دولاراً).",
        },
        bestTime: {
          q: "ما هو أفضل وقت لزيارة زنجبار؟",
          a: "من يونيو إلى أكتوبر ومن ديسمبر إلى فبراير تكون الأجواء مشمسة وجافة والمياه الفيروزية صافية تماماً للسباحة والغوص.",
        },
        beaches: {
          q: "أي شاطئ هو الأنسب لي؟",
          a: "شمال الجزيرة (نونجوي وكيندوا) مثالي للسباحة طوال اليوم والغروب الساحر، بينما باجي في الشرق رائعة للهدوء والرياضات الشراعية.",
        },
        spices: {
          q: "ماذا تشمل جولة التوابل؟",
          a: "زيارة مزارع كيزيمباني لتذوق القرنفل والفانيليا والقرفة والفواكه الاستوائية الطازجة مع وجبة غداء تقليدية.",
        },
      },
      fallbackAnswer: "سؤال رائع! يمكنك استخدام حاسبة التكلفة أعلاه لتقدير ميزانيتك، أو إرسال طلبك في نموذج الحجز وسيتواصل معك فريقنا خلال ساعتين.",
    },
  },

  fr: {
    navPlanner: "Simulateur",
    nav3D: "Musée 3D",
    heroDayMode: "Plein Jour",
    heroSunsetMode: "Coucher du Soleil",
    artifacts3d: {
      badge: "Musée Culturel 3D Interactif",
      title: "Trésors de Zanzibar en 3D",
      subtitle: "Faites pivoter et inspectez trois symboles emblématiques de l'histoire maritime et des épices.",
      rotateHint: "Glissez pour tourner l'objet 3D",
      bookRelated: "Réserver cette expérience",
      items: {
        dhow: {
          title: "Boutre Traditionnel (Dhow)",
          subtitle: "Navigation de l'Océan Indien",
          desc: "Construits à la main sur la plage de Nungwi en bois d'acajou, ces voiliers à voile latine naviguent au gré des moussons depuis des siècles.",
          origin: "Chantiers de Nungwi • Nord",
        },
        door: {
          title: "Porte Sculptée de Stone Town",
          subtitle: "Art Swahili du XIXe Siècle",
          desc: "Ornées de clous en laiton massif, de fleurs de lotus et de chaînes sculptées symbolisant la prospérité et l'hospitalité.",
          origin: "Stone Town • Patrimoine UNESCO",
        },
        spices: {
          title: "Panier Royal d'Épices",
          subtitle: "Parfums de l'Île aux Épices",
          desc: "Clous de girofle, noix de muscade, cannelle, cardamome et gousses de vanille récoltés dans les jardins luxuriants de Kizimbani.",
          origin: "Kizimbani • Fermes d'Épices",
        },
      },
    },
    planner: {
      badge: "Calculateur d'Itinéraire & Budget",
      title: "Créez Votre Voyage Sur Mesure",
      subtitle: "Personnalisez la durée, l'hébergement et vos excursions avec conversion instantanée des devises.",
      daysLabel: "Durée du Séjour",
      daysUnit: "Jours",
      travelersLabel: "Voyageurs",
      stayTierLabel: "Gamme d'Hébergement",
      tiers: {
        bungalow: { name: "Bungalow Plage Éco-Chic", desc: "Charme tropical pieds dans le sable avec petit-déjeuner" },
        riad: { name: "Riad Boutique Swahili", desc: "Hôtel de charme historique avec piscine intérieure" },
        villa: { name: "Villa Océan 5 Étoiles", desc: "Séjour luxe tout compris avec piscine privée face au lagon" },
      },
      addonsLabel: "Excursions & Activités",
      addons: {
        safariBlue: "Journée Safari Blue en Boutre & Banc de Sable",
        mnemba: "Snorkeling & Dauphins à l'Atoll de Mnemba",
        spiceCooking: "Route des Épices & Cours de Cuisine Swahilie",
        jozaniWalk: "Forêt de Jozani & Singes Colobes Rouges",
        sunsetTaarab: "Croisière au Coucher du Soleil & Musique Taarab",
      },
      summaryTitle: "Résumé de Votre Devis",
      itineraryPreview: "Aperçu Jour par Jour",
      dayPrefix: "Jour",
      perPerson: "Par voyageur",
      estimatedTotal: "Budget Total Estimé",
      applyToBooking: "Valider & Pré-remplir la Réservation",
    },
    islandGuide: {
      badge: "Guide en Direct de l'Île",
      title: "Météo Marine & Guide de Conversation Swahili",
      subtitle: "Consultez les conditions des lagons et écoutez la prononciation des expressions swahilies.",
      localTime: "Heure Locale (Zanzibar)",
      waterTemp: "Température du Lagon",
      tideTitle: "État des Marées",
      tideStatus: "Marée Haute • Baignade Idéale à Nungwi",
      windTitle: "Alizés (Lagon de Paje)",
      windStatus: "16 Nœuds SE • Parfait pour le Kitesurf",
      phrasebookTitle: "Expressions Swahilies Essentielles",
      phrasebookSubtitle: "Cliquez pour écouter la prononciation audio",
      listenBtn: "Écouter",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "DJAM-bo / ha-BA-ri", meaning: "Bonjour / Comment allez-vous ?" },
        { sw: "Karibu sana Zanzibar", phonetic: "ka-RI-bou SA-na", meaning: "Bienvenue chaleureusement à Zanzibar" },
        { sw: "Asante sana", phonetic: "a-SAN-té SA-na", meaning: "Merci beaucoup" },
        { sw: "Hakuna matata", phonetic: "ha-KOU-na ma-TA-ta", meaning: "Aucun souci, tout va bien" },
        { sw: "Bei gani hii?", phonetic: "BÉ-i GA-ni hi", meaning: "Quel est le prix ? (au marché)" },
        { sw: "Safari njema!", phonetic: "sa-FA-ri NDJÉ-ma", meaning: "Bon voyage !" },
      ],
    },
    concierge: {
      buttonLabel: "Guide Concierge",
      title: "Concierge Zanzibar3D",
      subtitle: "Conseils instantanés",
      welcomeMsg: "Karibu ! Je suis votre assistant Zanzibar3D. Choisissez une question rapide ou posez votre propre question.",
      inputPlaceholder: "Posez votre question...",
      quickPrompts: {
        visa: {
          q: "Visa et assurance obligatoire ?",
          a: "Le visa tanzanien s'obtient à l'arrivée ($50–$100) ou en e-Visa. L'assurance voyage Zanzibar ($44) est obligatoire pour tous les visiteurs internationaux.",
        },
        bestTime: {
          q: "Meilleure saison pour partir ?",
          a: "De juin à octobre et de décembre à février : soleil radieux (28–31°C) et eaux cristallines idéales pour la plongée.",
        },
        beaches: {
          q: "Quelle côte choisir ?",
          a: "Le Nord (Nungwi, Kendwa) offre une baignade sans marée basse. Le Sud-Est (Paje) est réputé pour ses grands lagons et le kitesurf.",
        },
        spices: {
          q: "Que voit-on lors du Spice Tour ?",
          a: "Découverte et dégustation de girofle, vanille, muscade et cannelle fraîches à Kizimbani avec déjeuner swahili traditionnel.",
        },
      },
      fallbackAnswer: "Excellente question ! Utilisez notre simulateur de budget ci-dessus ou envoyez vos dates via le formulaire de réservation.",
    },
  },

  it: {
    navPlanner: "Preventivo",
    nav3D: "Museo 3D",
    heroDayMode: "Giorno",
    heroSunsetMode: "Tramonto",
    artifacts3d: {
      badge: "Museo Culturale 3D Interattivo",
      title: "Esplora i Simboli di Zanzibar in 3D",
      subtitle: "Ruota e osserva da vicino tre icone dell'artigianato marittimo, di Stone Town e delle spezie.",
      rotateHint: "Trascina per ruotare il modello 3D",
      bookRelated: "Prenota Esperienza Correlata",
      items: {
        dhow: {
          title: "Dhow Tradizionale in Legno",
          subtitle: "Vele dell'Oceano Indiano",
          desc: "Costruiti a mano sulla spiaggia di Nungwi senza progetti scritti, i dhow solcano i monsoni dell'Oceano Indiano da secoli.",
          origin: "Cantieri di Nungwi • Nord",
        },
        door: {
          title: "Portone Intagliato di Stone Town",
          subtitle: "Arte Swahili dell'Ottocento",
          desc: "Decorati con grandi borchie in ottone, fiori di loto e catene scolpite che simboleggiano protezione, ricchezza e accoglienza.",
          origin: "Stone Town • Patrimonio UNESCO",
        },
        spices: {
          title: "Cesto Reale delle Spezie",
          subtitle: "Profumi dell'Isola delle Spezie",
          desc: "Chiodi di garofano, noce moscata, cannella, cardamomo e vaniglia raccolti a mano nelle piantagioni di Kizimbani.",
          origin: "Kizimbani • Giardini delle Spezie",
        },
      },
    },
    planner: {
      badge: "Calcolatore Itinerario & Budget",
      title: "Crea il Tuo Viaggio su Misura",
      subtitle: "Scegli durata, stile di resort ed escursioni con calcolo immediato nella tua valuta.",
      daysLabel: "Durata del Soggiorno",
      daysUnit: "Giorni",
      travelersLabel: "Viaggiatori",
      stayTierLabel: "Stile di Struttura",
      tiers: {
        bungalow: { name: "Eco-Bungalow sulla Spiaggia", desc: "Bungalow tropicale vista mare con colazione inclusa" },
        riad: { name: "Boutique Riad Swahili", desc: "Dimora storica restaurata con piscina interna" },
        villa: { name: "Villa Oceano 5 Stelle Lusso", desc: "All-inclusive esclusivo con piscina privata sulla spiaggia" },
      },
      addonsLabel: "Aggiungi Escursioni",
      addons: {
        safariBlue: "Safari Blue in Dhow & Pranzo di Aragosta",
        mnemba: "Snorkeling & Delfini all'Atollo di Mnemba",
        spiceCooking: "Tour delle Spezie & Corso di Cucina Swahili",
        jozaniWalk: "Foresta di Jozani & Scimmie Colobo Rosso",
        sunsetTaarab: "Crociera al Tramonto con Musica Taarab",
      },
      summaryTitle: "Riepilogo del Tuo Viaggio",
      itineraryPreview: "Programma Giornaliero Consigliato",
      dayPrefix: "Giorno",
      perPerson: "A persona",
      estimatedTotal: "Totale Stimato",
      applyToBooking: "Applica al Modulo di Prenotazione",
    },
    islandGuide: {
      badge: "Guida dell'Isola in Tempo Reale",
      title: "Mare, Maree e Frasario Swahili",
      subtitle: "Controlla le condizioni del mare oggi e ascolta la pronuncia delle frasi swahili più utili.",
      localTime: "Ora Locale di Zanzibar",
      waterTemp: "Temperatura dell'Acqua",
      tideTitle: "Previsione Maree",
      tideStatus: "Alta Marea • Nuoto Perfetto a Nungwi",
      windTitle: "Vento Aliseo (Paje)",
      windStatus: "16 Nodi SE • Ottimo per Kitesurf",
      phrasebookTitle: "Frasario Essenziale Swahili",
      phrasebookSubtitle: "Tocca per ascoltare la pronuncia vocale",
      listenBtn: "Ascolta",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "GIAM-bo / ha-BA-ri", meaning: "Ciao / Come stai?" },
        { sw: "Karibu sana Zanzibar", phonetic: "ka-RI-bu SA-na", meaning: "Benvenuto di cuore a Zanzibar" },
        { sw: "Asante sana", phonetic: "a-SAN-te SA-na", meaning: "Grazie mille" },
        { sw: "Hakuna matata", phonetic: "ha-KU-na ma-TA-ta", meaning: "Nessun problema, tutto bene" },
        { sw: "Bei gani hii?", phonetic: "BEI GA-ni hii", meaning: "Quanto costa questo?" },
        { sw: "Safari njema!", phonetic: "sa-FA-ri NGE-ma", meaning: "Buon viaggio!" },
      ],
    },
    concierge: {
      buttonLabel: "Assistente Viaggio",
      title: "Concierge Zanzibar3D",
      subtitle: "Consigli immediati sull'isola",
      welcomeMsg: "Karibu! Sono il tuo assistente virtuale per Zanzibar. Scegli una domanda rapida o scrivimi qui sotto.",
      inputPlaceholder: "Chiedi su Zanzibar...",
      quickPrompts: {
        visa: {
          q: "Servono Visto e Assicurazione?",
          a: "Il visto si ottiene all'arrivo in aeroporto ($50–$100) o online. È inoltre obbligatoria l'assicurazione sanitaria di ingresso a Zanzibar ($44).",
        },
        bestTime: {
          q: "Qual è il periodo migliore?",
          a: "Da giugno a ottobre e da dicembre a febbraio: clima caldo e secco (28–31°C) con mare cristallino.",
        },
        beaches: {
          q: "Quali spiagge scegliere?",
          a: "Nord (Nungwi e Kendwa) per fare il bagno tutto il giorno; Sud-Est (Paje) per lagune turchesi e kitesurf.",
        },
        spices: {
          q: "Cosa include lo Spice Tour?",
          a: "Passeggiata tra alberi di chiodi di garofano, cannella, vaniglia e frutta tropicale con pranzo swahili.",
        },
      },
      fallbackAnswer: "Ottima domanda! Usa il calcolatore qui sopra per creare il tuo preventivo o inviaci una richiesta dal modulo di prenotazione.",
    },
  },

  de: {
    navPlanner: "Reiseplaner",
    nav3D: "3D-Kultur",
    heroDayMode: "Tagmodus",
    heroSunsetMode: "Sonnenuntergang",
    artifacts3d: {
      badge: "Interaktives 3D-Kulturmuseum",
      title: "Sansibars Kulturschätze in 3D",
      subtitle: "Drehen und betrachten Sie drei Wahrzeichen der maritimen Swahili-Kultur und Gewürztradition.",
      rotateHint: "Ziehen zum Drehen des 3D-Modells",
      bookRelated: "Passende Tour Buchen",
      items: {
        dhow: {
          title: "Traditionelle Holz-Dhau",
          subtitle: "Segelkunst des Indischen Ozeans",
          desc: "In Nungwi komplett in Handarbeit aus Edelholz gefertigt, segeln diese Boote seit Jahrhunderten mit den Monsunwinden.",
          origin: "Werften von Nungwi • Nordküste",
        },
        door: {
          title: "Geschnitzte Tür aus Stone Town",
          subtitle: "Swahili-Handwerkskunst des 19. Jh.",
          desc: "Verziert mit massiven Messingbeschlägen, geschnitzten Lotusblüten und Kettenmotiven als Zeichen für Schutz und Gastfreundschaft.",
          origin: "Stone Town • UNESCO-Welterbe",
        },
        spices: {
          title: "Königlicher Gewürzkorb",
          subtitle: "Düfte der Gewürzinsel",
          desc: "Frische Gewürznelken, Muskatnuss, Zimtstangen, Kardamom und Vanilleschoten aus den Gärten von Kizimbani.",
          origin: "Kizimbani • Bio-Gewürzfarmen",
        },
      },
    },
    planner: {
      badge: "Interaktiver Budget- & Routenplaner",
      title: "Stellen Sie Ihre Wunschreise Zusammen",
      subtitle: "Wählen Sie Reisedauer, Unterkunftsstil und Ausflüge mit direkter Währungsumrechnung.",
      daysLabel: "Aufenthaltsdauer",
      daysUnit: "Tage",
      travelersLabel: "Reisende",
      stayTierLabel: "Unterkunftskategorie",
      tiers: {
        bungalow: { name: "Strand-Öko-Bungalow", desc: "Charmantes Strandhaus unter Palmen inkl. Frühstück" },
        riad: { name: "Boutique Swahili-Riad", desc: "Historisches Stilhotel mit Innenhof-Pool" },
        villa: { name: "5-Sterne Privat-Ozeanvilla", desc: "All-Inclusive-Luxusvilla mit eigenem Infinity-Pool" },
      },
      addonsLabel: "Erlebnisse Hinzufügen",
      addons: {
        safariBlue: "Safari Blue Dhau-Tagestour & Meeresfrüchte-Grill",
        mnemba: "Mnemba-Atoll Schnorcheln & Delfinbeobachtung",
        spiceCooking: "Gewürzplantagen-Tour & Swahili-Kochkurs",
        jozaniWalk: "Jozani-Regenwald & Rote Stummelaffen",
        sunsetTaarab: "Sonnenuntergangs-Dhau mit Live-Taarab-Musik",
      },
      summaryTitle: "Ihre Reisezusammenfassung",
      itineraryPreview: "Vorgeschlagener Tagesablauf",
      dayPrefix: "Tag",
      perPerson: "Pro Person",
      estimatedTotal: "Geschätzter Gesamtpreis",
      applyToBooking: "In Buchungsformular Übernehmen",
    },
    islandGuide: {
      badge: "Live-Inselkompass",
      title: "Meeresbedingungen & Swahili-Sprachführer",
      subtitle: "Aktuelle Küstenwerte für Sansibar sowie wichtige Swahili-Redewendungen mit Sprachausgabe.",
      localTime: "Ortszeit Sansibar (EAT)",
      waterTemp: "Wassertemperatur",
      tideTitle: "Gezeitenstatus",
      tideStatus: "Flut • Perfekt zum Schwimmen in Nungwi",
      windTitle: "Passatwind (Paje Lagune)",
      windStatus: "16 Knoten SO • Top Kitesurf-Bedingungen",
      phrasebookTitle: "Wichtige Swahili-Sätze",
      phrasebookSubtitle: "Anklicken für Audio-Aussprache",
      listenBtn: "Anhören",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "DSCHAM-bo / ha-BA-ri", meaning: "Hallo / Wie geht es Ihnen?" },
        { sw: "Karibu sana Zanzibar", phonetic: "ka-RI-bu SA-na", meaning: "Herzlich willkommen auf Sansibar" },
        { sw: "Asante sana", phonetic: "a-SAN-te SA-na", meaning: "Vielen herzlichen Dank" },
        { sw: "Hakuna matata", phonetic: "ha-KU-na ma-TA-ta", meaning: "Kein Problem, alles bestens" },
        { sw: "Bei gani hii?", phonetic: "BEI GA-ni hii", meaning: "Was kostet das? (auf dem Basar)" },
        { sw: "Safari njema!", phonetic: "sa-FA-ri NDSCHE-ma", meaning: "Gute Reise!" },
      ],
    },
    concierge: {
      buttonLabel: "Reise-Assistent",
      title: "Sansibar3D Concierge",
      subtitle: "Sofortige Reisetipps",
      welcomeMsg: "Karibu! Ich bin Ihr digitaler Sansibar-Berater. Wählen Sie eine Frage aus oder tippen Sie Ihre Frage ein.",
      inputPlaceholder: "Frage zu Sansibar stellen...",
      quickPrompts: {
        visa: {
          q: "Visum & Pflichtversicherung?",
          a: "Ein Visum erhalten Sie bei Ankunft am Flughafen ($50–$100) oder vorab als e-Visa. Zudem gilt die obligatorische Sansibar-Reiseversicherung ($44).",
        },
        bestTime: {
          q: "Beste Reisezeit für Sansibar?",
          a: "Juni bis Oktober sowie Dezember bis Februar bieten sonniges Strandwetter (28–31°C) und beste Sicht beim Schnorcheln.",
        },
        beaches: {
          q: "Welcher Strand passt zu mir?",
          a: "Im Norden (Nungwi/Kendwa) kann man ganztägig schwimmen. Der Südosten (Paje) begeistert mit türkisen Lagunen und Kitesurfen.",
        },
        spices: {
          q: "Was erlebt man auf der Gewürztour?",
          a: "Sie riechen und kosten frische Nelken, Zimt, Muskat und Vanille direkt vom Baum inklusive traditionellem Pilau-Mittagessen.",
        },
      },
      fallbackAnswer: "Vielen Dank! Nutzen Sie gerne unseren Reiseplaner oben für eine genaue Kalkulation oder senden Sie Ihre Anfrage im Buchungsformular.",
    },
  },

  es: {
    navPlanner: "Planificador",
    nav3D: "Museo 3D",
    heroDayMode: "Modo Día",
    heroSunsetMode: "Atardecer",
    artifacts3d: {
      badge: "Museo Cultural 3D Interactivo",
      title: "Explora los Íconos de Zanzíbar en 3D",
      subtitle: "Gira y examina tres tesoros de la navegación tradicional, Stone Town y las especias.",
      rotateHint: "Arrastra para girar el modelo 3D",
      bookRelated: "Reservar Experiencia",
      items: {
        dhow: {
          title: "Velero Dhow Tradicional",
          subtitle: "Navegación del Océano Índico",
          desc: "Construidos artesanalmente en Nungwi con madera noble, estos veleros llevan siglos surcando los vientos monzónicos.",
          origin: "Astilleros de Nungwi • Norte",
        },
        door: {
          title: "Puerta Tallada de Stone Town",
          subtitle: "Arte Suajili del Siglo XIX",
          desc: "Decoradas con grandes tachuelas de latón, flores de loto y cadenas talladas que simbolizan hospitalidad y protección.",
          origin: "Stone Town • Patrimonio UNESCO",
        },
        spices: {
          title: "Cesta Real de Especias",
          subtitle: "Aromas de la Isla de las Especias",
          desc: "Clavo de olor, nuez moscada, canela, cardamomo y vainilla cultivados en las fértiles plantaciones de Kizimbani.",
          origin: "Kizimbani • Ruta de Especias",
        },
      },
    },
    planner: {
      badge: "Calculadora de Ruta y Presupuesto",
      title: "Diseña Tu Viaje a Medida",
      subtitle: "Elige días, categoría de hotel y excursiones con precios instantáneos en tu moneda.",
      daysLabel: "Duración del Viaje",
      daysUnit: "Días",
      travelersLabel: "Viajeros",
      stayTierLabel: "Estilo de Alojamiento",
      tiers: {
        bungalow: { name: "Eco-Bungalow Frente al Mar", desc: "Estancia tropical junto a la playa con desayuno incluido" },
        riad: { name: "Riad Boutique Suajili", desc: "Hotel histórico restaurado con piscina interior" },
        villa: { name: "Villa Privada 5 Estrellas", desc: "Lujo todo incluido con piscina infinita frente al océano" },
      },
      addonsLabel: "Añadir Experiencias",
      addons: {
        safariBlue: "Safari Blue en Dhow y Banquete en Banco de Arena",
        mnemba: "Snorkel y Delfines en el Atolón de Mnemba",
        spiceCooking: "Plantación de Especias y Clase de Cocina Suajili",
        jozaniWalk: "Bosque Jozani y Monos Colobos Rojos",
        sunsetTaarab: "Crucero al Atardecer con Música Taarab en Vivo",
      },
      summaryTitle: "Resumen de Tu Plan",
      itineraryPreview: "Itinerario Sugerido Día por Día",
      dayPrefix: "Día",
      perPerson: "Por viajero",
      estimatedTotal: "Total Estimado",
      applyToBooking: "Enviar Plan al Formulario de Reserva",
    },
    islandGuide: {
      badge: "Guía de la Isla en Vivo",
      title: "Estado del Mar y Frases en Suajili",
      subtitle: "Consulta las condiciones costeras y escucha la pronunciación de frases esenciales en suajili.",
      localTime: "Hora Local en Zanzíbar",
      waterTemp: "Temperatura del Mar",
      tideTitle: "Estado de la Marea",
      tideStatus: "Marea Alta • Ideal para Nadar en Nungwi",
      windTitle: "Viento Alisio (Laguna Paje)",
      windStatus: "16 Nudos SE • Excelente para Kitesurf",
      phrasebookTitle: "Frases Esenciales en Suajili",
      phrasebookSubtitle: "Toca para escuchar la pronunciación",
      listenBtn: "Escuchar",
      phrases: [
        { sw: "Jambo / Habari!", phonetic: "YAM-bo / ja-BA-ri", meaning: "¡Hola! / ¿Cómo estás?" },
        { sw: "Karibu sana Zanzibar", phonetic: "ka-RI-bu SA-na", meaning: "Muy bienvenido a Zanzíbar" },
        { sw: "Asante sana", phonetic: "a-SAN-te SA-na", meaning: "Muchas gracias" },
        { sw: "Hakuna matata", phonetic: "ja-KU-na ma-TA-ta", meaning: "Sin preocupaciones, todo bien" },
        { sw: "Bei gani hii?", phonetic: "BEI GA-ni jii", meaning: "¿Cuánto cuesta esto?" },
        { sw: "Safari njema!", phonetic: "sa-FA-ri NYE-ma", meaning: "¡Buen viaje!" },
      ],
    },
    concierge: {
      buttonLabel: "Asistente Zanzíbar",
      title: "Concierge Zanzíbar3D",
      subtitle: "Respuestas al instante",
      welcomeMsg: "¡Karibu! Soy tu guía virtual de Zanzíbar. Toca una consulta rápida o escribe tu pregunta abajo.",
      inputPlaceholder: "Pregunta sobre Zanzíbar...",
      quickPrompts: {
        visa: {
          q: "¿Necesito visado y seguro?",
          a: "Puedes obtener el visado al llegar al aeropuerto ($50–$100) o por e-Visa. También se exige el seguro de viaje de entrada a Zanzíbar ($44).",
        },
        bestTime: {
          q: "¿Cuál es la mejor época para viajar?",
          a: "De junio a octubre y de diciembre a febrero disfrutarás de días soleados (28–31°C) y mar turquesa cristalino.",
        },
        beaches: {
          q: "¿Qué zona de playa elegir?",
          a: "El norte (Nungwi y Kendwa) permite nadar todo el día; el sureste (Paje) es ideal para lagunas tranquilas y kitesurf.",
        },
        spices: {
          q: "¿Qué incluye el Tour de Especias?",
          a: "Recorrido guiado probando clavo, vainilla, nuez moscada y frutas tropicales frescas con almuerzo suajili.",
        },
      },
      fallbackAnswer: "¡Excelente consulta! Usa nuestro planificador de presupuesto arriba o envíanos tus fechas en la sección de Reservas.",
    },
  },
};

const baseTranslations: Record<Lang, Omit<Translations, "extra">> = {
  sw: {
    langPicker: {
      buttonLabel: "Chagua Lugha",
      chooseTitle: "Chagua Lugha Yako",
      chooseSubtitle: "Badilisha lugha ya tovuti nzima papo hapo",
      currentLabel: "Inatumika",
    },
    nav: {
      home: "Nyumbani",
      destinations: "Vivutio",
      gallery: "Matunzio",
      about: "Historia",
      book: "Weka Nafasi",
      bookNow: "Weka Safari Sasa",
      contactLabel: "Mawasiliano",
    },
    hero: {
      welcome: "Karibu Kisiwa cha Marashi • Zanzibar",
      titleHighlight: "Paradiso ya Bahari",
      titleRest: "na Utamaduni wa Zanzibar",
      subtitle:
        "Gundua mji mkongwe wa Stone Town, fukwe za mchanga mweupe wa Nungwi na Paje, pamoja na misitu ya viungo na Jozani kupitia uzoefu wa kisasa wa 3D.",
      bookNow: "Weka Safari Sasa",
      chooseLangBtn: "Chagua Lugha",
      exploreHint: "Mandhari Halisi ya Zanzibar 4K • Sogeza kuona kina cha 3D",
      location: "Mahali",
      locationValue: "Stone Town, Unguja • Zanzibar, Tanzania",
      beaches: "Fukwe",
      culture: "Utamaduni",
      nature: "Mazingira",
      beachesDesc: "Nungwi, Kendwa na Paje",
      cultureDesc: "Stone Town na Mashamba ya Viungo",
      natureDesc: "Msitu wa Jozani na Safari Blue",
      hotspotNungwi: "Ufukwe wa Nungwi",
      hotspotStoneTown: "Mji Mkongwe",
      hotspotJozani: "Msitu wa Jozani",
      hotspotDhow: "Jahazi la Asili",
    },
    destinations: {
      badge: "Maeneo Bora ya Kutembelea",
      title: "Vivutio Maarufu vya Zanzibar",
      subtitle:
        "Chagua kati ya fukwe zenye maji ya feruzi, mitaa ya kihistoria ya Mji Mkongwe, na hifadhi za wanyama wa kipekee.",
      perPerson: "kwa mtu",
      bookTour: "Chagua Safari Hii",
      regions: {
        north: "Kaskazini Unguja",
        south: "Kusini Unguja",
        west: "Mjini Magharibi",
        stoneTown: "Mji Mkongwe",
      },
      items: {
        nungwi: {
          name: "Ufukwe wa Nungwi",
          desc: "Maji safi ya bluu na mchanga mweupe, mahali bora kwa kuogelea, kupiga mbizi na safari za jahazi wakati wa machweo.",
          tag: "Machweo na Jahazi",
        },
        kendwa: {
          name: "Ufukwe wa Kendwa",
          desc: "Ufukwe mpana usioathiriwa sana na kupwa kwa maji, wenye mapumziko ya kifahari na burudani za jioni ufukweni.",
          tag: "Mapumziko ya Kifahari",
        },
        paje: {
          name: "Ufukwe wa Paje",
          desc: "Kituo maarufu duniani cha mchezo wa kitesurfing, maji tulivu ya rangi ya feruzi na kilimo cha mwani cha asili.",
          tag: "Kitesurfing",
        },
        stonetown: {
          name: "Mji Mkongwe (Stone Town)",
          desc: "Urithi wa Dunia wa UNESCO wenye milango ya nakshi za Kizanzibari, Ngome Kongwe na masoko ya viungo asilia.",
          tag: "Urithi wa UNESCO",
        },
        jozani: {
          name: "Msitu wa Jozani",
          desc: "Makazi pekee ya kima punju wekundu wa Zanzibar pamoja na njia za mbao ndani ya msitu wa mikoko.",
          tag: "Hifadhi ya Taifa",
        },
        prison: {
          name: "Kisiwa cha Changuu (Prison Island)",
          desc: "Safari fupi ya boti kutoka Mji Mkongwe kuona kobe wakubwa wa Aldabra na miamba mizuri ya matumbawe.",
          tag: "Kobe Wakubwa",
        },
      },
    },
    gallery: {
      badge: "Matukio kwa Picha",
      title: "Matunzio ya Picha za Zanzibar",
      subtitle: "Mandhari halisi ya fukwe, majahazi, masoko ya viungo na maisha ya visiwani.",
      captions: {
        dhow: "Majahazi katika Maji ya Feruzi",
        stoneTown: "Vichochoro vya Mji Mkongwe",
        palms: "Minazi ya Pwani ya Mashariki",
        paje: "Boti za Wavuvi Ufukweni Paje",
        spices: "Viungo Asilia vya Karafuu na Kungumanga",
        tortoise: "Kobe Wakubwa wa Kisiwa cha Changuu",
      },
    },
    about: {
      badge: "Kuhusu Kisiwa Chetu",
      title: "Historia na Utajiri wa Zanzibar",
      spiceCaption: "Kisiwa cha Viungo Asilia",
      spiceLocation: "Unguja na Pemba, Zanzibar",
      desc1:
        "Zanzibar ni funguvisiwa la kuvutia katika Bahari ya Hindi lenye visiwa vikuu vya Unguja na Pemba. Kwa karne nyingi limekuwa kitovu cha biashara na mchanganyiko wa tamaduni za Kiswahili, Kiarabu, Kiajemi na Kihindi.",
      desc2:
        "Utatembelea majengo ya mawe ya matumbawe katika Mji Mkongwe (UNESCO) na kunusa harufu nzuri ya karafuu, mdalasini, iliki na vanila moja kwa moja kutoka mashambani.",
      location: "Eneo la Kijiografia",
      locationDesc: "Bahari ya Hindi, kilomita chache kutoka pwani ya Tanzania Bara.",
      climate: "Hali ya Hewa",
      climateDesc: "Joto zuri la kitropiki na upepo mwanana wa bahari mwaka mzima.",
      activities: "Shughuli za Utalii",
      activitiesDesc: "Kupiga mbizi, Safari Blue, ziara za viungo na safari za majahazi.",
      facts: "Funguvisiwa",
      factsDesc: "Linajumuisha Unguja, Pemba na visiwa vidogo zaidi ya hamsini.",
    },
    booking: {
      badge: "Panga Safari Yako",
      title: "Weka Nafasi ya Ziara Zanzibar",
      subtitle: "Jaza fomu hii fupi na mshauri wetu wa utalii atakuandalia ratiba kamili.",
      choosePlaceholder: "Chagua kivutio unachopenda...",
      fullName: "Jina Kamili",
      fullNamePlaceholder: "Mfano: Amina Juma",
      email: "Barua Pepe",
      emailPlaceholder: "amina@example.com",
      destination: "Kivutio Kikuu",
      date: "Tarehe ya Safari",
      guests: "Idadi ya Wageni",
      transport: "Usafiri wa Uwanja wa Ndege",
      transportValue: "Umejumuishwa",
      duration: "Muda wa Kifurushi",
      durationValue: "Siku 5 / Usiku 4",
      group: "Aina ya Ziara",
      groupValue: "Binafsi / Familia",
      submit: "Thibitisha Ombi la Safari",
      successTitle: "Asante Sana! Ombi Lako Limepokelewa",
      successDesc: "Timu yetu ya Zanzibar3D itawasiliana nawe kupitia barua pepe ndani ya saa 2 ili kukamilisha safari yako.",
      bookAnother: "Weka Safari Nyingine",
    },
    footer: {
      desc: "Lango lako la kidijitali la 3D kugundua fukwe, historia na utamaduni wa kipekee wa Zanzibar.",
      quickLinks: "Viungo vya Haraka",
      contact: "Mawasiliano",
      newsletter: "Jarida la Safari",
      newsletterDesc: "Jiunge upate ofa mpya za hoteli na ziara za Zanzibar.",
      emailPlaceholder: "Weka barua pepe yako",
      subscribedMsg: "Asante kwa kujiunga!",
      privacy: "Sera ya Faragha",
      terms: "Vigezo na Masharti",
      copyright: "© 2026 Zanzibar3D Tourism. Haki zote zimehifadhiwa.",
    },
  },

  en: {
    langPicker: {
      buttonLabel: "Choose Language",
      chooseTitle: "Choose Your Language",
      chooseSubtitle: "Switch the entire website experience instantly",
      currentLabel: "Active",
    },
    nav: {
      home: "Home",
      destinations: "Destinations",
      gallery: "Gallery",
      about: "About",
      book: "Book Trip",
      bookNow: "Book Now",
      contactLabel: "Contact",
    },
    hero: {
      welcome: "Welcome to the Spice Island • Zanzibar",
      titleHighlight: "Turquoise Shores",
      titleRest: "& Timeless Zanzibar Heritage",
      subtitle:
        "Explore UNESCO-listed Stone Town, powdery white-sand beaches in Nungwi and Paje, lush spice plantations, and coral lagoons in interactive 3D.",
      bookNow: "Book Your Safari",
      chooseLangBtn: "Choose Language",
      exploreHint: "Live 4K Zanzibar Reality • Move cursor for 3D spatial depth",
      location: "Location",
      locationValue: "Stone Town, Unguja • Zanzibar, Tanzania",
      beaches: "Beaches",
      culture: "Culture",
      nature: "Nature",
      beachesDesc: "Nungwi, Kendwa & Paje",
      cultureDesc: "Stone Town & Spice Farms",
      natureDesc: "Jozani Forest & Safari Blue",
      hotspotNungwi: "Nungwi Beach",
      hotspotStoneTown: "Stone Town",
      hotspotJozani: "Jozani Forest",
      hotspotDhow: "Sunset Dhow",
    },
    destinations: {
      badge: "Top Island Experiences",
      title: "Iconic Zanzibar Destinations",
      subtitle:
        "Discover crystal-clear Indian Ocean lagoons, centuries-old Swahili architecture, and rare island wildlife.",
      perPerson: "per person",
      bookTour: "Book This Spot",
      regions: {
        north: "North Coast",
        south: "South East Coast",
        west: "West Coast",
        stoneTown: "Historic Quarter",
      },
      items: {
        nungwi: {
          name: "Nungwi Beach",
          desc: "Crystal-clear turquoise waters and glowing sunsets, famous for traditional dhow building and coral reef snorkeling.",
          tag: "Sunset & Dhows",
        },
        kendwa: {
          name: "Kendwa Rocks",
          desc: "Wide powdery white sands with tide-free swimming all day, luxury beachfront lounges, and vibrant moonlit nights.",
          tag: "All-Day Swimming",
        },
        paje: {
          name: "Paje Lagoon",
          desc: "World-renowned kitesurfing lagoon with warm shallow waters, swaying coconut palms, and local seaweed farms.",
          tag: "Kitesurfing Hub",
        },
        stonetown: {
          name: "Stone Town",
          desc: "A UNESCO World Heritage labyrinth of carved wooden doors, coral-stone palaces, spice bazaars, and the Old Fort.",
          tag: "UNESCO Heritage",
        },
        jozani: {
          name: "Jozani Chwaka Bay",
          desc: "Zanzibar's lush national park, home to endemic red colobus monkeys and scenic boardwalks through ancient mangroves.",
          tag: "Wildlife Park",
        },
        prison: {
          name: "Changuu (Prison) Island",
          desc: "A short boat ride from Stone Town featuring sanctuary giant Aldabra tortoises and vibrant snorkeling reefs.",
          tag: "Giant Tortoises",
        },
      },
    },
    gallery: {
      badge: "Visual Journey",
      title: "Moments Across Zanzibar",
      subtitle: "Authentic scenes of sailing dhows, coral alleys, aromatic spices, and turquoise shores.",
      captions: {
        dhow: "Traditional Dhows on Turquoise Waters",
        stoneTown: "Historic Alleys of Stone Town",
        palms: "Tropical Coconut Palms",
        paje: "Fishing Boats Along Paje Shore",
        spices: "Fresh Nutmeg, Cloves & Island Spices",
        tortoise: "Aldabra Giant Tortoise Sanctuary",
      },
    },
    about: {
      badge: "Island Heritage",
      title: "The Story of the Spice Islands",
      spiceCaption: "World-Famous Spice Plantations",
      spiceLocation: "Unguja & Pemba Archipelago",
      desc1:
        "Nestled in the warm Indian Ocean off Tanzania's coast, the Zanzibar Archipelago blends Swahili, Omani Arab, Persian, and Indian traditions into one unforgettable island culture.",
      desc2:
        "Wander the winding alleys of UNESCO-listed Stone Town, inhale fresh cloves, nutmeg, cinnamon, and vanilla on spice tours, and sail aboard handcrafted wooden dhows.",
      location: "Indian Ocean Gem",
      locationDesc: "Located 35 km off the coast of mainland Tanzania in East Africa.",
      climate: "Tropical Breeze",
      climateDesc: "Warm sunny days (26–31°C) cooled by gentle ocean trade winds.",
      activities: "Signature Adventures",
      activitiesDesc: "Reef diving, Safari Blue sandbanks, spice tours & sunset dhow sails.",
      facts: "The Archipelago",
      factsDesc: "Comprises Unguja, lush Pemba, and over 50 idyllic coral islets.",
    },
    booking: {
      badge: "Tailor-Made Holidays",
      title: "Plan Your Zanzibar Escape",
      subtitle: "Select your dream destination and travel dates — our local Zanzibar specialists will craft your itinerary.",
      choosePlaceholder: "Choose a destination...",
      fullName: "Full Name",
      fullNamePlaceholder: "e.g. Sarah Jenkins",
      email: "Email Address",
      emailPlaceholder: "sarah@example.com",
      destination: "Preferred Destination",
      date: "Travel Date",
      guests: "Number of Guests",
      transport: "Airport Transfers",
      transportValue: "Included VIP",
      duration: "Suggested Stay",
      durationValue: "5 Days / 4 Nights",
      group: "Tour Style",
      groupValue: "Private Guided",
      submit: "Confirm Safari Inquiry",
      successTitle: "Thank You! Your Zanzibar Inquiry Is Confirmed",
      successDesc: "Our local Stone Town concierge team will send your personalized itinerary within 2 hours.",
      bookAnother: "Plan Another Trip",
    },
    footer: {
      desc: "Your interactive 3D gateway to Zanzibar's turquoise beaches, spice heritage, and Swahili hospitality.",
      quickLinks: "Quick Links",
      contact: "Contact Us",
      newsletter: "Island Dispatches",
      newsletterDesc: "Receive seasonal resort offers and insider Zanzibar travel tips.",
      emailPlaceholder: "Enter your email",
      subscribedMsg: "Subscribed! Karibu Zanzibar.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      copyright: "© 2026 Zanzibar3D Tourism. All rights reserved.",
    },
  },

  ar: {
    langPicker: {
      buttonLabel: "اختر اللغة",
      chooseTitle: "اختر لغتك المفضلة",
      chooseSubtitle: "تصفّح موقع سياحة زنجبار بالكامل بلغتك",
      currentLabel: "مفعّلة",
    },
    nav: {
      home: "الرئيسية",
      destinations: "الوجهات",
      gallery: "المعرض",
      about: "عن زنجبار",
      book: "الحجز",
      bookNow: "احجز رحلتك",
      contactLabel: "تواصل معنا",
    },
    hero: {
      welcome: "مرحباً بكم في جزيرة التوابل • زنجبار",
      titleHighlight: "شواطئ فيروزية",
      titleRest: "وتراث عريق في قلب المحيط الهندي",
      subtitle:
        "استكشف مدينة ستون تاون التاريخية، وشواطئ نونجوي وباجي الرملية البيضاء، ومزارع القرنفل والتوابل بتجربة ثلاثية الأبعاد تفاعلية.",
      bookNow: "احجز رحلتك الآن",
      chooseLangBtn: "اختر اللغة",
      exploreHint: "اسحب لتدوير جزيرة زنجبار ثلاثية الأبعاد",
      location: "الموقع",
      locationValue: "ستون تاون، أونغوجا • زنجبار، تنزانيا",
      beaches: "الشواطئ",
      culture: "الثقافة والتراث",
      nature: "الطبيعة",
      beachesDesc: "نونجوي، كيندوا وباجي",
      cultureDesc: "ستون تاون ومزارع التوابل",
      natureDesc: "غابة جوزاني وسفاري بلو",
      hotspotNungwi: "شاطئ نونجوي",
      hotspotStoneTown: "ستون تاون",
      hotspotJozani: "غابة جوزاني",
      hotspotDhow: "مركب الداو التقليدي",
    },
    destinations: {
      badge: "أجمل معالم الجزيرة",
      title: "وجهات سياحية ساحرة في زنجبار",
      subtitle:
        "تمتّع بالمياه الفيروزية الصافية، والعمارة السواحيلية العُمانية التاريخية، والغابات الاستوائية النادرة.",
      perPerson: "للشخص",
      bookTour: "احجز هذه الوجهة",
      regions: {
        north: "الساحل الشمالي",
        south: "الساحل الجنوبي الشرقي",
        west: "الساحل الغربي",
        stoneTown: "المدينة التاريخية",
      },
      items: {
        nungwi: {
          name: "شاطئ نونجوي",
          desc: "مياه فيروزية صافية وغروب شمس ساحر مع رحلات مراكب الداو الخشبية والغوص السطحي بين الشعاب المرجانية.",
          tag: "غروب ومراكب الداو",
        },
        kendwa: {
          name: "شاطئ كيندوا",
          desc: "رمال بيضاء ناعمة ومياه هادئة صالحة للسباحة طوال اليوم مع منتجعات شاطئية فاخرة.",
          tag: "استجمام فاخر",
        },
        paje: {
          name: "بحيرة باجي",
          desc: "وجهة عالمية لرياضة ركوب الأمواج الشراعي ومياه ضحلة دافئة تحيط بها أشجار النخيل.",
          tag: "رياضات بحرية",
        },
        stonetown: {
          name: "ستون تاون (المدينة الحجرية)",
          desc: "موقع تراث عالمي لليونسكو يزخر بالأبواب الخشبية المنحوتة والقصور التاريخية وأسواق التوابل العريقة.",
          tag: "تراث اليونسكو",
        },
        jozani: {
          name: "غابة جوزاني",
          desc: "المحمية الوطنية الوحيدة في الجزيرة وموطن قرود الكولوبوس الحمراء النادرة وغابات المانغروف.",
          tag: "محمية طبيعية",
        },
        prison: {
          name: "جزيرة تشانغو (السجن)",
          desc: "رحلة بحرية قصيرة من ستون تاون لمشاهدة سلاحف ألدابرا العملاقة المعمّرة والشعاب المرجانية.",
          tag: "السلاحف العملاقة",
        },
      },
    },
    gallery: {
      badge: "جولة مصوّرة",
      title: "لقطات من سحر زنجبار",
      subtitle: "مشاهد حقيقية لمراكب الداو، وأزقة ستون تاون، والتوابل الطازجة والشواطئ الفيروزية.",
      captions: {
        dhow: "مراكب الداو التقليدية في المياه الفيروزية",
        stoneTown: "أزقة ستون تاون التاريخية",
        palms: "أشجار جوز الهند الاستوائية",
        paje: "قوارب الصيد على ساحل باجي",
        spices: "جوزة الطيب والقرنفل وتوابل الجزيرة",
        tortoise: "محمية السلاحف العملاقة",
      },
    },
    about: {
      badge: "تراث الجزيرة",
      title: "قصة وحضارة جزيرة التوابل",
      spiceCaption: "مزارع التوابل والقرنفل الشهيرة",
      spiceLocation: "أرخبيل أونغوجا وبيمبا",
      desc1:
        "تقع زنجبار في المحيط الهندي قبالة سواحل تنزانيا، وتجمع بتناغم فريد بين الحضارة السواحيلية والعربية العُمانية والفارسية والهندية.",
      desc2:
        "تجول في أزقة ستون تاون المسجلة في اليونسكو، واستنشق عبير القرنفل والقرفة وجوزة الطيب والفانيليا الطازجة من المزارع الاستوائية.",
      location: "جوهرة المحيط الهندي",
      locationDesc: "تقع على بُعد ٣٥ كم من ساحل شرق أفريقيا.",
      climate: "مناخ استوائي معتدل",
      climateDesc: "أجواء دافئة مشمسة طوال العام مع نسيم البحر المنعش.",
      activities: "أنشطة بحرية وثقافية",
      activitiesDesc: "الغوص، رحلات سفاري بلو، جولات التوابل والإبحار عند الغروب.",
      facts: "أرخبيل متكامل",
      factsDesc: "يضم جزيرتي أونغوجا وبيمبا وأكثر من ٥٠ جزيرة مرجانية.",
    },
    booking: {
      badge: "عطلات مصممة لك",
      title: "احجز رحلتك إلى زنجبار",
      subtitle: "اختر وجهتك المفضلة وتاريخ السفر وسيتولى فريقنا المحلي تنظيم رحلة أحلامك.",
      choosePlaceholder: "اختر الوجهة...",
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "مثال: أحمد الحارثي",
      email: "البريد الإلكتروني",
      emailPlaceholder: "ahmed@example.com",
      destination: "الوجهة المفضلة",
      date: "تاريخ الوصول",
      guests: "عدد المسافرين",
      transport: "توصيل المطار",
      transportValue: "مشمول VIP",
      duration: "المدة المقترحة",
      durationValue: "٥ أيام / ٤ ليالٍ",
      group: "نوع الجولة",
      groupValue: "خاصة مع مرشد",
      submit: "تأكيد طلب الحجز",
      successTitle: "شكراً لك! تم استلام طلب حجزك بنجاح",
      successDesc: "سيتواصل معك مستشار السفر في ستون تاون خلال ساعتين بتفاصيل برنامجك السياحي.",
      bookAnother: "حجز رحلة أخرى",
    },
    footer: {
      desc: "بوابتك التفاعلية ثلاثية الأبعاد لاكتشاف شواطئ زنجبار وتاريخها العريق وكرم ضيافتها.",
      quickLinks: "روابط سريعة",
      contact: "معلومات التواصل",
      newsletter: "النشرة البريدية",
      newsletterDesc: "اشترك للحصول على أحدث عروض المنتجعات والجولات في زنجبار.",
      emailPlaceholder: "أدخل بريدك الإلكتروني",
      subscribedMsg: "تم الاشتراك بنجاح! أهلاً بك.",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      copyright: "© 2026 سياحة زنجبار 3D. جميع الحقوق محفوظة.",
    },
  },

  fr: {
    langPicker: {
      buttonLabel: "Choisir la langue",
      chooseTitle: "Choisissez votre langue",
      chooseSubtitle: "Traduisez instantanément tout le site touristique",
      currentLabel: "Actif",
    },
    nav: {
      home: "Accueil",
      destinations: "Destinations",
      gallery: "Galerie",
      about: "Histoire",
      book: "Réserver",
      bookNow: "Réserver",
      contactLabel: "Contact",
    },
    hero: {
      welcome: "Bienvenue sur l'Île aux Épices • Zanzibar",
      titleHighlight: "Lagons Turquoise",
      titleRest: "& Héritage Swahili en 3D",
      subtitle:
        "Explorez la cité historique de Stone Town, les plages immaculées de Nungwi et Paje, ainsi que la forêt de Jozani grâce à notre carte 3D interactive.",
      bookNow: "Réserver un Séjour",
      chooseLangBtn: "Choisir la langue",
      exploreHint: "Faites glisser pour tourner l'île 3D",
      location: "Localisation",
      locationValue: "Stone Town, Unguja • Zanzibar, Tanzanie",
      beaches: "Plages",
      culture: "Culture",
      nature: "Nature",
      beachesDesc: "Nungwi, Kendwa & Paje",
      cultureDesc: "Stone Town & Fermes d'Épices",
      natureDesc: "Forêt de Jozani & Safari Blue",
      hotspotNungwi: "Plage de Nungwi",
      hotspotStoneTown: "Stone Town",
      hotspotJozani: "Forêt de Jozani",
      hotspotDhow: "Boutre Traditionnel",
    },
    destinations: {
      badge: "Incontournables de l'Archipel",
      title: "Destinations Phares à Zanzibar",
      subtitle:
        "Des plages de sable blanc bordées de cocotiers aux ruelles classées par l'UNESCO.",
      perPerson: "par pers.",
      bookTour: "Choisir cette étape",
      regions: {
        north: "Côte Nord",
        south: "Côte Sud-Est",
        west: "Côte Ouest",
        stoneTown: "Centre Historique",
      },
      items: {
        nungwi: {
          name: "Plage de Nungwi",
          desc: "Eaux cristallines, couchers de soleil flamboyants, chantiers de boutres traditionnels et plongée sur récif.",
          tag: "Croisière au coucher du soleil",
        },
        kendwa: {
          name: "Plage de Kendwa",
          desc: "Immense plage de sable fin permettant la baignade à toute marée et soirées animées au bord de l'océan.",
          tag: "Baignade toute la journée",
        },
        paje: {
          name: "Lagon de Paje",
          desc: "Paradis mondial du kitesurf aux eaux turquoise peu profondes et culture traditionnelle d'algues.",
          tag: "Spot de Kitesurf",
        },
        stonetown: {
          name: "Stone Town",
          desc: "Joyau classé à l'UNESCO célèbre pour ses portes sculptées, ses marchés aux épices et son Vieux Fort.",
          tag: "Patrimoine UNESCO",
        },
        jozani: {
          name: "Forêt de Jozani",
          desc: "Parc national abritant les singes colobes rouges endémiques de Zanzibar et une superbe mangrove.",
          tag: "Faune Endémique",
        },
        prison: {
          name: "Île de Changuu (Prison Island)",
          desc: "Excursion en bateau vers le sanctuaire des tortues géantes d'Aldabra et ses jardins coralliens.",
          tag: "Tortues Géantes",
        },
      },
    },
    gallery: {
      badge: "Inspiration Visuelle",
      title: "Galerie Photo de Zanzibar",
      subtitle: "Aperçu authentique des boutres, épices, tortues géantes et lagons de l'océan Indien.",
      captions: {
        dhow: "Boutres sur les eaux turquoise",
        stoneTown: "Ruelles historiques de Stone Town",
        palms: "Cocoteraie tropicale au soleil",
        paje: "Bateaux de pêcheurs sur la côte",
        spices: "Muscade fraîche, girofle et épices",
        tortoise: "Sanctuaire des tortues géantes",
      },
    },
    about: {
      badge: "À Propos de l'Archipel",
      title: "L'Âme de l'Île aux Épices",
      spiceCaption: "Jardins d'Épices Aromatiques",
      spiceLocation: "Archipel d'Unguja & Pemba",
      desc1:
        "Situé dans l'océan Indien au large de la Tanzanie, Zanzibar mêle avec élégance les héritages swahili, arabe, persan et indien.",
      desc2:
        "Flânez dans Stone Town, classée au patrimoine mondial de l'UNESCO, et découvrez les plantations de clous de girofle, vanille, cannelle et muscade.",
      location: "Perle de l'Océan Indien",
      locationDesc: "À 35 km au large des côtes tanzaniennes en Afrique de l'Est.",
      climate: "Climat Tropical",
      climateDesc: "Soleil généreux toute l'année adouci par les alizés marins.",
      activities: "Expériences Uniques",
      activitiesDesc: "Plongée, Safari Blue, route des épices et croisières en boutre.",
      facts: "L'Archipel",
      factsDesc: "Formé des îles principales Unguja et Pemba et de 50 îlots coralliens.",
    },
    booking: {
      badge: "Voyage Sur Mesure",
      title: "Réservez Votre Escapade à Zanzibar",
      subtitle: "Sélectionnez votre étape préférée et vos dates pour recevoir votre programme personnalisé.",
      choosePlaceholder: "Sélectionnez une destination...",
      fullName: "Nom Complet",
      fullNamePlaceholder: "ex. Claire Dubois",
      email: "Adresse E-mail",
      emailPlaceholder: "claire@example.com",
      destination: "Destination Choisie",
      date: "Date du Voyage",
      guests: "Nombre de Voyageurs",
      transport: "Transferts Aéroport",
      transportValue: "Inclus VIP",
      duration: "Durée Conseillée",
      durationValue: "5 Jours / 4 Nuits",
      group: "Formule",
      groupValue: "Circuit Privé",
      submit: "Confirmer la Réservation",
      successTitle: "Merci ! Votre demande est enregistrée",
      successDesc: "Notre équipe locale à Stone Town vous répondra sous 2 heures avec votre devis sur mesure.",
      bookAnother: "Planifier un autre séjour",
    },
    footer: {
      desc: "Votre portail 3D interactif pour explorer les plages, la culture et les épices de Zanzibar.",
      quickLinks: "Navigation",
      contact: "Contact",
      newsletter: "Lettre d'Évasion",
      newsletterDesc: "Recevez nos offres exclusives et conseils de voyage à Zanzibar.",
      emailPlaceholder: "Votre adresse e-mail",
      subscribedMsg: "Inscription confirmée !",
      privacy: "Confidentialité",
      terms: "Conditions",
      copyright: "© 2026 Zanzibar3D Tourism. Tous droits réservés.",
    },
  },

  it: {
    langPicker: {
      buttonLabel: "Scegli Lingua",
      chooseTitle: "Seleziona la tua lingua",
      chooseSubtitle: "Cambia istantaneamente la lingua di tutto il sito",
      currentLabel: "Attiva",
    },
    nav: {
      home: "Home",
      destinations: "Destinazioni",
      gallery: "Galleria",
      about: "Storia",
      book: "Prenota",
      bookNow: "Prenota Ora",
      contactLabel: "Contatti",
    },
    hero: {
      welcome: "Benvenuti sull'Isola delle Spezie • Zanzibar",
      titleHighlight: "Mare Turchese",
      titleRest: "e Magia Swahili in 3D",
      subtitle:
        "Scopri i vicoli storici di Stone Town, le spiagge bianchissime di Nungwi e Kendwa e la foresta di Jozani con un'esperienza 3D interattiva.",
      bookNow: "Prenota il Viaggio",
      chooseLangBtn: "Scegli Lingua",
      exploreHint: "Trascina per ruotare l'isola di Zanzibar in 3D",
      location: "Posizione",
      locationValue: "Stone Town, Unguja • Zanzibar, Tanzania",
      beaches: "Spiagge",
      culture: "Cultura",
      nature: "Natura",
      beachesDesc: "Nungwi, Kendwa e Paje",
      cultureDesc: "Stone Town e Tour delle Spezie",
      natureDesc: "Foresta di Jozani e Safari Blue",
      hotspotNungwi: "Spiaggia di Nungwi",
      hotspotStoneTown: "Stone Town",
      hotspotJozani: "Foresta di Jozani",
      hotspotDhow: "Dhow Tradizionale",
    },
    destinations: {
      badge: "Mete Imperdibili",
      title: "Le Meraviglie di Zanzibar",
      subtitle:
        "Lagune cristalline nell'Oceano Indiano, architettura patrimonio UNESCO e natura incontaminata.",
      perPerson: "a persona",
      bookTour: "Prenota Tour",
      regions: {
        north: "Costa Nord",
        south: "Costa Sud-Est",
        west: "Costa Ovest",
        stoneTown: "Centro Storico",
      },
      items: {
        nungwi: {
          name: "Spiaggia di Nungwi",
          desc: "Acque limpide color smeraldo, tramonti indimenticabili in dhow e snorkeling sulla barriera corallina.",
          tag: "Tramonti & Dhow",
        },
        kendwa: {
          name: "Spiaggia di Kendwa",
          desc: "Sabbia bianca finissima e mare balneabile tutto il giorno senza bassa marea, perfetta per il relax.",
          tag: "Relax Tutto il Giorno",
        },
        paje: {
          name: "Laguna di Paje",
          desc: "Capitale del kitesurf con acque basse e turchesi, palme da cocco e villaggi autentici.",
          tag: "Kitesurf & Natura",
        },
        stonetown: {
          name: "Stone Town",
          desc: "Patrimonio UNESCO celebre per i portoni intagliati, il Forte Vecchio e i profumatissimi mercati delle spezie.",
          tag: "Patrimonio UNESCO",
        },
        jozani: {
          name: "Foresta di Jozani",
          desc: "Parco nazionale che ospita il raro colobo rosso di Zanzibar e suggestivi sentieri tra le mangrovie.",
          tag: "Natura Protetta",
        },
        prison: {
          name: "Prison Island (Changuu)",
          desc: "Breve gita in barca da Stone Town per incontrare le tartarughe giganti di Aldabra e fare snorkeling.",
          tag: "Tartarughe Giganti",
        },
      },
    },
    gallery: {
      badge: "Viaggio Fotografico",
      title: "Cartoline da Zanzibar",
      subtitle: "Immagini autentiche di dhow a vela, vicoli storici, spezie fresche e spiagge tropicali.",
      captions: {
        dhow: "Vele di Dhow sul Mare Turchese",
        stoneTown: "Vicoli Storici di Stone Town",
        palms: "Palme Tropicali al Sole",
        paje: "Barche Tradizionali sulla Costa",
        spices: "Noce Moscata e Chiodi di Garofano",
        tortoise: "Tartarughe Giganti di Changuu",
      },
    },
    about: {
      badge: "Scopri l'Arcipelago",
      title: "Storia e Profumi di Zanzibar",
      spiceCaption: "Piantagioni di Spezie Tropicali",
      spiceLocation: "Arcipelago di Unguja e Pemba",
      desc1:
        "Adagiata nell'Oceano Indiano al largo della Tanzania, Zanzibar unisce tradizioni swahili, arabe, persiane e indiane in un'atmosfera unica al mondo.",
      desc2:
        "Esplora Stone Town, sito UNESCO, e partecipa ai celebri Spice Tour tra alberi di cannella, chiodi di garofano, noce moscata e vaniglia.",
      location: "Oceano Indiano",
      locationDesc: "A soli 35 km dalla costa orientale della Tanzania.",
      climate: "Clima Tropicale",
      climateDesc: "Temperature calde e piacevoli tutto l'anno accarezzate dagli alisei.",
      activities: "Esperienze",
      activitiesDesc: "Snorkeling, Safari Blue, tour delle spezie e crociere al tramonto.",
      facts: "L'Arcipelago",
      factsDesc: "Comprende Unguja, la verde Pemba e oltre 50 isolotti corallini.",
    },
    booking: {
      badge: "Vacanze su Misura",
      title: "Prenota la Tua Vacanza a Zanzibar",
      subtitle: "Scegli la destinazione e le date: i nostri consulenti locali creeranno il tuo itinerario.",
      choosePlaceholder: "Scegli una destinazione...",
      fullName: "Nome e Cognome",
      fullNamePlaceholder: "es. Marco Rossi",
      email: "Indirizzo Email",
      emailPlaceholder: "marco@example.com",
      destination: "Destinazione",
      date: "Data di Partenza",
      guests: "Numero di Ospiti",
      transport: "Transfer Aeroporto",
      transportValue: "Incluso VIP",
      duration: "Durata Consigliata",
      durationValue: "5 Giorni / 4 Notti",
      group: "Tipologia Tour",
      groupValue: "Privato con Guida",
      submit: "Conferma Richiesta",
      successTitle: "Grazie! Richiesta Ricevuta con Successo",
      successDesc: "Il nostro team a Zanzibar ti invierà via email il programma personalizzato entro 2 ore.",
      bookAnother: "Nuova Prenotazione",
    },
    footer: {
      desc: "La tua guida 3D interattiva alle spiagge, alla storia e all'ospitalità di Zanzibar.",
      quickLinks: "Link Rapidi",
      contact: "Contatti",
      newsletter: "Newsletter",
      newsletterDesc: "Ricevi offerte esclusive sui resort e consigli di viaggio.",
      emailPlaceholder: "La tua email",
      subscribedMsg: "Iscrizione completata!",
      privacy: "Privacy",
      terms: "Termini",
      copyright: "© 2026 Zanzibar3D Tourism. Tutti i diritti riservati.",
    },
  },

  de: {
    langPicker: {
      buttonLabel: "Sprache wählen",
      chooseTitle: "Sprache auswählen",
      chooseSubtitle: "Wechseln Sie sofort die Sprache der gesamten Website",
      currentLabel: "Aktiv",
    },
    nav: {
      home: "Startseite",
      destinations: "Reiseziele",
      gallery: "Galerie",
      about: "Über Sansibar",
      book: "Buchen",
      bookNow: "Jetzt Buchen",
      contactLabel: "Kontakt",
    },
    hero: {
      welcome: "Willkommen auf der Gewürzinsel • Sansibar",
      titleHighlight: "Türkises Meer",
      titleRest: "& Swahili-Kultur in 3D erleben",
      subtitle:
        "Entdecken Sie das UNESCO-Welterbe Stone Town, schneeweiße Strände in Nungwi und Paje sowie den Jozani-Regenwald in einer interaktiven 3D-Welt.",
      bookNow: "Reise Anfragen",
      chooseLangBtn: "Sprache wählen",
      exploreHint: "Ziehen zum Drehen der 3D-Insel Sansibar",
      location: "Standort",
      locationValue: "Stone Town, Unguja • Sansibar, Tansania",
      beaches: "Strände",
      culture: "Kultur",
      nature: "Natur",
      beachesDesc: "Nungwi, Kendwa & Paje",
      cultureDesc: "Stone Town & Gewürzfarmen",
      natureDesc: "Jozani-Wald & Safari Blue",
      hotspotNungwi: "Strand von Nungwi",
      hotspotStoneTown: "Stone Town",
      hotspotJozani: "Jozani-Wald",
      hotspotDhow: "Traditionelle Dhau",
    },
    destinations: {
      badge: "Beliebteste Orte",
      title: "Traumziele auf Sansibar",
      subtitle:
        "Von puderzuckerweißen Traumstränden bis zu historischen Korallenstein-Palästen.",
      perPerson: "pro Person",
      bookTour: "Tour auswählen",
      regions: {
        north: "Nordküste",
        south: "Südostküste",
        west: "Westküste",
        stoneTown: "Altstadt",
      },
      items: {
        nungwi: {
          name: "Nungwi Beach",
          desc: "Glasklares türkisfarbenes Wasser, traditioneller Dhau-Bootsbau und traumhafte Sonnenuntergänge.",
          tag: "Sonnenuntergang & Dhau",
        },
        kendwa: {
          name: "Kendwa Beach",
          desc: "Breiter weißer Sandstrand mit gezeitenunabhängigem Schwimmen und entspannten Strandresorts.",
          tag: "Ganztägig Schwimmen",
        },
        paje: {
          name: "Lagune von Paje",
          desc: "Weltbekanntes Kitesurf-Revier mit flachem, warmem Lagunenwasser und Kokospalmen.",
          tag: "Kitesurf-Paradies",
        },
        stonetown: {
          name: "Stone Town",
          desc: "UNESCO-Weltkulturerbe mit kunstvoll geschnitzten Holztüren, Gewürzbasaren und alter Festung.",
          tag: "UNESCO-Welterbe",
        },
        jozani: {
          name: "Jozani-Nationalpark",
          desc: "Heimat der seltenen Roten Stummelaffen Sansibars und beeindruckender Mangrovenpfade.",
          tag: "Nationalpark",
        },
        prison: {
          name: "Changuu (Prison Island)",
          desc: "Kurze Bootsfahrt ab Stone Town zu den jahrhundertealten Aldabra-Riesenschildkröten.",
          tag: "Riesenschildkröten",
        },
      },
    },
    gallery: {
      badge: "Impressionen",
      title: "Sansibar in Bildern",
      subtitle: "Echte Einblicke in Segel-Dhaus, Altstadtgassen, Gewürze und Korallenstrände.",
      captions: {
        dhow: "Traditionelle Dhaus im türkisen Ozean",
        stoneTown: "Historische Gassen von Stone Town",
        palms: "Kokospalmen unter blauem Himmel",
        paje: "Fischerboote an der Ostküste",
        spices: "Frische Muskatnuss & Gewürznelken",
        tortoise: "Aldabra-Riesenschildkröten",
      },
    },
    about: {
      badge: "Geschichte & Natur",
      title: "Das Geheimnis der Gewürzinseln",
      spiceCaption: "Duftende Gewürzgärten",
      spiceLocation: "Archipel Unguja & Pemba",
      desc1:
        "Vor der Küste Tansanias im Indischen Ozean gelegen, vereint Sansibar afrikanische Swahili-Traditionen mit arabischen, persischen und indischen Einflüssen.",
      desc2:
        "Besuchen Sie das UNESCO-geschützte Stone Town und erleben Sie frische Nelken, Zimt, Muskat und Vanille direkt auf den Gewürzplantagen.",
      location: "Indischer Ozean",
      locationDesc: "Nur 35 km vor der ostafrikanischen Küste Tansanias.",
      climate: "Tropisches Klima",
      climateDesc: "Ganzjährig angenehm warm bei erfrischender Meeresbrise.",
      activities: "Aktivitäten",
      activitiesDesc: "Tauchen, Schnorcheln, Safari Blue, Gewürztouren & Dhau-Segeln.",
      facts: "Das Archipel",
      factsDesc: "Besteht aus Unguja, Pemba und über 50 kleinen Koralleninseln.",
    },
    booking: {
      badge: "Individuelle Reiseplanung",
      title: "Ihren Sansibar-Urlaub Buchen",
      subtitle: "Wählen Sie Ihr Wunschziel und Reisedatum – unser Team vor Ort erstellt Ihr Angebot.",
      choosePlaceholder: "Reiseziel auswählen...",
      fullName: "Vollständiger Name",
      fullNamePlaceholder: "z. B. Lukas Weber",
      email: "E-Mail-Adresse",
      emailPlaceholder: "lukas@example.com",
      destination: "Gewünschtes Ziel",
      date: "Reisedatum",
      guests: "Anzahl der Gäste",
      transport: "Flughafentransfer",
      transportValue: "VIP Inklusive",
      duration: "Empfohlene Dauer",
      durationValue: "5 Tage / 4 Nächte",
      group: "Reiseart",
      groupValue: "Privat & Geführt",
      submit: "Buchungsanfrage Senden",
      successTitle: "Vielen Dank! Ihre Anfrage ist eingegangen",
      successDesc: "Unser lokales Team in Stone Town meldet sich innerhalb von 2 Stunden per E-Mail bei Ihnen.",
      bookAnother: "Weitere Reise planen",
    },
    footer: {
      desc: "Ihr interaktives 3D-Reiseportal für Sansibars Traumstrände, Kultur und Natur.",
      quickLinks: "Schnellzugriff",
      contact: "Kontakt",
      newsletter: "Reise-Newsletter",
      newsletterDesc: "Erhalten Sie exklusive Resort-Angebote und Sansibar-Reisetipps.",
      emailPlaceholder: "Ihre E-Mail-Adresse",
      subscribedMsg: "Erfolgreich angemeldet!",
      privacy: "Datenschutz",
      terms: "AGB",
      copyright: "© 2026 Zanzibar3D Tourism. Alle Rechte vorbehalten.",
    },
  },

  es: {
    langPicker: {
      buttonLabel: "Elegir Idioma",
      chooseTitle: "Elige tu idioma",
      chooseSubtitle: "Cambia el idioma de todo el sitio web al instante",
      currentLabel: "Activo",
    },
    nav: {
      home: "Inicio",
      destinations: "Destinos",
      gallery: "Galería",
      about: "Historia",
      book: "Reservar",
      bookNow: "Reservar Ahora",
      contactLabel: "Contacto",
    },
    hero: {
      welcome: "Bienvenido a la Isla de las Especias • Zanzíbar",
      titleHighlight: "Aguas Turquesas",
      titleRest: "y Cultura Suajili en 3D",
      subtitle:
        "Explora Stone Town, las playas de arena blanca de Nungwi y Paje, y las rutas de especias tropicales en una experiencia interactiva en 3D.",
      bookNow: "Reservar Aventura",
      chooseLangBtn: "Elegir Idioma",
      exploreHint: "Arrastra para girar la isla 3D de Zanzíbar",
      location: "Ubicación",
      locationValue: "Stone Town, Unguja • Zanzíbar, Tanzania",
      beaches: "Playas",
      culture: "Cultura",
      nature: "Naturaleza",
      beachesDesc: "Nungwi, Kendwa y Paje",
      cultureDesc: "Stone Town y Ruta de Especias",
      natureDesc: "Bosque Jozani y Safari Blue",
      hotspotNungwi: "Playa Nungwi",
      hotspotStoneTown: "Stone Town",
      hotspotJozani: "Bosque Jozani",
      hotspotDhow: "Velero Dhow",
    },
    destinations: {
      badge: "Lugares Imprescindibles",
      title: "Destinos Populares en Zanzíbar",
      subtitle:
        "Lagunas cristalinas en el océano Índico, arquitectura declarada Patrimonio Mundial y fauna única.",
      perPerson: "por persona",
      bookTour: "Elegir este tour",
      regions: {
        north: "Costa Norte",
        south: "Costa Sureste",
        west: "Costa Oeste",
        stoneTown: "Casco Histórico",
      },
      items: {
        nungwi: {
          name: "Playa de Nungwi",
          desc: "Aguas turquesas cristalinas, astilleros artesanales de veleros dhow y atardeceres inolvidables.",
          tag: "Atardecer en Dhow",
        },
        kendwa: {
          name: "Playa de Kendwa",
          desc: "Amplia playa de arena blanca ideal para nadar todo el día sin cambios bruscos de marea.",
          tag: "Nado Todo el Día",
        },
        paje: {
          name: "Laguna de Paje",
          desc: "Meca mundial del kitesurf con aguas cálidas poco profundas y cocoteros frente al mar.",
          tag: "Paraíso Kitesurf",
        },
        stonetown: {
          name: "Stone Town",
          desc: "Joya de la UNESCO famosa por sus puertas talladas, el Fuerte Antiguo y mercados de especias.",
          tag: "Patrimonio UNESCO",
        },
        jozani: {
          name: "Bosque de Jozani",
          desc: "Parque nacional hogar del mono colobo rojo de Zanzíbar y pasarelas entre manglares.",
          tag: "Parque Nacional",
        },
        prison: {
          name: "Isla Changuu (Prison Island)",
          desc: "Paseo en barco desde Stone Town para visitar tortugas gigantes de Aldabra y arrecifes de coral.",
          tag: "Tortugas Gigantes",
        },
      },
    },
    gallery: {
      badge: "Galería Visual",
      title: "Postales de Zanzíbar",
      subtitle: "Escenas reales de veleros dhow, callejones históricos, especias y playas del Índico.",
      captions: {
        dhow: "Veleros Dhow en Aguas Turquesas",
        stoneTown: "Calles Históricas de Stone Town",
        palms: "Palmeras Tropicales Bajo el Sol",
        paje: "Barcos Pesqueros en la Costa",
        spices: "Nuez Moscada, Clavo y Especias",
        tortoise: "Santuario de Tortugas Gigantes",
      },
    },
    about: {
      badge: "Nuestra Historia",
      title: "El Encanto de las Islas de las Especias",
      spiceCaption: "Plantaciones de Especias",
      spiceLocation: "Archipiélago de Unguja y Pemba",
      desc1:
        "Ubicado en el océano Índico frente a Tanzania, Zanzíbar fusiona tradiciones suajilis, árabes, persas e indias en una cultura isleña fascinante.",
      desc2:
        "Recorre Stone Town (Patrimonio de la UNESCO) y descubre plantaciones aromáticas de clavo de olor, canela, nuez moscada y vainilla.",
      location: "Océano Índico",
      locationDesc: "A 35 km de la costa continental de Tanzania en África Oriental.",
      climate: "Clima Tropical",
      climateDesc: "Días cálidos y soleados todo el año con suave brisa marina.",
      activities: "Aventuras",
      activitiesDesc: "Buceo, Safari Blue, ruta de especias y paseos en dhow al atardecer.",
      facts: "El Archipiélago",
      factsDesc: "Formado por Unguja, Pemba y más de 50 islotes coralinos.",
    },
    booking: {
      badge: "Viajes a Medida",
      title: "Reserva Tu Viaje a Zanzíbar",
      subtitle: "Elige tu destino favorito y fecha de viaje; nuestros expertos locales diseñarán tu ruta.",
      choosePlaceholder: "Selecciona un destino...",
      fullName: "Nombre Completo",
      fullNamePlaceholder: "ej. Sofía Martínez",
      email: "Correo Electrónico",
      emailPlaceholder: "sofia@example.com",
      destination: "Destino Preferido",
      date: "Fecha de Viaje",
      guests: "Número de Viajeros",
      transport: "Traslado Aeropuerto",
      transportValue: "Incluido VIP",
      duration: "Estancia Sugerida",
      durationValue: "5 Días / 4 Noches",
      group: "Modalidad",
      groupValue: "Tour Privado",
      submit: "Confirmar Reserva",
      successTitle: "¡Gracias! Hemos recibido tu solicitud",
      successDesc: "Nuestro equipo en Stone Town te enviará tu itinerario personalizado en menos de 2 horas.",
      bookAnother: "Planear otro viaje",
    },
    footer: {
      desc: "Tu portal 3D interactivo para descubrir las playas turquesas y la cultura de Zanzíbar.",
      quickLinks: "Enlaces Rápidos",
      contact: "Contacto",
      newsletter: "Boletín de Viajes",
      newsletterDesc: "Recibe ofertas exclusivas de resorts y consejos locales.",
      emailPlaceholder: "Tu correo electrónico",
      subscribedMsg: "¡Suscripción completada!",
      privacy: "Privacidad",
      terms: "Términos",
      copyright: "© 2026 Zanzibar3D Tourism. Todos los derechos reservados.",
    },
  },
};

interface LanguageContextType {
  lang: Lang;
  langMeta: LanguageMeta;
  setLang: (lang: Lang) => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  tr: Translations;
  selectedBookingDest: DestinationId | "";
  selectDestinationForBooking: (dest: DestinationId) => void;
  customPlan: CustomPlanSelection | null;
  applyCustomPlanToBooking: (plan: CustomPlanSelection, suggestedDest?: DestinationId) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "zanzibar3d_lang";
const CURRENCY_STORAGE_KEY = "zanzibar3d_currency";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return "sw";
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY) as CurrencyCode | null;
      if (saved && CURRENCIES.some((c) => c.code === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return "USD";
  });

  const [selectedBookingDest, setSelectedBookingDest] = useState<DestinationId | "">("");
  const [customPlan, setCustomPlan] = useState<CustomPlanSelection | null>(null);

  const langMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
  const currencyMeta = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
  }, [lang, langMeta.dir]);

  const setLang = (next: Lang) => {
    setLangState(next);
  };

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, code);
    } catch {
      // ignore
    }
  };

  const formatPrice = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currencyMeta.rate);
    return `${currencyMeta.symbol}${converted.toLocaleString()}`;
  };

  const selectDestinationForBooking = (dest: DestinationId) => {
    setSelectedBookingDest(dest);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const applyCustomPlanToBooking = (
    plan: CustomPlanSelection,
    suggestedDest: DestinationId = "nungwi"
  ) => {
    setCustomPlan(plan);
    setSelectedBookingDest(suggestedDest);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const tr: Translations = {
    ...baseTranslations[lang],
    extra: extraTranslations[lang],
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        langMeta,
        setLang,
        currency,
        setCurrency,
        formatPrice,
        tr,
        selectedBookingDest,
        selectDestinationForBooking,
        customPlan,
        applyCustomPlanToBooking,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
};
