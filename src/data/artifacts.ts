export type ArtifactCategory =
  | "Historic Photographs"
  | "Documents & Nikahnamas"
  | "Architecture & Masjids"
  | "Trade Ledgers (Chopdas)"
  | "Textiles & Attire"
  | "Oral Histories";

export interface HeritageArtifact {
  id: string;
  accessionNumber: string;
  title: string;
  category: ArtifactCategory;
  dateDisplay: string;
  yearSort: number;
  provenanceVillage: string;
  currentRegion: string;
  branch: string;
  material: string;
  dimensionsOrFormat: string;
  shortDescription: string;
  historicalContext: string;
  relatedTimelineEraId: string;
  plateMotif: "arch" | "ledger" | "ship" | "calligraphy" | "textile" | "portrait" | "audio";
  plateAccent: string;
  communitySubmitted?: boolean;
  submittedBy?: string;
  imageDataUrl?: string;
}

export const ARTIFACT_CATEGORIES: ArtifactCategory[] = [
  "Historic Photographs",
  "Documents & Nikahnamas",
  "Architecture & Masjids",
  "Trade Ledgers (Chopdas)",
  "Textiles & Attire",
  "Oral Histories",
];

export const SEED_ARTIFACTS: HeritageArtifact[] = [
  {
    id: "art-001",
    accessionNumber: "SBH-1894-001",
    title: "Surti Sunni Jamiah Mosque Facade & Courtyard, Rangoon",
    category: "Architecture & Masjids",
    dateDisplay: "c. 1894 (Est. 1859)",
    yearSort: 1894,
    provenanceVillage: "Surat & Rander (Built in Yangon)",
    currentRegion: "Myanmar (Burma)",
    branch: "Surti Sunni Bohras",
    material: "Albumin Silver Print on Archival Board",
    dimensionsOrFormat: "21 × 16 cm · Glass Plate Negative",
    shortDescription:
      "Late-19th century archival view of the twin-minaret Surti Sunni Jamiah Mosque on Shwebontha (Mogul) Street in central Rangoon.",
    historicalContext:
      "Constructed by pioneering Surti Sunni Bohra merchants in 1859 and expanded in the 1890s, this mosque served for over a century as the spiritual, charitable, and commercial heart of the Burmese Sunni Bohra community, housing a library, musafirkhana, and trust office.",
    relatedTimelineEraId: "colonial-expansion",
    plateMotif: "arch",
    plateAccent: "#1B2A4A",
  },
  {
    id: "art-002",
    accessionNumber: "SBH-1908-014",
    title: "Red-Cloth Bound Trade Ledger (Vahi / Chopda) of a Bharuch Cotton House",
    category: "Trade Ledgers (Chopdas)",
    dateDisplay: "1908 – 1914 (Samvat 1964–1970)",
    yearSort: 1908,
    provenanceVillage: "Tankaria & Bharuch",
    currentRegion: "Gujarat, India",
    branch: "Bharuchi Sunni Bohras",
    material: "Hand-stitched cotton cloth cover, rag paper, iron-gall ink",
    dimensionsOrFormat: "34 × 15 cm · 180 folios",
    shortDescription:
      "Traditional Gujarati commercial account book recording seasonal cotton bales, hundi credit transfers to Bombay, and village zakat disbursements.",
    historicalContext:
      "Written in crisp Gujarati commercial script (Deshi Nama), these chopdas illustrate how Bharuchi Sunni Bohra families combined rigorous double-entry mercantile bookkeeping with charitable obligations to local wells, schools, and masjids.",
    relatedTimelineEraId: "colonial-expansion",
    plateMotif: "ledger",
    plateAccent: "#9E4733",
  },
  {
    id: "art-003",
    accessionNumber: "SBH-1912-022",
    title: "Bilingual Gujarati–Urdu Nikahnama (Marriage Contract) from Kholvad",
    category: "Documents & Nikahnamas",
    dateDisplay: "1912 CE (1330 AH)",
    yearSort: 1912,
    provenanceVillage: "Kholvad, Surat District",
    currentRegion: "South Africa (Family Archive, Johannesburg)",
    branch: "Surti Sunni Bohras",
    material: "Lithographed parchment paper with hand-inscribed calligraphy",
    dimensionsOrFormat: "29 × 22 cm · Floral border lithograph",
    shortDescription:
      "Ornate marriage contract witnessing the union of a Kholvad bride and a Transvaal-based Surti merchant, signed by village elders and Qazi.",
    historicalContext:
      "Early 20th-century nikahnamas frequently spanned continents—documenting the transnational family networks linking Surti villages to Johannesburg, Durban, and Port Louis while preserving both Hijri and Gregorian dates.",
    relatedTimelineEraId: "colonial-expansion",
    plateMotif: "calligraphy",
    plateAccent: "#B8860B",
  },
  {
    id: "art-004",
    accessionNumber: "SBH-1905-009",
    title: "Masjid Noor-e-Islam Foundation Plate, Saint-Denis, Réunion",
    category: "Architecture & Masjids",
    dateDisplay: "1905 CE",
    yearSort: 1905,
    provenanceVillage: "Surat & Navsari (Built in Saint-Denis)",
    currentRegion: "Réunion Island (France)",
    branch: "Surti Sunni Bohras",
    material: "Architectural Ink Elevation & Limestone Plaque",
    dimensionsOrFormat: "Archival Plate · 32 m Minaret",
    shortDescription:
      "Architectural documentation of the oldest purpose-built mosque on French territory, financed by Surti Sunni Bohra ('Zarab') merchants.",
    historicalContext:
      "Inaugurated in November 1905 on Rue du Maréchal Leclerc, Masjid Noor-e-Islam stands as a monument to the Surti merchant families who brought Indian Ocean Islamic architecture to the Mascarene Islands.",
    relatedTimelineEraId: "colonial-expansion",
    plateMotif: "arch",
    plateAccent: "#2B416E",
  },
  {
    id: "art-005",
    accessionNumber: "SBH-1926-031",
    title: "Steamship Passenger Ticket & Baggage Tag: Bombay to Durban",
    category: "Documents & Nikahnamas",
    dateDisplay: "1926 CE",
    yearSort: 1926,
    provenanceVillage: "Kathor, Surat District",
    currentRegion: "Durban, South Africa",
    branch: "Surti Sunni Bohras",
    material: "Letterpress card stock with stamped customs endorsements",
    dimensionsOrFormat: "18 × 11 cm · British India Steam Navigation Co.",
    shortDescription:
      "Second-class passenger passage document carried by a 19-year-old merchant apprentice traveling from Surat via Bombay to Natal.",
    historicalContext:
      "Unlike indentured laborers, Sunni Bohra migrants to South Africa were largely 'passenger Indians' who paid their own fares and maintained continual voyages back to Gujarat for family visits and trade procurement.",
    relatedTimelineEraId: "colonial-expansion",
    plateMotif: "ship",
    plateAccent: "#1B2A4A",
  },
  {
    id: "art-006",
    accessionNumber: "SBH-1938-045",
    title: "Group Portrait of Charotar Sunni Vohra Education Trust Founders, Petlad",
    category: "Historic Photographs",
    dateDisplay: "1938 CE",
    yearSort: 1938,
    provenanceVillage: "Petlad & Borsad, Charotar",
    currentRegion: "Anand District, Gujarat",
    branch: "Charotar Sunni Vohras",
    material: "Sepia-toned Gelatin Silver Print",
    dimensionsOrFormat: "25 × 20 cm · Studio Mount",
    shortDescription:
      "Formal studio portrait of twelve elders in tailored achkans and embroidered caps gathered to establish a scholarship fund for Charotar students.",
    historicalContext:
      "During the 1930s, Charotar Sunni Vohra leaders launched community boarding houses and scholarship endowments across Petlad, Nadiad, and Borsad, laying the foundation for generations of doctors, lawyers, and educators.",
    relatedTimelineEraId: "colonial-expansion",
    plateMotif: "portrait",
    plateAccent: "#6B4E3D",
  },
  {
    id: "art-007",
    accessionNumber: "SBH-1885-004",
    title: "Hand-Woven Zari Bordered Festive Shawl & Embroidered Topi",
    category: "Textiles & Attire",
    dateDisplay: "c. 1885 CE",
    yearSort: 1885,
    provenanceVillage: "Surat & Patan",
    currentRegion: "Gujarat / UK Private Collection",
    branch: "Patani Sunni Bohras",
    material: "Fine Mulmul Cotton, Silk Thread & Silver-Gilt Zari",
    dimensionsOrFormat: "Shawl 210 × 105 cm · Cap Ø 18 cm",
    shortDescription:
      "Heirloom wedding attire reflecting the renowned Surat zari-weaving guilds and Patan geometric embroidery motifs.",
    historicalContext:
      "Surat was the Mughal and colonial capital of gold-and-silver thread (zari) craftsmanship. Ceremonial garments like this were carefully wrapped in muslin and carried across oceans as family heirlooms.",
    relatedTimelineEraId: "mughal-surat",
    plateMotif: "textile",
    plateAccent: "#B8860B",
  },
  {
    id: "art-008",
    accessionNumber: "SBH-1963-052",
    title: "Oral History: Leaving Mogul Street, Rangoon (1963)",
    category: "Oral Histories",
    dateDisplay: "Recorded 2004 (Recounting 1963)",
    yearSort: 1963,
    provenanceVillage: "Tadkeshwar / Yangon",
    currentRegion: "Karachi, Pakistan",
    branch: "Surti Sunni Bohras",
    material: "Digitized Cassette Transcript & Audio Archive",
    dimensionsOrFormat: "42 min · Gujarati & Urdu",
    shortDescription:
      "First-hand account by a Burmese-born Surti grandmother describing the 1962 nationalization, packing family brassware, and starting anew in Karachi.",
    historicalContext:
      "Between 1962 and 1966, thousands of Sunni Bohra families departed Burma with strictly limited personal belongings. Oral histories capture the emotional resilience, multilingual memories (Burmese-Gujarati), and communal solidarity of that era.",
    relatedTimelineEraId: "mid-20th-upheavals",
    plateMotif: "audio",
    plateAccent: "#9E4733",
  },
  {
    id: "art-009",
    accessionNumber: "SBH-1967-060",
    title: "Lancashire Mill Shift Ledger & Early Blackburn Jamaat Minutes",
    category: "Documents & Nikahnamas",
    dateDisplay: "1967 – 1971 CE",
    yearSort: 1967,
    provenanceVillage: "Ikhar & Palej, Bharuch District",
    currentRegion: "Blackburn, United Kingdom",
    branch: "Bharuchi Sunni Bohras",
    material: "Ruled Hardcover Minute Book, Blue Fountain Ink",
    dimensionsOrFormat: "24 × 19 cm · 94 pages",
    shortDescription:
      "Handwritten meeting minutes recording weekly shilling contributions from cotton mill workers to purchase the community's first terrace-house masjid.",
    historicalContext:
      "Pioneering Bharuchi and Surti workers in Northern England pooled modest factory wages to buy terraced houses for prayer halls, madrasas, and community funerals—creating the institutional backbone of British Gujarati Muslim life.",
    relatedTimelineEraId: "mid-20th-upheavals",
    plateMotif: "ledger",
    plateAccent: "#1B2A4A",
  },
  {
    id: "art-010",
    accessionNumber: "SBH-1790-002",
    title: "Carved Teakwood Haveli Jharokha & Latticework Bracket",
    category: "Architecture & Masjids",
    dateDisplay: "Late 18th Century CE",
    yearSort: 1790,
    provenanceVillage: "Walled City, Ahmedabad & Kadi",
    currentRegion: "Ahmedabad, Gujarat",
    branch: "Kathiawari & Central Gujarat Sunni Bohras",
    material: "Seasoned Burma & Valsad Teakwood, Hand-Carved",
    dimensionsOrFormat: "145 × 82 cm · Architectural Study",
    shortDescription:
      "Intricate floral and geometric jali (lattice) window balcony from a historic Sunni Bohra merchant residence inside Ahmedabad's walled city pols.",
    historicalContext:
      "Combining Islamic geometric harmony with classical Gujarati woodcraft, these carved jharokhas provided cool monsoon cross-ventilation and privacy for courtyard homes in Ahmedabad, Patan, and Bharuch.",
    relatedTimelineEraId: "mughal-surat",
    plateMotif: "arch",
    plateAccent: "#6B4E3D",
  },
  {
    id: "art-011",
    accessionNumber: "SBH-1954-048",
    title: "Oral History: Running a Country Store in the Transvaal (1950s)",
    category: "Oral Histories",
    dateDisplay: "Recorded 1998 (Recounting 1948–1960)",
    yearSort: 1954,
    provenanceVillage: "Nani Naroli, Surat District",
    currentRegion: "Johannesburg, South Africa",
    branch: "Surti Sunni Bohras",
    material: "Archival Interview Transcript",
    dimensionsOrFormat: "36 min · English, Afrikaans & Surti Gujarati",
    shortDescription:
      "Memoir of a second-generation South African Sunni Bohra describing life before the Group Areas Act, multilingual trade, and quiet support for civic activists.",
    historicalContext:
      "Before forced removals under the Group Areas Act, rural and urban Sunni Bohra shopkeepers served diverse South African neighborhoods in Afrikaans, Zulu, Sesotho, and English while keeping Surti Gujarati alive around the dinner table.",
    relatedTimelineEraId: "mid-20th-upheavals",
    plateMotif: "audio",
    plateAccent: "#B8860B",
  },
];
