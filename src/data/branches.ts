export interface SunniBohraBranch {
  id: string;
  name: string;
  alternateNames: string[];
  regionTag: "South Gujarat" | "Central Gujarat" | "North Gujarat" | "Saurashtra & Urban";
  heartlandDistricts: string[];
  keyVillagesAndTowns: string[];
  historicalRole: string;
  summary: string;
  culturalNotes: string[];
  diasporaHubs: string[];
  dialectNote: string;
  accentColor: string;
}

export const SUNNI_BOHRA_BRANCHES: SunniBohraBranch[] = [
  {
    id: "surti",
    name: "Surti Sunni Bohras",
    alternateNames: ["Surti Vohras", "Surti Sunni Muslims"],
    regionTag: "South Gujarat",
    heartlandDistricts: ["Surat", "Navsari", "Valsad", "Tapi"],
    keyVillagesAndTowns: [
      "Surat",
      "Rander",
      "Kholvad",
      "Kathor",
      "Tadkeshwar",
      "Kosamba",
      "Nani Naroli",
      "Mangrol",
      "Bardoli",
      "Navsari",
    ],
    historicalRole: "Maritime Merchants, Shipbuilders & Indian Ocean Traders",
    summary:
      "Rooted in the historic port of Surat (renowned in the Mughal era as Bab-ul-Makkah, the Gateway to Makkah) and its surrounding villages along the Tapti River. Surti Sunni Bohras pioneered 19th-century Indian Ocean commerce, establishing enduring merchant quarters, mosques, and schools across Southern Africa, the Mascarene Islands, Burma, Southeast Asia, and Northern England.",
    culturalNotes: [
      "Renowned for village-based jamaats (such as Kholvad, Kathor, Tadkeshwar, and Nani Naroli) that coordinate philanthropy, marriage networks, and educational trusts.",
      "Deep literary and culinary heritage shaped by centuries of maritime exchange with Arabia, Persia, and Southeast Asia.",
      "Instrumental in founding early Sunni masjids and madrasas in South Africa, Mauritius, Réunion, Yangon, and Lancashire/Yorkshire.",
    ],
    diasporaHubs: [
      "South Africa (Johannesburg, Durban, Cape Town)",
      "United Kingdom (Blackburn, Preston, Batley, Dewsbury, Leicester)",
      "Réunion & Mauritius",
      "Myanmar (Yangon, Mandalay)",
      "Pakistan (Karachi)",
    ],
    dialectNote:
      "Surti Gujarati—characterized by rhythmic intonation, Urdu/Arabic/Persian mercantile vocabulary, and distinctive household idioms.",
    accentColor: "#1B2A4A",
  },
  {
    id: "bharuchi",
    name: "Bharuchi Sunni Bohras",
    alternateNames: ["Bharuchi Vohras", "Broach Sunni Bohras"],
    regionTag: "South Gujarat",
    heartlandDistricts: ["Bharuch", "Narmada"],
    keyVillagesAndTowns: [
      "Bharuch",
      "Tankaria",
      "Palej",
      "Amod",
      "Jambusar",
      "Hansot",
      "Dayadra",
      "Nabipur",
      "Ikhar",
      "Vagra",
      "Karmad",
      "Sitpon",
    ],
    historicalRole: "Agrarian Landholders, Cotton Traders & Village Jamaat Builders",
    summary:
      "Anchored along the fertile Narmada River delta and the ancient port of Bharuch (known to Greco-Roman mariners as Barygaza). Bharuchi Sunni Bohras combined prosperous cotton and grain agriculture with regional and overseas trade, building some of the most tightly knit village-centered diaspora associations in the world.",
    culturalNotes: [
      "Strong village identity—communities from Tankaria, Ikhar, Dayadra, Nabipur, and Palej maintain active heritage associations and charitable hospitals in Gujarat.",
      "Historically bridged rural Gujarati agrarian life with international mercantile ventures in East Africa, Southern Africa, and the United Kingdom.",
      "Preserved classic Narmada-valley architectural aesthetics in ancestral village havelis and community masjids.",
    ],
    diasporaHubs: [
      "United Kingdom (Blackburn, Bolton, Dewsbury, Batley, Leicester, London)",
      "South Africa & Zambia",
      "United States & Canada (Chicago, New Jersey, Toronto)",
      "East Africa (Kenya, Tanzania, Uganda)",
    ],
    dialectNote:
      "Bharuchi Gujarati—closely aligned with South-Central Gujarati with rich agricultural and village-specific proverbs.",
    accentColor: "#9E4733",
  },
  {
    id: "charotar",
    name: "Charotar Sunni Vohras",
    alternateNames: ["Charotari Vohras", "Kheda-Anand Sunni Vohras"],
    regionTag: "Central Gujarat",
    heartlandDistricts: ["Anand", "Kheda"],
    keyVillagesAndTowns: [
      "Petlad",
      "Borsad",
      "Nadiad",
      "Umreth",
      "Kapadvanj",
      "Sojitra",
      "Anand",
      "Khambhat (Cambay)",
      "Mahemdavad",
    ],
    historicalRole: "Landowners, Regional Merchants & Civic Institution Builders",
    summary:
      "Inhabiting the exceptionally fertile Charotar plain between the Mahi and Sabarmati rivers, Charotar Sunni Vohras represent a distinct historical lineage of agrarian proprietors, grain and tobacco merchants, and civic leaders. They are widely known by the Gujarati form 'Vohra' and maintain deeply rooted educational and welfare institutions across Central Gujarat.",
    culturalNotes: [
      "Historically intertwined with the medieval trade routes linking Khambhat (Cambay) to inland Gujarat.",
      "Celebrated for educational trusts, cooperative societies, and strong communal cohesion across towns like Petlad, Nadiad, and Borsad.",
      "Distinctive culinary traditions blending Central Gujarati spice profiles with classic Sunni Bohra festive dishes.",
    ],
    diasporaHubs: [
      "United Kingdom (London, Leicester, Birmingham)",
      "United States & Canada",
      "East Africa",
      "Gulf Cooperation Council (UAE, Oman)",
    ],
    dialectNote:
      "Charotari Gujarati—recognizable by its distinctive cadence, crisp vowel shifts, and rich rural-mercantile lexicon.",
    accentColor: "#B8860B",
  },
  {
    id: "patani",
    name: "Patani Sunni Bohras",
    alternateNames: ["Patanwada Bohras", "North Gujarat Sunni Vohras"],
    regionTag: "North Gujarat",
    heartlandDistricts: ["Patan", "Mehsana", "Banaskantha", "Sabarkantha"],
    keyVillagesAndTowns: [
      "Patan (Anhilwad Patan)",
      "Sidhpur",
      "Unjha",
      "Visnagar",
      "Palanpur",
      "Radhanpur",
    ],
    historicalRole: "Medieval Urban Traders, Scholars & Sultanate-Era Pioneers",
    summary:
      "Closely tied to Anhilwad Patan—the medieval capital of Gujarat—Patani Sunni Bohras stand at the historical epicenter of the 14th–15th century transition to Sunni Hanafi Islam during the Gujarat Sultanate. Their heritage reflects centuries of inland caravan trade linking Gujarat with Rajasthan, Sindh, and the Mughal north.",
    culturalNotes: [
      "Direct historical witness to the era of Sultan Muzaffar Shah I and the scholarship of Syed Ja'far, which gave rise to the historic 'Ja'fari' Sunni Bohra designation.",
      "Historically engaged in textiles, patola-adjacent commerce, spices, and regional wholesale trade.",
      "Maintained longstanding intellectual and scholarly ties with historic madrasas in Patan and Ahmedabad.",
    ],
    diasporaHubs: [
      "Ahmedabad & Mumbai",
      "Pakistan (Karachi, Hyderabad)",
      "United Kingdom & North America",
      "Gulf States",
    ],
    dialectNote:
      "Pattani / North Gujarati—marked by historical links to Old Gujarati literary forms and Rajasthani-border vocabulary.",
    accentColor: "#2B416E",
  },
  {
    id: "kathiawari-central",
    name: "Kathiawari & Central Gujarat Sunni Bohras",
    alternateNames: ["Ahmedabadi Sunni Bohras", "Kadiwal Vohras", "Saurashtra Sunni Bohras"],
    regionTag: "Saurashtra & Urban",
    heartlandDistricts: ["Ahmedabad", "Vadodara", "Gandhinagar", "Saurashtra / Kathiawar"],
    keyVillagesAndTowns: [
      "Ahmedabad (Walled City)",
      "Vadodara (Baroda)",
      "Kadi",
      "Dholka",
      "Bhavnagar",
      "Rajkot",
      "Junagadh",
      "Jamnagar",
    ],
    historicalRole: "Walled-City Artisans, Urban Merchants & Religious Scholars",
    summary:
      "Centered in Gujarat's historic walled cities—especially Ahmedabad, Vadodara, and Kadi—as well as commercial towns across Saurashtra (Kathiawar). These Sunni Bohras helped shape Gujarat's intricate urban pol (gated neighborhood) architecture, artisan guilds, textile trade, and religious scholarship from the Sultanate period onward.",
    culturalNotes: [
      "Deeply woven into the heritage of Ahmedabad's UNESCO-recognized walled city, including historic pols, carved wooden havelis, and neighborhood masjids.",
      "Kadiwal and Baroda communities fostered strong commercial networks across Western India and post-1947 urban centers.",
      "Active patrons of Indo-Islamic architecture, calligraphy, and community healthcare charities.",
    ],
    diasporaHubs: [
      "Mumbai & Pune",
      "Pakistan (Karachi)",
      "United Kingdom & North America",
      "East Africa & Gulf States",
    ],
    dialectNote:
      "Amdavadi and Kathiawari Gujarati—blending urban mercantile idioms with warm, expressive Saurashtrian phrasing.",
    accentColor: "#6B4E3D",
  },
];

