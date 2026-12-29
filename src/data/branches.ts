export interface SunniBohraBranch {
  id: string;
  name: string;
  alternateNames: string[];
  regionTag:
    | "South Gujarat"
    | "Central Gujarat"
    | "North Gujarat"
    | "Saurashtra & Kathiawar";
  heartlandDistricts: string[];
  keyVillagesAndTowns: string[];
  historicalRole: string;
  summary: string;
  culturalNotes: string[];
  diasporaHubs: string[];
  dialectNote: string;
  accentColor: string;
  citationNums: number[];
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
      "Navsari",
      "Valsad",
      "Bardoli",
    ],
    historicalRole: "Maritime Merchants, Shipowners & Indian Ocean Pioneers",
    summary:
      "Rooted in the historic port of Surat—celebrated in the Mughal era as Bab-ul-Makkah (the Gateway to Makkah) and home to legendary shipowner Mulla Abdul Ghafur—and its surrounding villages along the Tapi River. Surti Sunni Bohras spearheaded 19th-century Indian Ocean commerce, building enduring merchant quarters, mosques, and schools across Southern Africa, Mauritius, Réunion, Burma, Southeast Asia, and Northern England.",
    culturalNotes: [
      "Renowned for village-based jamaats (such as Kholvad, Kathor, Tadkeshwar, Rander, and Nani Naroli) coordinating philanthropy, marriage networks, and educational trusts.",
      "Deep literary and culinary heritage shaped by centuries of maritime exchange with Arabia, Persia, East Africa, and Southeast Asia.",
      "Instrumental in founding landmark mosques including Surti Sunni Jamiah Mosque (Yangon, 1859), Masjid Noor-e-Islam (Réunion, 1905), and Juma Masjid precincts in Durban.",
    ],
    diasporaHubs: [
      "South Africa & Zimbabwe (Johannesburg, Durban, Cape Town, Harare)",
      "United Kingdom (Blackburn, Preston, Batley, Dewsbury, Leicester)",
      "Réunion & Mauritius (Saint-Denis, Port Louis)",
      "Myanmar (Yangon, Mandalay)",
      "Pakistan (Karachi) & The Gulf",
    ],
    dialectNote:
      "Surti Gujarati—characterized by rhythmic intonation, Urdu/Arabic/Persian mercantile vocabulary, and expressive household idioms.",
    accentColor: "#1B2A4A",
    citationNums: [2, 4, 7],
  },
  {
    id: "bharuchi",
    name: "Bharuchi Sunni Bohras / Bharuchi Vahora Patels",
    alternateNames: ["Bharuchi Vohras", "Vahora Patels", "Broach Sunni Bohras"],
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
    historicalRole:
      "Agrarian Landholders (Patels), Cotton Traders & Village Jamaat Builders",
    summary:
      "Anchored along the fertile Narmada River delta and the ancient port of Bharuch (known to Greco-Roman mariners as Barygaza). Widely known as Bharuchi Vahora Patels, they combined prosperous cotton and grain agriculture with regional and overseas trade, building some of the most tightly knit village-centered diaspora associations in the world.",
    culturalNotes: [
      "Strong ancestral village identity—communities from Tankaria, Ikhar, Dayadra, Nabipur, Amod, and Palej fund hospitals, waterworks, and schools across Bharuch district.",
      "Historically bridged rural Gujarati agrarian stewardship with international mercantile and industrial ventures in East Africa, Southern Africa, the United Kingdom, and North America.",
      "Preserved classic Narmada-valley architectural aesthetics in ancestral village havelis and community masjids.",
    ],
    diasporaHubs: [
      "United Kingdom (Blackburn, Bolton, Dewsbury, Batley, Leicester, London)",
      "United States & Canada (Chicago, New Jersey, Toronto)",
      "South Africa & Zambia",
      "East Africa (Kenya, Tanzania, Uganda)",
    ],
    dialectNote:
      "Bharuchi Gujarati—closely aligned with South-Central Gujarati with rich agricultural and village-specific proverbs.",
    accentColor: "#9E4733",
    citationNums: [2, 3, 5],
  },
  {
    id: "charotar",
    name: "Charotar Sunni Vohras",
    alternateNames: ["Charotari Vohras", "Kheda–Anand Sunni Vohras"],
    regionTag: "Central Gujarat",
    heartlandDistricts: ["Anand", "Kheda"],
    keyVillagesAndTowns: [
      "Anand",
      "Nadiad",
      "Petlad",
      "Borsad",
      "Umreth",
      "Kapadvanj",
      "Sojitra",
      "Khambhat (Cambay)",
      "Mahemdavad",
    ],
    historicalRole:
      "Landowners, Regional Merchants & Civic Institution Builders",
    summary:
      "Inhabiting the exceptionally fertile Charotar plain between the Mahi and Sabarmati rivers, Charotar Sunni Vohras represent a distinct historical lineage of agrarian proprietors, grain and tobacco merchants, and educators. Widely known by the Gujarati form 'Vohra', they built strong communal trusts in Gujarat and established Karachi's prominent Charotar Muslim Anjuman after 1947.",
    culturalNotes: [
      "Historically intertwined with medieval inland trade routes connecting the port of Khambhat (Cambay) to Central Gujarat.",
      "Celebrated for educational trusts, cooperative societies, and Karachi's historic Charotar Muslim Anjuman supporting healthcare and scholarships.",
      "Distinctive culinary traditions blending Central Gujarati spice profiles with classic Sunni Vohra festive dishes.",
    ],
    diasporaHubs: [
      "Pakistan (Karachi — Charotar Muslim Anjuman)",
      "United Kingdom (London, Leicester, Birmingham)",
      "North America (New Jersey, Chicago, Toronto)",
      "East Africa & The Gulf (UAE, Oman)",
    ],
    dialectNote:
      "Charotari Gujarati—recognizable by its distinctive cadence, crisp vowel shifts, and rich rural-mercantile lexicon.",
    accentColor: "#B8860B",
    citationNums: [2, 3],
  },
  {
    id: "patani",
    name: "Patani Sunni Bohras (Ja'fari Bohras)",
    alternateNames: ["Ja'fari Bohras", "Patanwada Bohras", "North Gujarat Sunni Vohras"],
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
    historicalRole:
      "Sultanate-Era Pioneers, Islamic Jurists & Inland Caravan Merchants",
    summary:
      "Closely tied to Anhilwad Patan—the medieval capital of Gujarat—Patani Sunni Bohras stand at the historical epicenter of the 15th–16th century consolidation of Sunni Hanafi Islam among Gujarati Bohras. Guided by figures such as Jafar Patani and the celebrated scholar Syed Ja'far Ahmad Shirazi in 1538 CE, they acquired the classical designation 'Ja'fari Bohras' and produced eminent jurists including Mughal Chief Qazi Abdul Wahhab.",
    culturalNotes: [
      "Direct historical heirs to the 15th–16th century Sultanate transition chronicled in Mirat-i-Ahmadi and Satish C. Misra's scholarship.",
      "Historically engaged in textiles, spices, and northern caravan trade linking Gujarat with Rajasthan, Sindh, and Delhi.",
      "Produced renowned Hanafi jurists and scholars serving the Gujarat Sultanate and Mughal imperial judiciary.",
    ],
    diasporaHubs: [
      "Ahmedabad & Mumbai",
      "Pakistan (Karachi, Hyderabad)",
      "United Kingdom & North America",
      "The Gulf States",
    ],
    dialectNote:
      "Pattani / North Gujarati—marked by historical links to Old Gujarati literary forms and Rajasthani-border vocabulary.",
    accentColor: "#2B416E",
    citationNums: [1, 2, 3],
  },
  {
    id: "kadiwal",
    name: "Kadiwal Sunni Vohras",
    alternateNames: ["Kadiwal Bohras", "Ahmedabadi–Kadi Sunni Vohras"],
    regionTag: "North Gujarat",
    heartlandDistricts: ["Mehsana (Kadi)", "Ahmedabad", "Gandhinagar"],
    keyVillagesAndTowns: [
      "Kadi",
      "Ahmedabad (Walled City Pols)",
      "Kalol",
      "Dholka",
      "Viramgam",
    ],
    historicalRole:
      "Walled-City Artisans, Spiritual Custodians & Urban Merchants",
    summary:
      "Centered in the historic town of Kadi and the walled-city pols of Ahmedabad, Kadiwal Sunni Vohras hold a deeply cherished spiritual and institutional association with the 18th-century scholar-saint Pir Muhammad Shah and his historic shrine, library, and educational complex in Ahmedabad.",
    culturalNotes: [
      "Historically linked to the Pir Muhammad Shah Dargah & Library in Ahmedabad—one of Gujarat's finest repositories of Persian, Arabic, and Urdu manuscripts.",
      "Helped shape Ahmedabad's UNESCO-recognized walled-city pol culture, carved wooden havelis, and artisan textile guilds.",
      "Maintained enduring scholarly and charitable networks linking Kadi, Ahmedabad, Mumbai, and Karachi.",
    ],
    diasporaHubs: [
      "Ahmedabad & Mumbai",
      "Pakistan (Karachi)",
      "United Kingdom & North America",
      "The Gulf (UAE)",
    ],
    dialectNote:
      "Amdavadi and Kadi Gujarati—blending urban mercantile idioms with classical North-Central Gujarati.",
    accentColor: "#6B4E3D",
    citationNums: [1, 2, 3],
  },
  {
    id: "kathiawari",
    name: "Kathiawari / Saurashtra Sunni Vohras",
    alternateNames: ["Saurashtra Sunni Vohras", "Sorathi Vohras"],
    regionTag: "Saurashtra & Kathiawar",
    heartlandDistricts: ["Gir Somnath", "Junagadh", "Porbandar", "Rajkot", "Diu"],
    keyVillagesAndTowns: [
      "Una",
      "Diu",
      "Delwada",
      "Junagadh",
      "Veraval",
      "Mangrol",
      "Porbandar",
      "Jetpur",
    ],
    historicalRole:
      "Coastal Saurashtra Traders, Shipwrights & Karachi Diaspora Builders",
    summary:
      "Rooted along the historic Saurashtra (Kathiawar) peninsula—from the coastal ports of Una, Diu, Delwada, Veraval, Mangrol, and Porbandar to inland hubs like Junagadh and Jetpur. Kathiawari Sunni Vohras maintained centuries-old Arabian Sea trade links and built a thriving post-1947 diaspora community in Karachi alongside enduring towns across Saurashtra.",
    culturalNotes: [
      "Deep maritime heritage along the Veraval–Mangrol–Diu coast connecting Saurashtra with Muscat, East Africa, and Sindh.",
      "Formed vibrant Kathiawari Sunni Vohra jamaats and welfare trusts in Karachi after 1947 while preserving Sorathi Gujarati cuisine and idioms.",
      "Known for close communal ties across coastal towns and strong engagement in textiles, hardware, and civic charity.",
    ],
    diasporaHubs: [
      "Pakistan (Karachi & Hyderabad)",
      "Mumbai & Gujarat Coastal Towns",
      "The Gulf (UAE & Oman)",
      "East Africa & United Kingdom",
    ],
    dialectNote:
      "Kathiawari / Sorathi Gujarati—warm, expressive Saurashtrian cadence with coastal maritime vocabulary.",
    accentColor: "#7E3F31",
    citationNums: [2, 3],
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
      "Emerged from Gujarati mercantile and agrarian Bohra communities; consolidated as a distinct Sunni Hanafi community during the 15th–16th century Gujarat Sultanate (including the 1538 CE mission of Syed Ja'far Ahmad Shirazi).",
    languageAndRegion:
      "Gujarati (Surti, Bharuchi, Charotari, Patani, Kadiwal, Kathiawari dialects); rooted across Gujarat with major global diaspora.",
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
    tradition:
      "Predominantly Shia (Nizari Ismaili & Twelver Ithna'ashari), with a smaller Sunni Khoja branch",
    historicalRoots:
      "Descended largely from Lohana trading communities of Sindh, Kutch, and Kathiawar guided by Pir Sadruddin in the 14th–15th centuries.",
    languageAndRegion:
      "Kutchi, Gujarati, Sindhi; Kutch, Kathiawar, East Africa, South Asia, Europe, North America.",
    distinguishingNotes:
      "Share Indian Ocean mercantile routes with Bohras and Memons, particularly in East Africa, while retaining distinct communal lineages.",
  },
];
