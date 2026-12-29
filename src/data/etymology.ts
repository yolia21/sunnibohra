export interface EtymologyStage {
  stage: number;
  language: string;
  scriptWord: string;
  transliteration: string;
  meaning: string;
  note: string;
}

export interface SurnameEntry {
  name: string;
  lineage: string;
  originNote: string;
}

export interface SurnameGroup {
  category: "Occupational & Mercantile" | "Village-Based / Toponymic" | "Honorific & Agrarian Titles" | "Regional & Diaspora Lineages";
  description: string;
  examples: SurnameEntry[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  gujaratiScript?: string;
  category:
    | "Kinship & Community"
    | "Culinary Heritage"
    | "Daily & Mercantile"
    | "Faith & Ceremony";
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
    transliteration: "Vohra / Vahora / Bohra",
    meaning: "Merchant, trader, person of commerce",
    note: "In Gujarati pronunciation, initial 'v' (વ) and 'b' (બ) historically alternate across dialects—producing Vohra, Vahora, Vora, and Bohra.",
  },
];

export const REGIONAL_NAMING_NUANCES = [
  {
    form: "Vohra / Vahora / Vora (વોહરા)",
    whereUsed:
      "Charotar (Anand/Kheda), Bharuch, Kadi, Kathiawar, and Gujarati-language records",
    explanation:
      "Closest to the Gujarati verb vohorvu. Widely used as both a community descriptor ('Sunni Vohra' / 'Vahora Patel') and a family surname across Central, North, and Saurashtra Gujarat.",
  },
  {
    form: "Bohra (બોહરા / بوہرا)",
    whereUsed:
      "Surat, South Africa, Zimbabwe, Burma (Myanmar), Mauritius/Réunion, UK, and English/Urdu records",
    explanation:
      "Reflects the natural v→b phonetic shift in South Gujarati and Hindustani/Urdu rendering, popularized internationally through colonial port registries and census records.",
  },
  {
    form: "Ja'fari Bohra (جعفری بوہرا)",
    whereUsed:
      "16th–19th century Persian chronicles (Mirat-i-Ahmadi) and Patani historical records",
    explanation:
      "The classical historical designation for Sunni Bohras following the Gujarat Sultanate era, honoring Jafar Patani and Syed Ja'far Ahmad Shirazi (1538 CE).",
  },
];