export interface UmbrellaComparisonItem {
  community: string;
  tradition: string;
  historicalRoots: string;
  languageAndRegion: string;
  distinguishingNotes: string;
}

export const BOHRA_UMBRELLA_COMPARISON: UmbrellaComparisonItem[] = [
  {
    community: "Sunni Bohras (Sunni Vohras / Ja'fari Bohras)",
    tradition: "Sunni Islam (predominantly Hanafi jurisprudence)",
    historicalRoots:
      "Emerged from Gujarati mercantile and agrarian Bohra communities; crystallized as a distinct Sunni Hanafi community during the 14th–15th century Gujarat Sultanate (historically linked to Syed Ja'far).",
    languageAndRegion:
      "Gujarati (Surti, Bharuchi, Charotari, Patani, Kathiawari dialects); rooted across Gujarat with major global diaspora.",
    distinguishingNotes:
      "Organized around independent local village/town jamaats rather than a centralized clerical hierarchy.",
  },
  {
    community: "Shia Ismaili Bohras (Dawoodi, Sulaymani, Alavi)",
    tradition: "Shia Islam (Musta'li / Tayyibi Ismaili)",
    historicalRoots:
      "Share ancient Gujarati mercantile roots and the 'Bohra' etymology (from vyavahāra / vohorvu); remained aligned with the Fatimid/Tayyibi Da'wat lineage.",
    languageAndRegion:
      "Lisan al-Dawat (Gujarati written in Perso-Arabic script with Arabic/Urdu lexicon); Gujarat, Mumbai, Yemen, East Africa, global.",
    distinguishingNotes:
      "Led spiritually by a Da'i al-Mutlaq; distinct liturgy, attire, and institutional structure from Sunni Bohras.",
  },
  {
    community: "Memons (Kutchi, Halai, Okhai, Sindhi)",
    tradition: "Sunni Islam (Hanafi)",
    historicalRoots:
      "Historically originated in Thatta (Sindh) in the 15th century before migrating into Kutch, Kathiawar, and Bombay.",
    languageAndRegion:
      "Memoni (a Sindhi-Kutchi-Gujarati spoken language); Kutch, Saurashtra, Karachi, Mumbai, South Africa, UK.",
    distinguishingNotes:
      "Distinct ethnic, linguistic, and historical origin from Bohras, though both are prominent Sunni mercantile communities who often collaborate in civic and charitable work.",
  },
  {
    community: "Khojas (Nizari Ismaili, Ithna'ashari, Sunni Khojas)",
    tradition: "Predominantly Shia (Nizari Ismaili & Twelver Ithna'ashari), with a smaller Sunni Khoja branch",
    historicalRoots:
      "Descended largely from Lohana trading communities of Sindh, Kutch, and Kathiawar guided by Pir Sadruddin in the 14th–15th centuries.",
    languageAndRegion:
      "Kutchi, Gujarati, Sindhi; Kutch, Kathiawar, East Africa, South Asia, Europe, North America.",
    distinguishingNotes:
      "Share Indian Ocean mercantile routes with Bohras and Memons, particularly in East Africa, while retaining distinct communal lineages.",
  },
];
