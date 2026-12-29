export type LanguageCode = "en" | "ur" | "gu" | "fr" | "ms" | "af" | "my";

export interface LanguageConfig {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  regionHint: string;
  dir: "ltr" | "rtl";
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: "en",
    nativeName: "English",
    englishName: "English",
    regionHint: "International",
    dir: "ltr",
  },
  {
    code: "ur",
    nativeName: "اردو",
    englishName: "Urdu",
    regionHint: "Pakistan · India · Global",
    dir: "rtl",
  },
  {
    code: "gu",
    nativeName: "ગુજરાતી",
    englishName: "Gujarati",
    regionHint: "Gujarat Heartland",
    dir: "ltr",
  },
  {
    code: "fr",
    nativeName: "Français",
    englishName: "French",
    regionHint: "Réunion · Mauritius",
    dir: "ltr",
  },
  {
    code: "ms",
    nativeName: "Bahasa Melayu",
    englishName: "Malay",
    regionHint: "Malaysia · Singapore",
    dir: "ltr",
  },
  {
    code: "af",
    nativeName: "Afrikaans",
    englishName: "Afrikaans",
    regionHint: "South Africa",
    dir: "ltr",
  },
  {
    code: "my",
    nativeName: "မြန်မာဘာသာ",
    englishName: "Burmese",
    regionHint: "Myanmar (Burma)",
    dir: "ltr",
  },
];

export interface FallbackCopy {
  portalTitle: string;
  portalSubtitle: string;
  navBranches: string;
  navHistory: string;
  navDiaspora: string;
  navArchive: string;
  navEtymology: string;
  navNotable: string;
  searchPlaceholder: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  ctaBranches: string;
  ctaMigrations: string;
  ctaArchive: string;
  ctaOrigins: string;
  fallbackNotice: string;
}

