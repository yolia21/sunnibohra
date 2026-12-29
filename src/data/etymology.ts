export interface EtymologyStage {
  stage: number;
  language: string;
  scriptWord: string;
  transliteration: string;
  meaning: string;
  note: string;
}

export interface SurnameGroup {
  category: string;
  description: string;
  examples: { name: string; originNote: string }[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  gujaratiScript?: string;
  category: "Kinship & Community" | "Culinary Heritage" | "Daily & Mercantile" | "Faith & Ceremony";
  pronunciation: string;
  meaning: string;
  etymologyOrigin: string;
  usageNote: string;
}

export const ETYMOLOGY_TREE: EtymologyStage[] = [
  {
    stage: 1,
    language: "Sanskrit Root",
    scriptWord: "व्यवहार",
    transliteration: "Vyavahāra",
    meaning: "Commerce, transaction, lawful dealing, conduct",
    note: "Found in classical Sanskrit commercial treatises denoting trade, contract, and ethical mercantile exchange.",
  },
  {
    stage: 2,
    language: "Old & Middle Gujarati Verb",
    scriptWord: "વોહરવું",
    transliteration: "Vohorvu / Vohrvu",
    meaning: "To trade, to purchase, to transact",
    note: "Still used in Gujarati households today when speaking of purchasing provisions or conducting honest trade.",
  },
  {
    stage: 3,
    language: "Community Designation",
    scriptWord: "વોહરા / બોહરા",
    transliteration: "Vohra / Bohra",
    meaning: "Merchant, trader, person of commerce",
    note: "In Gujarati pronunciation, initial 'v' (વ) and 'b' (બ) historically alternate across dialects—producing both Vohra and Bohra.",
  },
];

export const REGIONAL_NAMING_NUANCES = [
  {
    form: "Vohra (વોહરા)",
    whereUsed: "Charotar (Anand/Kheda), Bharuch, Patan, Ahmedabad, and Gujarati-language records",
    explanation:
      "Closest to the Gujarati verb vohorvu. Widely used as both a community descriptor ('Sunni Vohra') and a family surname across Central and North Gujarat.",
  },
  {
    form: "Bohra (બોહરા / بوہرا)",
    whereUsed: "Surat, South Africa, Burma (Myanmar), Mauritius/Réunion, UK, and English/Urdu historical records",
    explanation:
      "Reflects the natural v→b phonetic shift in South Gujarati and Hindustani/Urdu rendering, popularized internationally through colonial port registries and census records.",
  },
  {
    form: "Ja'fari Bohra (جعفری بوہرا)",
    whereUsed: "15th–19th century Persian chronicles (such as Mir'at-i-Ahmadi) and classical historical texts",
    explanation:
      "The historical designation for Sunni Bohras following the 14th–15th century Gujarat Sultanate era, honoring the Sunni scholar Syed Ja'far.",
  },
];

export const SURNAME_GROUPS: SurnameGroup[] = [
  {
    category: "Village & Geographic Surnames",
    description:
      "Derived from ancestral towns and villages in Surat, Bharuch, and Charotar—preserving geographic memory even four generations into the diaspora.",
    examples: [
      { name: "Kathrada", originNote: "From Kathor (Surat district)" },
      { name: "Randeria / Randeri", originNote: "From the historic port of Rander (Surat)" },
      { name: "Tankaria / Tankariwala", originNote: "From Tankaria (Bharuch district)" },
      { name: "Palejwala", originNote: "From Palej (Bharuch district)" },
      { name: "Kholvadia", originNote: "From Kholvad (Surat district)" },
      { name: "Naroliwala", originNote: "From Nani Naroli (Surat district)" },
    ],
  },
  {
    category: "Civic, Agrarian & Mercantile Titles",
    description:
      "Titles historically granted for village headmanship, revenue stewardship, literacy, or trade leadership.",
    examples: [
      { name: "Patel", originNote: "Historic village headman / landholder title across Bharuch, Surat, and Charotar" },
      { name: "Desai", originNote: "District revenue steward / regional civic title in Gujarat" },
      { name: "Munshi", originNote: "Scribe, accountant, or Persian/Gujarati secretary" },
      { name: "Master", originNote: "Educator, schoolmaster, or guild master" },
      { name: "Vohra / Bohra", originNote: "Direct occupational surname meaning merchant/trader" },
    ],
  },
  {
    category: "Lineage & Clan Surnames",
    description:
      "Distinctive family names carried across South Africa, Burma, Réunion, the UK, and Gujarat.",
    examples: [
      { name: "Dadoo", originNote: "Prominent Kholvad/Surti lineage in South Africa and Gujarat" },
      { name: "Bhayat", originNote: "Historic Surti/Bharuchi merchant family name" },
      { name: "Nana", originNote: "Well-known Surti diaspora lineage (South Africa & Gujarat)" },
      { name: "Chohan / Chauhan", originNote: "Historic Rajput-origin mercantile clan name in Gujarat" },
      { name: "Motala", originNote: "Prominent Nani Naroli / Surti scholarly and merchant lineage" },
      { name: "Cachalia", originNote: "Historic Surti family lineage prominent in South African civic history" },
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "jamaat",
    term: "Jamaat",
    gujaratiScript: "જમાત",
    category: "Kinship & Community",
    pronunciation: "ja-maat",
    meaning: "Community council or village-based fraternal association",
    etymologyOrigin: "Arabic (Jamā'ah) via Urdu & Gujarati",
    usageNote:
      "Sunni Bohra jamaats are typically organized by ancestral village (e.g., Tankaria Jamaat, Kholvad Jamaat) and coordinate charity, funerals, and communal gatherings.",
  },
  {
    id: "akni",
    term: "Akni",
    gujaratiScript: "અખની",
    category: "Culinary Heritage",
    pronunciation: "akh-nee",
    meaning: "Fragrant, spiced one-pot meat and rice pilaf simmered in spiced broth",
    etymologyOrigin: "Persian (Yakhni) adapted in Surti & Bharuchi kitchens",
    usageNote:
      "A beloved Sunday and festive staple across Surat, Bharuch, South Africa, and Blackburn—distinct from layered biryani for its deeply infused stock.",
  },
  {
    id: "khichda",
    term: "Khichda",
    gujaratiScript: "ખીચડો",
    category: "Culinary Heritage",
    pronunciation: "khich-daa",
    meaning: "Slow-cooked savory stew of cracked wheat, lentils, spices, and tender meat",
    etymologyOrigin: "Gujarati / Indo-Persian culinary fusion",
    usageNote:
      "Prepared in large copper cauldrons (degs) for Muharram, family gatherings, and communal charity distributions, garnished with fried onions (birista) and lime.",
  },
  {
    id: "doodh-pak",
    term: "Doodh Pak",
    gujaratiScript: "દૂધપાક",
    category: "Culinary Heritage",
    pronunciation: "doodh-paak",
    meaning: "Saffron, cardamom, and nut-infused slow-reduced milk pudding with basmati rice",
    etymologyOrigin: "Gujarati (Doodh = milk, Pak = cooked reduction)",
    usageNote:
      "Served chilled alongside warm puris or sev at weddings and Eid celebrations across Gujarat and the diaspora.",
  },
  {
    id: "ghari",
    term: "Surti Ghari",
    gujaratiScript: "સુરતી ઘારી",
    category: "Culinary Heritage",
    pronunciation: "ghaa-ree",
    meaning: "Rich Surti sweet pastry filled with mawa, pistachio, cardamom, and coated in clarified ghee",
    etymologyOrigin: "Surat regional confectionery tradition",
    usageNote:
      "An iconic delicacy of Surat cherished by Surti Sunni Bohras worldwide as a gift carried back from visits to Gujarat.",
  },
  {
    id: "chopda",
    term: "Chopda / Vahi",
    gujaratiScript: "ચોપડો / વહી",
    category: "Daily & Mercantile",
    pronunciation: "chop-daa",
    meaning: "Traditional red-cloth bound merchant account ledger",
    etymologyOrigin: "Gujarati mercantile tradition",
    usageNote:
      "Used by Bohra traders from Bharuch to Rangoon and Durban to track credit, seasonal harvests, and charitable zakat accounts.",
  },
  {
    id: "haveli-pol",
    term: "Pol & Haveli",
    gujaratiScript: "પોળ અને હવેલી",
    category: "Daily & Mercantile",
    pronunciation: "pohl · ha-veh-lee",
    meaning: "Gated historic neighborhood cluster (pol) and carved wooden courtyard townhouse (haveli)",
    etymologyOrigin: "Gujarati / Persian (Haweli)",
    usageNote:
      "Defines traditional urban Sunni Bohra residential life in Ahmedabad, Surat, Bharuch, and Patan.",
  },
  {
    id: "bapa-mai",
    term: "Bapa / Dada & Mai / Dadi",
    gujaratiScript: "બાપા / માઈ",
    category: "Kinship & Community",
    pronunciation: "baa-paa · maa-ee",
    meaning: "Affectionate Gujarati kinship terms for father/grandfather and mother/grandmother",
    etymologyOrigin: "Traditional Gujarati household lexicon",
    usageNote:
      "Widely preserved even among English-, Afrikaans-, or French-speaking fourth-generation diaspora youth.",
  },
  {
    id: "nikahnama",
    term: "Nikahnama",
    gujaratiScript: "નિકાહનામું",
    category: "Faith & Ceremony",
    pronunciation: "ni-kaah-naa-maa",
    meaning: "Formal Islamic marriage contract documenting dowry (mahr), witnesses, and ancestral villages",
    etymologyOrigin: "Arabic (Nikāḥ) + Persian (Nāma)",
    usageNote:
      "Historic Sunni Bohra nikahnamas are prized genealogical records, often bilingual in Gujarati and Urdu.",
  },
  {
    id: "sev-samosa",
    term: "Patti Samosa & Sweet Sev",
    gujaratiScript: "પટ્ટી સમોસા અને સેવ",
    category: "Culinary Heritage",
    pronunciation: "pat-tee sa-mo-saa · sev",
    meaning: "Crisp paper-thin triangular minced-meat samosas and roasted vermicelli with cardamom",
    etymologyOrigin: "Indo-Persian & Gujarati festive cuisine",
    usageNote:
      "Essential staples of Ramadan iftar tables and Eid mornings from Surat and Durban to Saint-Denis and Blackburn.",
  },
  {
    id: "vohorvu",
    term: "Vohorvu",
    gujaratiScript: "વોહરવું",
    category: "Daily & Mercantile",
    pronunciation: "vo-hor-voo",
    meaning: "To purchase provisions or engage in honest trade",
    etymologyOrigin: "Middle Gujarati (from Sanskrit Vyavahāra)",
    usageNote:
      "The linguistic root of the community name Vohra / Bohra, still heard in everyday Surti and Charotari speech.",
  },
  {
    id: "musafirkhana",
    term: "Musafirkhana",
    gujaratiScript: "મુસાફિરખાનું",
    category: "Faith & Ceremony",
    pronunciation: "mu-saa-fir-khaa-naa",
    meaning: "Charitable travelers' lodge attached to mosques or port cities",
    etymologyOrigin: "Arabic (Musāfir) + Persian (Khāna)",
    usageNote:
      "Sunni Bohra trusts built famous musafirkhanas in Surat, Bombay, Makkah, and Rangoon to shelter Hajj pilgrims and newly arrived merchants.",
  },
];
