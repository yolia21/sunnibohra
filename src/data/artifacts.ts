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
  photoUrl?: string;
  photoCredit?: string;
  photoLicense?: string;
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
    accessionNumber: "SBH-1670-001",
    title: "View of the Mughal Port of Surat (Bab-ul-Makkah), 17th Century",
    category: "Historic Photographs",
    dateDisplay: "c. 1670 CE",
    yearSort: 1670,
    provenanceVillage: "Surat & Rander, South Gujarat",
    currentRegion: "Rijksmuseum Collection / Gujarat",
    branch: "Surti Sunni Bohras",
    material: "Oil on Canvas (Historical Maritime Panorama)",
    dimensionsOrFormat: "Dutch Maritime Archive · SK-A-4778",
    shortDescription:
      "17th-century maritime panorama of Surat's bustling harbor on the Tapi River—the wealthiest Mughal port and home to Surti Sunni Bohra shipowners such as Mulla Abdul Ghafur.",
    historicalContext:
      "Known across the Islamic world as Bab-ul-Makkah (Gateway to Makkah), Mughal Surat connected Gujarati textile and spice merchants with Jeddah, Mocha, Bandar Abbas, and Malacca.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg/1280px-Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg",
    photoCredit: "Rijksmuseum / Wikimedia Commons",
    photoLicense: "CC0 Public Domain",
  },
  {
    id: "art-002",
    accessionNumber: "SBH-1905-002",
    title: "Masjid Noor-e-Islam (Est. 1905), Saint-Denis, Réunion",
    category: "Architecture & Masjids",
    dateDisplay: "1905 CE",
    yearSort: 1905,
    provenanceVillage: "Surat & Navsari (Built in Saint-Denis)",
    currentRegion: "Réunion Island (France)",
    branch: "Surti Sunni Bohras",
    material: "Limestone Masonry & Carved Minaret",
    dimensionsOrFormat: "32 m Minaret · Rue du Maréchal Leclerc",
    shortDescription:
      "The oldest purpose-built mosque on French territory, financed and constructed by Surti Sunni Bohra ('Zarab') maritime merchants in Saint-Denis.",
    historicalContext:
      "Inaugurated in November 1905, Masjid Noor-e-Islam stands as a lasting monument to the Surti merchant families who brought Gujarati Indo-Islamic architectural grace to the Mascarene Islands.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Noor-al-islam.jpg/960px-Noor-al-islam.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-003",
    accessionNumber: "SBH-1881-003",
    title: "Juma Masjid (Grey Street Mosque) & Madrassa Arcade, Durban",
    category: "Architecture & Masjids",
    dateDisplay: "Est. 1881 CE",
    yearSort: 1881,
    provenanceVillage: "Surat & Bharuch (Built in Durban)",
    currentRegion: "Durban, South Africa",
    branch: "Surti Sunni Bohras",
    material: "Brick, Lime Plaster & Colonial-Islamic Colonnade",
    dimensionsOrFormat: "Cathedral Road Precinct, Durban",
    shortDescription:
      "Historic mosque and commercial arcade founded by Gujarati passenger merchants in Natal, serving as a spiritual and civic anchor in Durban.",
    historicalContext:
      "Expanded across the late 19th and early 20th centuries through waqf endowments from Gujarati Sunni traders, the Grey Street Mosque precinct became one of the largest mosques in the Southern Hemisphere.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Juma_Masjid_Mosque_-_Madrassa_Arcade_on_Cathedral_Rd-20140222.jpg/1280px-Juma_Masjid_Mosque_-_Madrassa_Arcade_on_Cathedral_Rd-20140222.jpg",
    photoCredit: "Akidjoh / Wikimedia Commons",
    photoLicense: "CC BY-SA 3.0",
  },
  {
    id: "art-004",
    accessionNumber: "SBH-1853-004",
    title: "Ornate Carved Doorway of the Jummah Mosque, Port Louis",
    category: "Architecture & Masjids",
    dateDisplay: "1853 – 1895 CE",
    yearSort: 1853,
    provenanceVillage: "Surat & Kutch (Built in Port Louis)",
    currentRegion: "Port Louis, Mauritius",
    branch: "Surti Sunni Bohras",
    material: "Carved Teakwood & Indo-Moorish Plasterwork",
    dimensionsOrFormat: "Royal Street, Port Louis",
    shortDescription:
      "Intricately sculpted portal of Mauritius's historic Jummah Mosque, patronized by 19th-century Gujarati and Surti merchant philanthropists including Ajum Goolam Hossen.",
    historicalContext:
      "Crafted by master artisans invited from India, the mosque blends Mughal, Gujarati, and Creole architectural traditions in the heart of Port Louis's historic trading district.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Details_of_the_Jummah_mosque_ornate_doorway.png/960px-Details_of_the_Jummah_mosque_ornate_doorway.png",
    photoCredit: "Oderuth / Wikimedia Commons",
    photoLicense: "CC BY-SA 4.0",
  },
  {
    id: "art-005",
    accessionNumber: "SBH-1424-005",
    title: "Jama Masjid of Sultan Ahmad Shah I, Ahmedabad",
    category: "Architecture & Masjids",
    dateDisplay: "1424 CE (Gujarat Sultanate)",
    yearSort: 1424,
    provenanceVillage: "Ahmedabad & Kadi",
    currentRegion: "Ahmedabad, Gujarat",
    branch: "Kadiwal Sunni Vohras",
    material: "Carved Yellow Gujarat Sandstone",
    dimensionsOrFormat: "260 Pillars · 15 Domes · Walled City",
    shortDescription:
      "Masterpiece of Gujarat Sultanate Indo-Islamic architecture built during the pivotal era of Sunni Hanafi consolidation across Patan, Kadi, and Ahmedabad.",
    historicalContext:
      "Combining classical Gujarati pillar-and-lintel stone craftsmanship with serene mosque courtyards, the Sultanate monuments of Ahmedabad reflect the aesthetic world of medieval Sunni Bohras.",
    relatedTimelineEraId: "sultanate-transition",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Jama_Masjid%2C_Ahmedabad_01.jpg/960px-Jama_Masjid%2C_Ahmedabad_01.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-006",
    accessionNumber: "SBH-1790-006",
    title: "Historic Walled-City Pol & Carved Wooden Haveli Facade, Ahmedabad",
    category: "Architecture & Masjids",
    dateDisplay: "18th – 19th Century CE",
    yearSort: 1790,
    provenanceVillage: "Walled City, Ahmedabad & Kadi",
    currentRegion: "Ahmedabad, Gujarat",
    branch: "Kadiwal Sunni Vohras",
    material: "Seasoned Burma & Valsad Teakwood, Lime Mortar",
    dimensionsOrFormat: "UNESCO World Heritage Urban Pol Precinct",
    shortDescription:
      "Intricate wooden brackets, jharokha balconies, and courtyard facades typical of traditional Gujarati Sunni Vohra merchant residences inside walled-city pols.",
    historicalContext:
      "Designed for monsoon ventilation and tight-knit neighborhood security, historic Gujarati pols fostered multi-generational community life across Ahmedabad, Patan, Bharuch, and Surat.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Historic_City_of_Ahmedabad_%2852688850567%29.jpg/1280px-Historic_City_of_Ahmedabad_%2852688850567%29.jpg",
    photoCredit: "Ninara / Wikimedia Commons",
    photoLicense: "CC BY 2.0",
  },
  {
    id: "art-007",
    accessionNumber: "SBH-1885-007",
    title: "Hand-Woven Silk & Gold-Wrapped Zari Ceremonial Brocade",
    category: "Textiles & Attire",
    dateDisplay: "Late 19th Century CE",
    yearSort: 1885,
    provenanceVillage: "Surat & Patan Textile Guilds",
    currentRegion: "Gujarat / Diaspora Heirloom",
    branch: "Patani Sunni Bohras (Ja'fari Bohras)",
    material: "Silk & Gold-Wrapped Zari Yarn with Supplementary Weft",
    dimensionsOrFormat: "Museum Textile Study",
    shortDescription:
      "Heirloom zari-woven textile exemplifying the metallic-thread brocade craftsmanship that made Surat famous across the Mughal Empire and Indian Ocean markets.",
    historicalContext:
      "Surat and Patan's weaving houses supplied festive shawls, wedding attire, and export textiles carried by Sunni Bohra merchants to East Africa, Burma, and the Arabian Gulf.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/4e/%27Sari%27_from_Varanasi_%28north-central_India%29%2C_silk_and_gold-wrapped_silk_yarn_with_supplementary_weft_brocade.jpg",
    photoCredit: "Wikimedia Commons / Museum Textile Collection",
    photoLicense: "CC0 Public Domain",
  },
  {
    id: "art-008",
    accessionNumber: "SBH-1908-008",
    title: "Indian Ocean Monsoon Sailing Dhow — Gujarat to East Africa Route",
    category: "Trade Ledgers (Chopdas)",
    dateDisplay: "19th – Early 20th Century",
    yearSort: 1908,
    provenanceVillage: "Bharuch, Surat & Veraval",
    currentRegion: "Zanzibar / Indian Ocean",
    branch: "Kathiawari / Saurashtra Sunni Vohras",
    material: "Lateen-Rigged Teakwood Dhow Vessel",
    dimensionsOrFormat: "Arabian Sea & Swahili Coast Trade Corridor",
    shortDescription:
      "Traditional Indian Ocean sailing dhow used for centuries by Gujarati, Surti, and Kathiawari traders carrying textiles, spices, and red-cloth chopda account books across the monsoon winds.",
    historicalContext:
      "Prior to steamships, monsoon dhows linked Surat, Bharuch, Veraval, and Diu to Muscat, Zanzibar, and Mombasa—tracked in meticulous Gujarati Deshi Nama trade ledgers (chopdas).",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Dhow_znz.jpg/960px-Dhow_znz.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-009",
    accessionNumber: "SBH-1546-009",
    title: "Surat Castle (Fort) Overlooking the Tapi River",
    category: "Historic Photographs",
    dateDisplay: "Built 1540–1546 CE",
    yearSort: 1546,
    provenanceVillage: "Surat, South Gujarat",
    currentRegion: "Gujarat, India",
    branch: "Surti Sunni Bohras",
    material: "Stone Bastion Fortress on the Tapi Riverbank",
    dimensionsOrFormat: "Historic Surat Port Defense",
    shortDescription:
      "Constructed under the Gujarat Sultanate to defend Surat's maritime merchants from Portuguese coastal raids, guarding the harbor through the Mughal Golden Age.",
    historicalContext:
      "Standing beside the Tapi River where merchant vessels anchored before sailing to Jeddah and Basra, Surat Castle witnessed the rise of Gujarat's greatest Muslim trading houses.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Surat_Fort_%2815345082318%29.jpg/960px-Surat_Fort_%2815345082318%29.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY 2.0",
  },
  {
    id: "art-010",
    accessionNumber: "SBH-1967-010",
    title: "Blackburn Canal & Post-War Lancashire Mill District",
    category: "Documents & Nikahnamas",
    dateDisplay: "1960s – 1970s CE",
    yearSort: 1967,
    provenanceVillage: "Ikhar, Tankaria & Palej, Bharuch District",
    currentRegion: "Blackburn, United Kingdom",
    branch: "Bharuchi Sunni Bohras / Bharuchi Vahora Patels",
    material: "Documentary Heritage Photograph",
    dimensionsOrFormat: "Leeds & Liverpool Canal Corridor, Blackburn",
    shortDescription:
      "The industrial Lancashire landscape where Bharuchi and Surti mill workers pooled modest weekly wages to establish Blackburn's first terraced-house masjids and village jamaats.",
    historicalContext:
      "Minute books and family nikahnamas from 1960s Blackburn, Preston, Batley, and Dewsbury document how Bharuchi and Surti pioneers built enduring British civic and charitable institutions.",
    relatedTimelineEraId: "mid-20th-upheavals",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/1c/Blackburn_Top_Lock%2C_Leeds_and_Liverpool_Canal_-_geograph.org.uk_-_624824.jpg",
    photoCredit: "Dr Neil Clifton / Wikimedia Commons",
    photoLicense: "CC BY-SA 2.0",
  },
  {
    id: "art-011",
    accessionNumber: "SBH-1963-011",
    title: "Oral History: Leaving Mogul Street, Rangoon (1962–1964)",
    category: "Oral Histories",
    dateDisplay: "Recorded 2004 (Recounting 1963)",
    yearSort: 1963,
    provenanceVillage: "Tadkeshwar & Rander / Yangon",
    currentRegion: "Karachi, Pakistan & Yangon, Myanmar",
    branch: "Surti Sunni Bohras",
    material: "Digitized Cassette Transcript & Documentary View of Yangon",
    dimensionsOrFormat: "42 min · Gujarati, Urdu & Burmese",
    shortDescription:
      "First-hand oral memoir recounting prosperous merchant life around Yangon's Surti Sunni Jamiah Mosque prior to 1962 and the emotional departure after nationalization.",
    historicalContext:
      "Preserved by Burmese-born Surti elders who rebuilt their families in Karachi, Gujarat, Malaysia, and the UK while retaining fond memories of Rangoon's multicultural streets.",
    relatedTimelineEraId: "mid-20th-upheavals",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b9/ShwedagonPagoda.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
];