export const FALLBACK_DICTIONARY: Record<LanguageCode, FallbackCopy> = {
  en: {
    portalTitle: "Sunni Bohra Heritage",
    portalSubtitle: "International Digital Archive & Diaspora Atlas",
    navBranches: "Branches",
    navHistory: "History",
    navDiaspora: "Diaspora",
    navArchive: "Archive",
    navEtymology: "Etymology",
    navNotable: "Notable Figures",
    searchPlaceholder: "Search archive, villages, figures...",
    heroEyebrow: "THE INTERNATIONAL SUNNI BOHRA HERITAGE PORTAL",
    heroHeadline:
      "Preserving Centuries of Faith, Trade, and Resilience Across the Indian Ocean.",
    heroSubheadline:
      "A museum-grade digital archive, historical encyclopedia, and interactive diaspora atlas documenting the Sunni Bohra (Sunni Vohra) community from ancient Gujarat to six continents.",
    ctaBranches: "Explore the Branches",
    ctaMigrations: "Trace the Migrations",
    ctaArchive: "Browse the Archive",
    ctaOrigins: "Ancient Origins",
    fallbackNotice: "Built-in interface labels active (external translator unavailable).",
  },
  ur: {
    portalTitle: "سنی بوہرا ورثہ",
    portalSubtitle: "بین الاقوامی ڈیجیٹل آرکائیو اور ڈائسپورا اٹلس",
    navBranches: "شاخیں",
    navHistory: "تاریخ",
    navDiaspora: "عالمی ہجرت",
    navArchive: "آرکائیو",
    navEtymology: "لسانیات",
    navNotable: "نامور شخصیات",
    searchPlaceholder: "آرکائیو، گاؤں اور شخصیات تلاش کریں...",
    heroEyebrow: "بین الاقوامی سنی بوہرا ثقافتی ورثہ پورٹل",
    heroHeadline:
      "بحرِ ہند کے پار صدیوں پر محیط ایمان، تجارت اور استقامت کا تحفظ۔",
    heroSubheadline:
      "قدیم گجرات سے چھ براعظموں تک سنی بوہرا (سنی وہرا) برادری کی تاریخ، ثقافت اور عالمی ہجرت کا مستند ڈیجیٹل میوزیم اور انسائیکلوپیڈیا۔",
    ctaBranches: "شاخیں دریافت کریں",
    ctaMigrations: "ہجرت کے راستے",
    ctaArchive: "آرکائیو دیکھیں",
    ctaOrigins: "قدیم تاریخ",
    fallbackNotice: "اردو لے آؤٹ اور بنیادی ترجمہ فعال ہے۔",
  },
  gu: {
    portalTitle: "સુન્ની બોહરા વારસો",
    portalSubtitle: "આંતરરાષ્ટ્રીય ડિજિટલ આર્કાઇવ અને ડાયસ્પોરા એટલાસ",
    navBranches: "શાખાઓ",
    navHistory: "ઇતિહાસ",
    navDiaspora: "વૈશ્વિક વસાહત",
    navArchive: "આર્કાઇવ",
    navEtymology: "ભાષા અને શબ્દકોશ",
    navNotable: "નામાંકિત વ્યક્તિઓ",
    searchPlaceholder: "આર્કાઇવ, ગામો, વ્યક્તિઓ શોધો...",
    heroEyebrow: "આંતરરાષ્ટ્રીય સુન્ની બોહરા હેરિટેજ પોર્ટલ",
    heroHeadline:
      "હિંદ મહાસાગર પાર સદીઓની શ્રદ્ધા, વેપાર અને અડગતાનું જતન.",
    heroSubheadline:
      "પ્રાચીન ગુજરાતથી છ ખંડો સુધી ફેલાયેલા સુન્ની બોહરા (સુન્ની વોહરા) સમાજનો સંગ્રહાલય-સ્તરનો ડિજિટલ આર્કાઇવ અને ઐતિહાસિક જ્ઞાનકોશ.",
    ctaBranches: "શાખાઓ જાણો",
    ctaMigrations: "સ્થળાંતરના માર્ગો",
    ctaArchive: "આર્કાઇવ નિહાળો",
    ctaOrigins: "પ્રાચીન મૂળ",
    fallbackNotice: "બિલ્ટ-ઇન ગુજરાતી નેવિગેશન સક્રિય છે.",
  },
  fr: {
    portalTitle: "Patrimoine Sunni Bohra",
    portalSubtitle: "Archives Numériques & Atlas de la Diaspora",
    navBranches: "Branches",
    navHistory: "Histoire",
    navDiaspora: "Diaspora",
    navArchive: "Archives",
    navEtymology: "Étymologie",
    navNotable: "Figures Notables",
    searchPlaceholder: "Rechercher archives, villages, figures...",
    heroEyebrow: "PORTAIL INTERNATIONAL DU PATRIMOINE SUNNI BOHRA",
    heroHeadline:
      "Préserver des siècles de foi, de commerce et de résilience à travers l'océan Indien.",
    heroSubheadline:
      "Des archives numériques muséales, une encyclopédie historique et un atlas interactif de la diaspora documentant la communauté Sunni Bohra du Gujarat antique aux six continents.",
    ctaBranches: "Explorer les Branches",
    ctaMigrations: "Tracer les Migrations",
    ctaArchive: "Parcourir les Archives",
    ctaOrigins: "Origines Anciennes",
    fallbackNotice: "Libellés français intégrés actifs (traducteur externe bloqué).",
  },
  ms: {
    portalTitle: "Warisan Sunni Bohra",
    portalSubtitle: "Arkib Digital Antarabangsa & Atlas Diaspora",
    navBranches: "Cabang",
    navHistory: "Sejarah",
    navDiaspora: "Diaspora",
    navArchive: "Arkib",
    navEtymology: "Etimologi",
    navNotable: "Tokoh Terkemuka",
    searchPlaceholder: "Cari arkib, kampung, tokoh...",
    heroEyebrow: "PORTAL WARISAN ANTARABANGSA SUNNI BOHRA",
    heroHeadline:
      "Memelihara Berabad-abad Iman, Perdagangan dan Ketabahan Merentasi Lautan Hindi.",
    heroSubheadline:
      "Arkib digital bertaraf muzium, ensiklopedia sejarah, dan atlas diaspora interaktif yang mendokumentasikan komuniti Sunni Bohra dari Gujarat purba ke enam benua.",
    ctaBranches: "Terokai Cabang",
    ctaMigrations: "Jejaki Penghijrahan",
    ctaArchive: "Layari Arkib",
    ctaOrigins: "Asal Usul Purba",
    fallbackNotice: "Label antara muka Bahasa Melayu terbina dalam aktif.",
  },
  af: {
    portalTitle: "Sunni Bohra Erfenis",
    portalSubtitle: "Internasionale Digitale Argief & Diaspora-atlas",
    navBranches: "Takke",
    navHistory: "Geskiedenis",
    navDiaspora: "Diaspora",
    navArchive: "Argief",
    navEtymology: "Etimologie",
    navNotable: "Bekende Figure",
    searchPlaceholder: "Soek argief, dorpe, figure...",
    heroEyebrow: "DIE INTERNASIONALE SUNNI BOHRA ERFENISPORTAAL",
    heroHeadline:
      "Bewaring van Eeue se Geloof, Handel en Veerkragtigheid oor die Indiese Oseaan.",
    heroSubheadline:
      "'n Museumgraad digitale argief, historiese ensiklopedie en interaktiewe diaspora-atlas wat die Sunni Bohra-gemeenskap van antieke Gujarat tot ses kontinente dokumenteer.",
    ctaBranches: "Verken die Takke",
    ctaMigrations: "Volg die Migrasies",
    ctaArchive: "Blaai deur die Argief",
    ctaOrigins: "Antieke Oorsprong",
    fallbackNotice: "Ingeboude Afrikaanse etikette aktief (eksterne vertaler onbeskikbaar).",
  },
  my: {
    portalTitle: "ဆွန်နီဘိုဟရာ အမွေအနှစ်",
    portalSubtitle: "နိုင်ငံတကာ ဒစ်ဂျစ်တယ်မော်ကွန်းတိုက်နှင့် ပျံ့နှံ့နေထိုင်မှုမြေပုံ",
    navBranches: "အကိုင်းအခက်များ",
    navHistory: "သမိုင်းကြောင်း",
    navDiaspora: "ကမ္ဘာလုံးဆိုင်ရာ ပြောင်းရွှေ့မှု",
    navArchive: "မော်ကွန်းတိုက်",
    navEtymology: "ဘာသာဗေဒ",
    navNotable: "ထင်ရှားသူများ",
    searchPlaceholder: "မော်ကွန်းတိုက်၊ ကျေးရွာများ ရှာဖွေရန်...",
    heroEyebrow: "နိုင်ငံတကာ ဆွန်နီဘိုဟရာ အမွေအနှစ် ပေါ်တယ်",
    heroHeadline:
      "အိန္ဒိယသမုဒ္ဒရာတစ်လျှောက် ရာစုနှစ်များစွာ ယုံကြည်မှု၊ ကုန်သွယ်မှုနှင့် ကြံ့ခိုင်မှုကို ထိန်းသိမ်းခြင်း။",
    heroSubheadline:
      "ရှေးဟောင်းဂူဂျာရတ်မှ တိုက်ကြီးခြောက်တိုက်အထိ ဆွန်နီဘိုဟရာ လူမှုအသိုင်းအဝိုင်း၏ သမိုင်းနှင့် ယဉ်ကျေးမှုကို မှတ်တမ်းတင်ထားသော ပြတိုက်အဆင့် ဒစ်ဂျစ်တယ်မော်ကွန်းတိုက်။",
    ctaBranches: "အကိုင်းအခက်များ လေ့လာရန်",
    ctaMigrations: "ပြောင်းရွှေ့မှုလမ်းကြောင်းများ",
    ctaArchive: "မော်ကွန်းတိုက် ကြည့်ရှုရန်",
    ctaOrigins: "ရှေးဟောင်းသမိုင်း",
    fallbackNotice: "မြန်မာဘာသာ အခြေခံစာသားများ အသက်ဝင်နေပါသည်။",
  },
};

export function getLanguageConfig(code: LanguageCode): LanguageConfig {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0]
  );
}
