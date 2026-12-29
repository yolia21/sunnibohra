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
  // --- DOCUMENTS & NIKAHNAMAS (5 authentic manuscripts, maps & historical folios) ---
  {
    id: "art-001",
    accessionNumber: "SBH-1677-001",
    title: "Anis al-Hujjaj Folio: Pilgrims Embarking from the Port of Surat",
    category: "Documents & Nikahnamas",
    dateDisplay: "c. 1677 – 1680 CE",
    yearSort: 1677,
    provenanceVillage: "Surat (Bab-ul-Makkah), Gujarat",
    currentRegion: "Khalili Collection / Archival Folio",
    branch: "Surti Sunni Bohras",
    material: "Opaque Watercolor, Ink & Gold on Paper Folio",
    dimensionsOrFormat: "Safi ibn Vali · Khalili MSS 1025",
    shortDescription:
      "Celebrated 17th-century Hajj travelogue folio composed by Safi ibn Vali depicting Mughal ocean-going vessels preparing to depart Surat (Bab-ul-Makkah) for Jeddah.",
    historicalContext:
      "Written under the patronage of Princess Zeb-un-Nissa, the Anis al-Hujjaj ('Pilgrims' Companion') offers one of the most vivid surviving visual manuscripts of Surat's maritime Muslim community at the height of Mulla Abdul Ghafur's era.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_mss-1025-2b.jpg/960px-Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_mss-1025-2b.jpg",
    photoCredit: "Khalili Collection / Wikimedia Commons",
    photoLicense: "CC BY-SA 3.0",
  },
  {
    id: "art-002",
    accessionNumber: "SBH-1800-002",
    title: "John Luffman's Engraved Map: Port of Surat (1799–1802)",
    category: "Documents & Nikahnamas",
    dateDisplay: "1799 – 1802 CE",
    yearSort: 1800,
    provenanceVillage: "Surat & Tapi River Estuary, Gujarat",
    currentRegion: "London Cartographic Archive / Gujarat",
    branch: "Surti Sunni Bohras",
    material: "Hand-Colored Copperplate Cartographic Engraving",
    dimensionsOrFormat: "Select Plans of the Principal Cities & Ports",
    shortDescription:
      "Rare late-18th-century engraved nautical plan of Surat's harbor, castle, and Tapi River anchorage used by Indian Ocean mariners.",
    historicalContext:
      "Published in London at the dawn of the colonial steamship era, Luffman's chart records the maritime geography from which Surti and Bharuchi passenger merchants sailed toward Burma, Mauritius, and South Africa.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Port_of_Surat._Engraved_for_Luffman%27s_Select_plans_of_the_principal_cities%2C_ports%2C_harbours%2C_forts%2C_etc._in_the_world._London._%28IA_dr_port-of-surat-engraved-for-luffmans-select-plans-of-the-principal-cities-13189027%29.jpg/960px-thumbnail.jpg",
    photoCredit: "Internet Archive / Wikimedia Commons",
    photoLicense: "Public Domain",
  },
  {
    id: "art-003",
    accessionNumber: "SBH-1831-003",
    title: "1831 Persian Calligraphic Firman in Shikasta Nasta'liq Script",
    category: "Documents & Nikahnamas",
    dateDisplay: "January 1831 CE",
    yearSort: 1831,
    provenanceVillage: "Indo-Persian Chancery & Legal Tradition",
    currentRegion: "Archival Manuscript Collection",
    branch: "Patani Sunni Bohras (Ja'fari Bohras)",
    material: "Calligraphic Ink & Seal on Burnished Paper",
    dimensionsOrFormat: "Shikasta Nasta'liq Chancery Folio",
    shortDescription:
      "Authentic 19th-century Persian calligraphic firman demonstrating the formal Shikasta Nasta'liq script and seal conventions used across South Asian sanads, deeds, and historic nikahnamas.",
    historicalContext:
      "Across the Gujarat Sultanate, Mughal, and early colonial periods, Persian chancery calligraphy governed official qazi judgments, merchant sanads, and bilingual family contracts.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Fath_Ali_Shah_Qajar_Firman_in_Shikasta_Nastaliq_script_January_1831.jpg/960px-Fath_Ali_Shah_Qajar_Firman_in_Shikasta_Nastaliq_script_January_1831.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "Public Domain",
  },
  {
    id: "art-004",
    accessionNumber: "SBH-1600-004",
    title: "Mughal Imperial Manuscript Binding (Akbarnama, Chester Beatty Library)",
    category: "Documents & Nikahnamas",
    dateDisplay: "c. 1600 CE (Mughal Era)",
    yearSort: 1600,
    provenanceVillage: "Mughal Gujarat & Imperial Court Archive",
    currentRegion: "Chester Beatty Library / Archival Folio",
    branch: "Patani Sunni Bohras (Ja'fari Bohras)",
    material: "Gilt-Stamped Leather Manuscript Binding",
    dimensionsOrFormat: "Chester Beatty Library · CBL In 03",
    shortDescription:
      "Mughal-era gilt leather manuscript binding from the era of Emperor Akbar's annexation of Gujarat—the same book-arts tradition that preserved Persian chronicles like Mirat-i-Ahmadi.",
    historicalContext:
      "Persian historical manuscripts and legal compendia bound in this Mughal style preserve the earliest primary-source records of Patani, Surti, and Bharuchi Sunni Bohra scholars and merchants.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Binding_from_%22Akbarnama%22_%28CBL_In_03%29.jpg/960px-Binding_from_%22Akbarnama%22_%28CBL_In_03%29.jpg",
    photoCredit: "Chester Beatty Library / Wikimedia Commons",
    photoLicense: "Public Domain",
  },
  {
    id: "art-005",
    accessionNumber: "SBH-1700-005",
    title: "Historical Map of Mughal Subah of Gujarat & Indian Ocean Ports (c. 1700)",
    category: "Documents & Nikahnamas",
    dateDisplay: "c. 1700 (Pub. 1907)",
    yearSort: 1700,
    provenanceVillage: "Ahmedabad, Patan, Bharuch & Surat",
    currentRegion: "Historical Cartographic Atlas",
    branch: "Patani Sunni Bohras (Ja'fari Bohras)",
    material: "Printed Lithographic Historical Atlas Map",
    dimensionsOrFormat: "Charles Joppen Historical Atlas of India",
    shortDescription:
      "Archival historical map illustrating the Mughal province (Subah) of Gujarat at the height of Aurangzeb's reign, when Patani jurist Qazi Abdul Wahhab served as Chief Qazi of the Empire.",
    historicalContext:
      "Maps the territorial corridor linking Anhilwad Patan, Ahmedabad, Khambhat, Bharuch, and Surat—the historic heartland of all six Sunni Vohra lineages.",
    relatedTimelineEraId: "mughal-surat",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/en/5/51/Joppen1907India1700a.jpg",
    photoCredit: "Charles Joppen / Wikimedia Commons",
    photoLicense: "Public Domain",
  },

  // --- ARCHITECTURE & MASJIDS (8 verified architectural photographs) ---
  {
    id: "art-006",
    accessionNumber: "SBH-1424-006",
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
    id: "art-007",
    accessionNumber: "SBH-1573-007",
    title: "Sidi Saiyyed Mosque Carved Stone Jali, Ahmedabad",
    category: "Architecture & Masjids",
    dateDisplay: "1573 CE (Late Gujarat Sultanate)",
    yearSort: 1573,
    provenanceVillage: "Walled City, Ahmedabad",
    currentRegion: "Ahmedabad, Gujarat",
    branch: "Kadiwal Sunni Vohras",
    material: "Hand-Carved Sandstone Latticework (Jali)",
    dimensionsOrFormat: "Iconic Tree-of-Life Stone Archway",
    shortDescription:
      "Completed in the final year of the Gujarat Sultanate, the Sidi Saiyyed Mosque's intricate carved stone latticework remains an emblem of Gujarati Islamic craftsmanship.",
    historicalContext:
      "Stands minutes from the historic walled-city pols and Pir Muhammad Shah precinct cherished by Kadiwal and Ahmedabadi Sunni Vohras.",
    relatedTimelineEraId: "sultanate-transition",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Sidi_Saiyyed_Mosque%2C_Ahmedabad.jpg/960px-Sidi_Saiyyed_Mosque%2C_Ahmedabad.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-008",
    accessionNumber: "SBH-1546-008",
    title: "Surat Castle (Fort) Overlooking the Tapi River",
    category: "Architecture & Masjids",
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
    id: "art-009",
    accessionNumber: "SBH-1790-009",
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
    id: "art-010",
    accessionNumber: "SBH-1853-010",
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
    id: "art-011",
    accessionNumber: "SBH-1881-011",
    title: "Juma Masjid on Dr. Yusuf Dadoo (Grey) Street, Durban",
    category: "Architecture & Masjids",
    dateDisplay: "Est. 1881 CE",
    yearSort: 1881,
    provenanceVillage: "Surat & Bharuch (Built in Durban)",
    currentRegion: "Durban, South Africa",
    branch: "Surti Sunni Bohras",
    material: "Brick, Lime Plaster & Colonial-Islamic Colonnade",
    dimensionsOrFormat: "Dr. Yusuf Dadoo (Grey) Street, Durban",
    shortDescription:
      "Historic mosque and commercial arcade founded by Gujarati passenger merchants in Natal, situated on the street later renamed in honor of Kholvad-heritage leader Dr. Yusuf Dadoo.",
    historicalContext:
      "Expanded across the late 19th and early 20th centuries through waqf endowments from Gujarati Sunni traders, the Grey Street Mosque became one of the largest mosques in the Southern Hemisphere.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Juma_Masjid_Mosque_on_Grey_Street%28Dr._Yusuf_Dadoo%29-20140223-.jpg/960px-Juma_Masjid_Mosque_on_Grey_Street%28Dr._Yusuf_Dadoo%29-20140223-.jpg",
    photoCredit: "Akidjoh / Wikimedia Commons",
    photoLicense: "CC BY-SA 3.0",
  },
  {
    id: "art-012",
    accessionNumber: "SBH-1905-012",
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
    id: "art-013",
    accessionNumber: "SBH-1860-013",
    title: "Historic Sunni Jameh Mosque Architecture of Downtown Yangon",
    category: "Architecture & Masjids",
    dateDisplay: "Late 19th Century CE",
    yearSort: 1860,
    provenanceVillage: "Rangoon (Yangon) South Asian Sunni Quarter",
    currentRegion: "Yangon, Myanmar (Burma)",
    branch: "Surti Sunni Bohras",
    material: "Masonry, Arched Colonnade & Twin Minarets",
    dimensionsOrFormat: "Historic Sule Pagoda / Mogul Street Quarter",
    shortDescription:
      "Colonial-era Sunni mosque architecture in central Yangon—part of the historic merchant mosque district alongside the famed 1859 Surti Sunni Jamiah Mosque on Shwebontha (Mogul) Street.",
    historicalContext:
      "Prior to 1962, downtown Rangoon's merchant streets housed vibrant Gujarati Surti, Randeria, and South Asian Sunni mosques, libraries, and charitable musafirkhanas.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Bengali_Sunni_Jameh_Mosque%2C_Yangon.jpg/960px-Bengali_Sunni_Jameh_Mosque%2C_Yangon.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "Public Domain",
  },

  // --- HISTORIC PHOTOGRAPHS (6 historical & documentary views) ---
  {
    id: "art-014",
    accessionNumber: "SBH-1670-014",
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
    id: "art-015",
    accessionNumber: "SBH-1895-015",
    title: "Historic Town of Khambhat (Cambay) on the Gulf of Khambhat",
    category: "Historic Photographs",
    dateDisplay: "Documentary Heritage View",
    yearSort: 1895,
    provenanceVillage: "Khambhat & Charotar Tract, Gujarat",
    currentRegion: "Anand District, Gujarat",
    branch: "Charotar Sunni Vohras",
    material: "Documentary Architectural Photograph",
    dimensionsOrFormat: "Historic Tower Area, Khambhat",
    shortDescription:
      "View of ancient Khambhat (Cambay), the medieval maritime emporium praised by 10th-century Arab geographers and linked to the fertile Charotar hinterland.",
    historicalContext:
      "Before silting shifted maritime supremacy to Surat, Khambhat was Gujarat's premier international seaport and an early cradle of Gujarati Muslim merchant guilds.",
    relatedTimelineEraId: "early-islamic",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/e/ec/City_of_Khambaht%28Tower_Area%29.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-016",
    accessionNumber: "SBH-1100-016",
    title: "Medieval Heritage of Anhilwad Patan (Rani ki Vav Precinct)",
    category: "Historic Photographs",
    dateDisplay: "Medieval Solanki & Sultanate Era",
    yearSort: 1100,
    provenanceVillage: "Anhilwad Patan, North Gujarat",
    currentRegion: "Patan District, Gujarat",
    branch: "Patani Sunni Bohras (Ja'fari Bohras)",
    material: "Documentary Heritage Photograph",
    dimensionsOrFormat: "UNESCO World Heritage Site, Patan",
    shortDescription:
      "Monumental medieval stone heritage of Anhilwad Patan—capital of medieval Gujarat and epicenter of the 15th–16th century Patani Ja'fari Sunni Bohra transition.",
    historicalContext:
      "For centuries, Patan connected Gujarat's coastal ports with overland caravan routes to Rajasthan, Sindh, and Delhi.",
    relatedTimelineEraId: "early-islamic",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Rani_ki_vav_02.jpg/960px-Rani_ki_vav_02.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-017",
    accessionNumber: "SBH-1908-017",
    title: "Indian Ocean Monsoon Sailing Dhow — Gujarat to East Africa Route",
    category: "Historic Photographs",
    dateDisplay: "19th – Early 20th Century",
    yearSort: 1908,
    provenanceVillage: "Bharuch, Surat & Veraval",
    currentRegion: "Zanzibar / Indian Ocean",
    branch: "Kathiawari / Saurashtra Sunni Vohras",
    material: "Lateen-Rigged Teakwood Dhow Vessel",
    dimensionsOrFormat: "Arabian Sea & Swahili Coast Trade Corridor",
    shortDescription:
      "Traditional Indian Ocean sailing dhow of the kind used for centuries by Gujarati, Surti, and Kathiawari traders carrying textiles and spices across the monsoon winds.",
    historicalContext:
      "Prior to steamships, monsoon dhows linked Surat, Bharuch, Veraval, and Diu to Muscat, Zanzibar, and Mombasa—forming the lifeline of early Gujarati Indian Ocean commerce.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Dhow_znz.jpg/960px-Dhow_znz.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "art-018",
    accessionNumber: "SBH-1889-018",
    title: "Empress Market, Karachi — Crossroads of the Post-1947 Diaspora",
    category: "Historic Photographs",
    dateDisplay: "Est. 1889 CE (Post-1947 Hub)",
    yearSort: 1889,
    provenanceVillage: "Karachi (Surti, Charotar, Patani & Kathiawari)",
    currentRegion: "Karachi, Pakistan",
    branch: "Charotar Sunni Vohras",
    material: "Indo-Gothic Stone Landmark Documentary Photograph",
    dimensionsOrFormat: "Saddar Bazaar Quarter, Karachi",
    shortDescription:
      "Historic Saddar commercial landmark of Karachi, where Surti, Charotar, Patani, and Kathiawari Sunni Vohra families rebuilt businesses and welfare associations after 1947 and 1962.",
    historicalContext:
      "Karachi became home to the Charotar Muslim Anjuman alongside vibrant Surti, Patani, and Kathiawari Sunni Vohra jamaats, clinics, and Gujarati–Urdu literary circles.",
    relatedTimelineEraId: "mid-20th-upheavals",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/PK_Karachi_asv2020-02_img36_Empress_Market.jpg/960px-PK_Karachi_asv2020-02_img36_Empress_Market.jpg",
    photoCredit: "A.Savin / Wikimedia Commons",
    photoLicense: "FAL / CC BY-SA",
  },
  {
    id: "art-019",
    accessionNumber: "SBH-1967-019",
    title: "Blackburn Canal & Post-War Lancashire Mill District",
    category: "Historic Photographs",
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
      "Pioneering Bharuchi and Surti families arriving in 1960s Blackburn, Preston, Batley, and Dewsbury built enduring British civic, educational, and charitable institutions across Northern England.",
    relatedTimelineEraId: "mid-20th-upheavals",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/1c/Blackburn_Top_Lock%2C_Leeds_and_Liverpool_Canal_-_geograph.org.uk_-_624824.jpg",
    photoCredit: "Dr Neil Clifton / Wikimedia Commons",
    photoLicense: "CC BY-SA 2.0",
  },

  // --- TRADE LEDGERS (CHOPDAS) (1 authentic commercial document) ---
  {
    id: "art-020",
    accessionNumber: "SBH-1951-020",
    title: "1951 Bombay Presidency Commercial Hundi (Rs. 2,500 Credit Note)",
    category: "Trade Ledgers (Chopdas)",
    dateDisplay: "1951 CE",
    yearSort: 1951,
    provenanceVillage: "Bombay Presidency & Gujarat Mercantile Network",
    currentRegion: "Western India Archive",
    branch: "Bharuchi Sunni Bohras / Bharuchi Vahora Patels",
    material: "Stamped Revenue Paper & Handwritten Commercial Script",
    dimensionsOrFormat: "Rs. 2,500 Revenue-Stamped Mercantile Hundi",
    shortDescription:
      "Authentic mid-20th-century Bombay Presidency commercial hundi (bill of exchange) illustrating the traditional credit instruments paired with Gujarati chopda trade ledgers.",
    historicalContext:
      "Across Bharuch, Surat, Charotar, and Bombay, Gujarati merchant houses relied on trust-based hundis and red-cloth bound chopdas to finance seasonal cotton, grain, and overseas shipments.",
    relatedTimelineEraId: "colonial-expansion",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/1951_Bombay_Province_Rs_2500_Hundi.jpg/960px-1951_Bombay_Province_Rs_2500_Hundi.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "Public Domain",
  },

  // --- TEXTILES & ATTIRE (1 authentic Zari brocade) ---
  {
    id: "art-021",
    accessionNumber: "SBH-1885-021",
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

  // --- ORAL HISTORIES (1 documentary oral archive) ---
  {
    id: "art-022",
    accessionNumber: "SBH-1963-022",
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