export const SURNAME_GROUPS: SurnameGroup[] = [
  {
    category: "Occupational & Mercantile",
    description:
      "Surnames inherited from scholarship, judicial service, accounting, education, and maritime trade guilds.",
    examples: [
      {
        name: "Vohra / Vahora / Vora",
        lineage: "Charotar · Bharuchi · Patani · Kadiwal · Kathiawari",
        originNote: "Direct occupational surname meaning merchant/trader",
      },
      {
        name: "Merchant",
        lineage: "Surti · Bharuchi · Kathiawari",
        originNote: "Anglicized colonial-era port trade title in Bombay, Surat & Rangoon",
      },
      {
        name: "Munshi",
        lineage: "Surti · Bharuchi · Charotar",
        originNote: "Scribe, accountant, or Persian/Gujarati secretary",
      },
      {
        name: "Master",
        lineage: "Surti · Bharuchi · UK / SA",
        originNote: "Educator, schoolmaster, or guild master",
      },
      {
        name: "Kazi / Qazi",
        lineage: "Patani · Surti · Bharuchi",
        originNote: "Islamic jurist or magistrate (e.g., Mughal Chief Qazi Abdul Wahhab)",
      },
      {
        name: "Molvi / Maulvi",
        lineage: "Surti · Bharuchi · Patani",
        originNote: "Traditional Islamic scholar and teacher",
      },
      {
        name: "Khalifa",
        lineage: "Surti · Bharuchi · Kathiawari",
        originNote: "Master craftsman, civic leader, or guild deputy",
      },
      {
        name: "Shaikh",
        lineage: "All Regional Branches",
        originNote: "Respected elder or scholarly lineage title across Gujarat",
      },
    ],
  },
  {
    category: "Village-Based / Toponymic",
    description:
      "Derived from ancestral towns and villages in Surat, Bharuch, and Charotar—preserving geographic memory across generations.",
    examples: [
      {
        name: "Kathrada",
        lineage: "Surti (South Africa)",
        originNote: "From Kathor (Surat district) — e.g., Ahmed Kathrada",
      },
      {
        name: "Randeria / Randeri",
        lineage: "Surti (Burma · Karachi · Gujarat)",
        originNote: "From the historic port town of Rander on the Tapi River",
      },
      {
        name: "Tankaria / Tankariwala",
        lineage: "Bharuchi (UK · Gujarat)",
        originNote: "From Tankaria village in Bharuch district",
      },
      {
        name: "Palejwala",
        lineage: "Bharuchi",
        originNote: "From Palej in Bharuch district",
      },
      {
        name: "Kholvadia",
        lineage: "Surti (South Africa · Gujarat)",
        originNote: "From Kholvad village in Surat district",
      },
      {
        name: "Naroliwala",
        lineage: "Surti",
        originNote: "From Nani Naroli in Surat district",
      },
      {
        name: "Vastanvi",
        lineage: "Surti / Bharuchi",
        originNote: "From Vastan village in Surat district — e.g., Maulana Ghulam Mohammad Vastanvi",
      },
      {
        name: "Limbada",
        lineage: "Bharuchi / Surti (UK · SA)",
        originNote: "From ancestral village lineage in South Gujarat",
      },
      {
        name: "Piperdy",
        lineage: "Surti (South Africa · Mauritius)",
        originNote: "Historic Surti village-linked merchant surname",
      },
      {
        name: "Patel-Bharuchi",
        lineage: "Bharuchi (UK · North America)",
        originNote: "Compound identifier linking Bharuch village Patel roots",
      },
    ],
  },
  {
    category: "Honorific & Agrarian Titles",
    description:
      "Titles historically granted for village headmanship, revenue stewardship, and agrarian landholding in Gujarat.",
    examples: [
      {
        name: "Patel",
        lineage: "Bharuchi · Surti · Charotar",
        originNote: "Historic village headman and landholder title (e.g., Ahmad Patel, Hafiz Patel)",
      },
      {
        name: "Desai",
        lineage: "Surti · Bharuchi · Charotar",
        originNote: "District revenue steward and regional civic title",
      },
      {
        name: "Vali",
        lineage: "Bharuchi · Surti (UK · SA)",
        originNote: "Guardian or respected community steward title",
      },
      {
        name: "Chohan / Chauhan",
        lineage: "Kathiawari · Charotar · Bharuchi",
        originNote: "Historic Rajput-origin mercantile clan name in Gujarat",
      },
    ],
  },
  {
    category: "Regional & Diaspora Lineages",
    description:
      "Distinctive Sunni Bohra family surnames carried across South Africa, Zimbabwe, Mauritius, Réunion, Burma, the UK, and Gujarat.",
    examples: [
      {
        name: "Dadoo",
        lineage: "Surti (Kholvad · South Africa)",
        originNote: "Prominent Kholvad/Surti lineage — e.g., Dr. Yusuf Dadoo",
      },
      {
        name: "Cachalia",
        lineage: "Surti (South Africa)",
        originNote: "Historic Transvaal civic & anti-apartheid lineage — e.g., Amina Cachalia",
      },
      {
        name: "Bhayat",
        lineage: "Surti · Bharuchi (SA · UK)",
        originNote: "Well-known South Gujarat mercantile family name",
      },
      {
        name: "Nana",
        lineage: "Surti (South Africa · Gujarat)",
        originNote: "Historic Surti diaspora merchant family name",
      },
      {
        name: "Olia",
        lineage: "Surti (Gujarat · SA · UK · US)",
        originNote: "Distinguished Surti Sunni Bohra family surname",
      },
      {
        name: "Timol",
        lineage: "Surti (South Africa)",
        originNote: "Prominent Transvaal Surti lineage — e.g., Ahmed Timol",
      },
      {
        name: "Motala",
        lineage: "Surti (Nani Naroli · UK · SA)",
        originNote: "Scholarly and merchant lineage — e.g., Moulana Yusuf Motala",
      },
      {
        name: "Issa",
        lineage: "Bharuchi / Surti (Blackburn, UK)",
        originNote: "Prominent Lancashire Gujarati Sunni family — e.g., Mohsin & Zuber Issa",
      },
      {
        name: "Zumla",
        lineage: "Surti / Bharuchi (Zambia · UK)",
        originNote: "Southern African & British academic lineage — e.g., Prof. Sir Alimuddin Zumla",
      },
      {
        name: "Deedat",
        lineage: "Surti (Tadkeshwar · South Africa)",
        originNote: "Tadkeshwar Surti family — e.g., Ahmed Deedat",
      },
      {
        name: "Menk",
        lineage: "Bharuchi / Surti (Zimbabwe)",
        originNote: "Southern African scholarly lineage — e.g., Mufti Ismail ibn Musa Menk",
      },
      {
        name: "Atchia",
        lineage: "Surti (Mauritius)",
        originNote: "Historic Port Louis civic & philanthropic lineage — e.g., Major Ibrahim Atchia",
      },
      {
        name: "Asvat",
        lineage: "Surti (South Africa)",
        originNote: "Historic Transvaal family — e.g., Zainab Asvat & Dr. Abu Baker Asvat",
      },
      {
        name: "Hossen",
        lineage: "Surti (Mauritius & Réunion)",
        originNote: "Historic Mascarene merchant lineage — e.g., Ajum Goolam Hossen",
      },
      {
        name: "Amla",
        lineage: "Surti (South Africa)",
        originNote: "Durban Surti family lineage — e.g., Hashim Amla",
      },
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
      "Defines traditional urban Sunni Bohra residential life in Ahmedabad, Kadi, Surat, Bharuch, and Patan.",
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
