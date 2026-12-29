export type MigrationEraId =
  | "all"
  | "pre-1800-maritime"
  | "1800s-colonial"
  | "1947-partition"
  | "1962-burma"
  | "postwar-west-gulf";

export interface MigrationEraFilter {
  id: MigrationEraId;
  label: string;
  years: string;
  color: string;
  description: string;
}

export interface DiasporaHub {
  id: string;
  name: string;
  mapLabel: string;
  regionLabel: string;
  coordinates: [number, number]; // [longitude, latitude]
  isOrigin?: boolean;
  arrivalEra: string;
  eras: MigrationEraId[];
  keyCities: string[];
  primaryBranches: string[];
  languagesSpoken: string[];
  historicInstitutions: string[];
  culturalNotes: string;
  routeColor: string;
  photoUrl: string;
  photoCaption: string;
  photoCredit: string;
  photoLicense: string;
}

export const GUJARAT_ORIGIN: [number, number] = [72.83, 21.17]; // Surat / Bharuch coast

export const MIGRATION_ERA_FILTERS: MigrationEraFilter[] = [
  {
    id: "all",
    label: "All Waves",
    years: "1500 – Present",
    color: "#C59B27",
    description: "Complete Indian Ocean, Arabian Sea, and global diaspora network.",
  },
  {
    id: "pre-1800-maritime",
    label: "Pre-1800 Maritime Trade",
    years: "1500s – 1790s",
    color: "#E5B94C",
    description:
      "Mughal Surat (Bab-ul-Makkah) & Bharuch dhow fleets sailing to the Gulf, Mocha, East Africa, and the Malay world.",
  },
  {
    id: "1800s-colonial",
    label: "1800s Colonial Wave",
    years: "1820s – 1920s",
    color: "#D4845A",
    description:
      "Passenger-merchant voyages to Burma, South Africa, Mauritius, Réunion, East Africa, and Malaya.",
  },
  {
    id: "1947-partition",
    label: "1947 Partition",
    years: "1947 – 1955",
    color: "#C96A55",
    description:
      "Urban merchant relocations from Gujarat (Surti, Patani, Charotar, Kathiawari) to Karachi and Hyderabad.",
  },
  {
    id: "1962-burma",
    label: "1962 Burma Exodus",
    years: "1962 – 1968",
    color: "#82B4E8",
    description:
      "Secondary migrations from Rangoon & Mandalay to Pakistan, Gujarat, the UK, and Malaysia after nationalization.",
  },
  {
    id: "postwar-west-gulf",
    label: "Post-War UK/West & Gulf",
    years: "1955 – Present",
    color: "#A3D19C",
    description:
      "Industrial, academic, and professional settlement in the United Kingdom, North America, and the modern Arabian Gulf.",
  },
];

export const DIASPORA_HUBS: DiasporaHub[] = [
  {
    id: "gujarat",
    name: "Gujarat Heartland (India)",
    mapLabel: "Gujarat",
    regionLabel: "Ancestral Origin",
    coordinates: [72.83, 21.17],
    isOrigin: true,
    arrivalEra: "Antiquity – Present",
    eras: [
      "all",
      "pre-1800-maritime",
      "1800s-colonial",
      "1947-partition",
      "1962-burma",
      "postwar-west-gulf",
    ],
    keyCities: [
      "Surat & Rander",
      "Bharuch",
      "Anand & Nadiad (Charotar)",
      "Patan & Kadi",
      "Ahmedabad",
      "Junagadh & Una (Kathiawar)",
    ],
    primaryBranches: [
      "Surti Sunni Bohras",
      "Bharuchi Sunni Bohras / Vahora Patels",
      "Charotar Sunni Vohras",
      "Patani Sunni Bohras (Ja'fari)",
      "Kadiwal & Kathiawari Sunni Vohras",
    ],
    languagesSpoken: ["Gujarati (Regional Dialects)", "Urdu", "Hindi", "English"],
    historicInstitutions: [
      "Historic Masjids of Rander, Surat, and Bharuch",
      "Jama Masjid & Sidi Saiyyed Precincts (Ahmedabad)",
      "Village Jamaat Trusts & Hospitals (Tankaria, Kholvad, Kathor, Petlad)",
    ],
    culturalNotes:
      "The ancestral cradle of all Sunni Bohra lineages. Centuries of maritime commerce along the Gulf of Khambhat and agrarian stewardship along the Narmada and Mahi rivers forged the cultural, linguistic, and philanthropic traditions carried worldwide.",
    routeColor: "#B8860B",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg/1280px-Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg",
    photoCaption: "17th-century view of the Port of Surat (Rijksmuseum)",
    photoCredit: "Rijksmuseum / Wikimedia Commons",
    photoLicense: "CC0 Public Domain",
  },
  {
    id: "gulf",
    name: "The Gulf & Middle East",
    mapLabel: "The Gulf",
    regionLabel: "Arabian Sea & Gulf",
    coordinates: [55.27, 25.2],
    arrivalEra: "16th Century Maritime Trade – Present",
    eras: ["all", "pre-1800-maritime", "postwar-west-gulf"],
    keyCities: [
      "Dubai & Sharjah (UAE)",
      "Muscat & Muttrah (Oman)",
      "Jeddah & Makkah (Historic Hajj Route)",
      "Doha (Qatar)",
    ],
    primaryBranches: [
      "Surti Sunni Bohras",
      "Bharuchi Sunni Bohras",
      "Charotar Sunni Vohras",
      "Kathiawari Sunni Vohras",
    ],
    languagesSpoken: ["English", "Gujarati", "Urdu", "Arabic"],
    historicInstitutions: [
      "Historic Surti & Gujarati Musafirkhanas along the Hajj maritime corridor",
      "Cross-Diaspora Commercial & Textile Trading Houses in Dubai Creek & Muscat",
      "Contemporary Sunni Bohra Professional & Charitable Networks (UAE)",
    ],
    culturalNotes:
      "For centuries, monsoon dhows from Surat (Bab-ul-Makkah) and Bharuch sailed to Muscat, Mocha, and Jeddah carrying textiles, spices, and pilgrims. Since the 1970s, Dubai, Sharjah, and Muscat have grown into vital modern hubs uniting Sunni Bohra families from India, Pakistan, South Africa, and the UK.",
    routeColor: "#E5B94C",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/The_view_of_Dubai_Creek.jpg/960px-The_view_of_Dubai_Creek.jpg",
    photoCaption: "Historic trading waterway of Dubai Creek",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "east-africa",
    name: "East Africa",
    mapLabel: "East Africa",
    regionLabel: "Swahili Coast & Interior",
    coordinates: [39.2, -6.16],
    arrivalEra: "17th – 19th Century Maritime Trade",
    eras: ["all", "pre-1800-maritime", "1800s-colonial"],
    keyCities: [
      "Zanzibar (Stone Town)",
      "Mombasa & Nairobi (Kenya)",
      "Dar es Salaam (Tanzania)",
      "Kampala (Uganda)",
    ],
    primaryBranches: [
      "Surti Sunni Bohras",
      "Bharuchi Sunni Bohras",
      "Charotar Sunni Vohras",
    ],
    languagesSpoken: ["Swahili", "English", "Gujarati", "Urdu"],
    historicInstitutions: [
      "Historic Gujarati Muslim Merchant Quarters in Stone Town & Mombasa",
      "Sunni Bohra Charitable Dispensaries & Educational Trusts in Nairobi",
    ],
    culturalNotes:
      "Guided by the annual Indian Ocean monsoon winds, Gujarati vessels traded textiles and metalwork for cloves, ivory, and timber along the Swahili Coast. During the 19th and 20th centuries, East African Sunni Bohra families also bridged trade routes into Southern Africa and later the United Kingdom.",
    routeColor: "#D4845A",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Zanzibar_sultan_palace.jpg/960px-Zanzibar_sultan_palace.jpg",
    photoCaption: "Stone Town seafront, Zanzibar — historic Indian Ocean port",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "south-africa",
    name: "South Africa & Southern Africa",
    mapLabel: "South Africa",
    regionLabel: "Southern Africa",
    coordinates: [28.04, -26.2],
    arrivalEra: "1870s – Early 1900s",
    eras: ["all", "1800s-colonial"],
    keyCities: [
      "Johannesburg (Transvaal)",
      "Durban (Natal)",
      "Cape Town",
      "Harare (Zimbabwe)",
      "Lusaka (Zambia)",
      "Blantyre (Malawi)",
    ],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: ["English", "Afrikaans", "Gujarati", "Urdu"],
    historicInstitutions: [
      "Juma Masjid / Grey Street Mosque (Durban)",
      "Kerk Street Masjid (Johannesburg)",
      "Transvaal Indian Congress & Anti-Apartheid Heritage Sites",
    ],
    culturalNotes:
      "Pioneering Surti and Bharuchi 'passenger merchants' built iconic trading houses across Natal, the Transvaal, and Zimbabwe. Their descendants—including Ahmed Kathrada, Dr. Yusuf Dadoo, Amina Cachalia, Ahmed Timol, Zainab Asvat, and Hashim Amla—shaped Southern Africa's civic, scholarly, and sporting history.",
    routeColor: "#D4845A",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Juma_Masjid_Mosque_-_Madrassa_Arcade_on_Cathedral_Rd-20140222.jpg/1280px-Juma_Masjid_Mosque_-_Madrassa_Arcade_on_Cathedral_Rd-20140222.jpg",
    photoCaption: "Juma Masjid (Grey Street Mosque), Durban, South Africa",
    photoCredit: "Akidjoh / Wikimedia Commons",
    photoLicense: "CC BY-SA 3.0",
  },
  {
    id: "mascarenes",
    name: "Mauritius & Réunion",
    mapLabel: "Mauritius & Réunion",
    regionLabel: "Indian Ocean Islands",
    coordinates: [55.45, -20.88],
    arrivalEra: "1850s – 1900s",
    eras: ["all", "1800s-colonial"],
    keyCities: [
      "Saint-Denis (Réunion)",
      "Saint-Pierre (Réunion)",
      "Port Louis (Mauritius)",
    ],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: [
      "French",
      "Réunion & Mauritian Creole",
      "Gujarati",
      "English",
    ],
    historicInstitutions: [
      "Masjid Noor-e-Islam (Saint-Denis, 1905 — oldest mosque in France)",
      "Jummah Mosque (Port Louis, Mauritius)",
      "Surti Sunni Vohra Associations of Réunion & Mauritius",
    ],
    culturalNotes:
      "Known affectionately in Réunion as the 'Zarab' community—and anchored in Mauritius by historic philanthropists such as Ajum Goolam Hossen and Major Ibrahim Atchia—Surti Sunni Bohra merchants built an enduring Franco-Gujarati Muslim culture across both islands.",
    routeColor: "#D4845A",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Noor-al-islam.jpg/960px-Noor-al-islam.jpg",
    photoCaption: "Masjid Noor-e-Islam (1905), Saint-Denis, Réunion Island",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "myanmar",
    name: "Myanmar (Burma)",
    mapLabel: "Myanmar",
    regionLabel: "Southeast Asia",
    coordinates: [96.16, 16.84],
    arrivalEra: "1840s – 1962 (Historic Peak)",
    eras: ["all", "1800s-colonial", "1962-burma"],
    keyCities: [
      "Yangon (Rangoon)",
      "Mandalay",
      "Mawlamyine (Moulmein)",
      "Pathein",
    ],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: ["Burmese", "Gujarati", "Urdu", "English"],
    historicInstitutions: [
      "Surti Sunni Jamiah Mosque (Yangon, est. 1859)",
      "Randeria & Surti Charitable Trusts of Mogul Street, Rangoon",
      "Historic Sunni Bohra Schools, Dispensaries & Musafirkhanas",
    ],
    culturalNotes:
      "Before 1962, Rangoon was one of the most prosperous Sunni Bohra capitals outside Gujarat, famed for textile importers, rice millers, and grand charitable waqfs. Following General Ne Win's 1962 nationalization, thousands relocated to Pakistan, India, the UK, and Malaysia, while a dedicated community still preserves Yangon's historic mosques today.",
    routeColor: "#82B4E8",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b9/ShwedagonPagoda.jpg",
    photoCaption: "Historic skyline of Yangon (Rangoon), Myanmar",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "malaya-singapore",
    name: "Malaysia & Singapore",
    mapLabel: "Malaysia & Singapore",
    regionLabel: "Malay Peninsula",
    coordinates: [101.69, 3.14],
    arrivalEra: "17th – 19th Century (reinforced 1962)",
    eras: ["all", "pre-1800-maritime", "1800s-colonial", "1962-burma"],
    keyCities: ["Penang", "Kuala Lumpur", "Singapore", "Ipoh"],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: ["Bahasa Melayu", "English", "Gujarati", "Urdu"],
    historicInstitutions: [
      "Historic Indian Muslim Merchant Chambers of Penang & Singapore",
      "Masjid India Precinct (Kuala Lumpur)",
      "Gujarati Muslim Welfare Associations",
    ],
    culturalNotes:
      "Drawn by the Straits Settlements spice and textile trade—and later joined by Surti families departing Burma in the 1960s—Sunni Bohras integrated gracefully into the Malay-speaking world while maintaining family trade links to Surat and Bharuch.",
    routeColor: "#E5B94C",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Dhow_znz.jpg/960px-Dhow_znz.jpg",
    photoCaption: "Traditional Indian Ocean sailing dhow trade heritage",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "pakistan",
    name: "Pakistan",
    mapLabel: "Pakistan",
    regionLabel: "South Asia",
    coordinates: [67.01, 24.86],
    arrivalEra: "1947 Partition & 1962 Burma Wave",
    eras: ["all", "1947-partition", "1962-burma"],
    keyCities: ["Karachi", "Hyderabad"],
    primaryBranches: [
      "Surti Sunni Bohras",
      "Charotar Sunni Vohras",
      "Patani Sunni Bohras",
      "Kathiawari / Saurashtra Sunni Vohras",
    ],
    languagesSpoken: ["Urdu", "Gujarati", "English"],
    historicInstitutions: [
      "Charotar Muslim Anjuman (Karachi)",
      "Surti, Patani & Kathiawari Sunni Vohra Jamaats of Karachi",
      "Community Maternity Homes, Clinics & Educational Trusts",
    ],
    culturalNotes:
      "Following the 1947 Partition and the 1962 exodus from Burma, Karachi became a vibrant urban hub for Sunni Bohra commerce, civic charity, and Gujarati–Urdu bilingual culture across Surti, Charotar, Patani, and Kathiawari lineages.",
    routeColor: "#C96A55",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Clifton_Karachi_View.jpg/960px-Clifton_Karachi_View.jpg",
    photoCaption: "Coastal metropolis of Karachi, Pakistan",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    mapLabel: "United Kingdom",
    regionLabel: "Europe",
    coordinates: [-2.48, 53.75],
    arrivalEra: "1950s – 1970s",
    eras: ["all", "1962-burma", "postwar-west-gulf"],
    keyCities: [
      "Blackburn",
      "Preston",
      "Batley & Dewsbury",
      "Bolton",
      "Leicester",
      "London",
    ],
    primaryBranches: [
      "Bharuchi Sunni Bohras / Vahora Patels",
      "Surti Sunni Bohras",
      "Charotar Sunni Vohras",
    ],
    languagesSpoken: ["English", "Gujarati", "Urdu"],
    historicInstitutions: [
      "Darul Uloom Al-Arabiyya Al-Islamiyya (Bury, founded 1973 by Moulana Yusuf Motala)",
      "Dewsbury Markaz & Yorkshire/Lancashire Village Jamaats",
      "Blackburn, Preston, Bolton & Leicester Gujarati Sunni Heritage Associations",
    ],
    culturalNotes:
      "Beginning in the post-war textile mill era, Bharuchi and Surti pioneers built one of the largest and most institutionally vibrant Sunni Bohra diaspora communities in the West—founding historic masjids, seminaries, charities, and major British enterprises across Lancashire, Yorkshire, the East Midlands, and London.",
    routeColor: "#A3D19C",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/1c/Blackburn_Top_Lock%2C_Leeds_and_Liverpool_Canal_-_geograph.org.uk_-_624824.jpg",
    photoCaption: "Blackburn, Lancashire — historic center of UK Sunni Bohra settlement",
    photoCredit: "Dr Neil Clifton / Wikimedia Commons",
    photoLicense: "CC BY-SA 2.0",
  },
  {
    id: "north-america",
    name: "North America",
    mapLabel: "North America",
    regionLabel: "Transatlantic Diaspora",
    coordinates: [-74.4, 40.5],
    arrivalEra: "1970s – Present",
    eras: ["all", "postwar-west-gulf"],
    keyCities: [
      "New Jersey & New York",
      "Chicago (Illinois)",
      "Toronto & Greater Ontario (Canada)",
      "Houston & Dallas (Texas)",
      "California",
    ],
    primaryBranches: [
      "Bharuchi Sunni Bohras / Vahora Patels",
      "Charotar Sunni Vohras",
      "Surti Sunni Bohras",
      "Patani & Kadiwal Sunni Vohras",
    ],
    languagesSpoken: ["English", "Gujarati", "Urdu"],
    historicInstitutions: [
      "North American Bharuchi & Charotar Sunni Vohra Associations",
      "Gujarati Muslim Community Centers (Chicago, New Jersey, Toronto)",
      "Transatlantic Village Medical & Education Endowments",
    ],
    culturalNotes:
      "Representing the newest major chapter of Sunni Bohra migration, families from Gujarat, the UK, East Africa, South Africa, and Pakistan have established thriving medical, engineering, academic, and entrepreneurial communities across the United States and Canada.",
    routeColor: "#A3D19C",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Dewsbury_Town_Hall%2C_2018.jpg/960px-Dewsbury_Town_Hall%2C_2018.jpg",
    photoCaption: "Transatlantic civic & diaspora heritage links",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA 4.0",
  },
];
