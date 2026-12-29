export type MigrationEraId =
  | "all"
  | "1800s-maritime"
  | "1947-partition"
  | "1962-burma"
  | "postwar-west";

export interface MigrationEraFilter {
  id: MigrationEraId;
  label: string;
  years: string;
  description: string;
}

export interface DiasporaHub {
  id: string;
  name: string;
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
  routeFrom?: [number, number]; // Defaults to Gujarat [72.83, 21.17]
  routeColor: string;
}

export const GUJARAT_ORIGIN: [number, number] = [72.83, 21.17]; // Surat / Bharuch coast

export const MIGRATION_ERA_FILTERS: MigrationEraFilter[] = [
  {
    id: "all",
    label: "All Eras",
    years: "1800 – Present",
    description: "Complete global Indian Ocean and Western diaspora network.",
  },
  {
    id: "1800s-maritime",
    label: "1800s Maritime Wave",
    years: "1820s – 1920s",
    description: "Steamship & dhow merchant migrations to Burma, South Africa, Mascarenes & Malaya.",
  },
  {
    id: "1947-partition",
    label: "1947 Partition",
    years: "1947 – 1955",
    description: "Urban merchant relocations from Gujarat to Karachi and Hyderabad, Pakistan.",
  },
  {
    id: "1962-burma",
    label: "1962 Burma Exodus",
    years: "1962 – 1968",
    description: "Secondary migrations from Rangoon & Mandalay to Pakistan, India, UK, and Malaysia.",
  },
  {
    id: "postwar-west",
    label: "Post-War Western Wave",
    years: "1955 – Present",
    description: "Industrial, academic, and professional settlement in the UK, North America, and the Gulf.",
  },
];

export const DIASPORA_HUBS: DiasporaHub[] = [
  {
    id: "gujarat",
    name: "Gujarat Heartland (India)",
    regionLabel: "Ancestral Origin",
    coordinates: [72.83, 21.17],
    isOrigin: true,
    arrivalEra: "Antiquity – Present",
    eras: ["all", "1800s-maritime", "1947-partition", "1962-burma", "postwar-west"],
    keyCities: ["Surat", "Bharuch", "Anand & Kheda (Charotar)", "Patan", "Ahmedabad", "Vadodara"],
    primaryBranches: [
      "Surti Sunni Bohras",
      "Bharuchi Sunni Bohras",
      "Charotar Sunni Vohras",
      "Patani Sunni Bohras",
      "Kathiawari & Central Gujarat Sunni Bohras",
    ],
    languagesSpoken: ["Gujarati (Regional Dialects)", "Urdu", "Hindi", "English"],
    historicInstitutions: [
      "Historic Masjids of Rander, Surat, and Bharuch",
      "Anhilwad Patan Sultanate-era Heritage Precincts",
      "Village Jamaat Trusts & Hospitals (Tankaria, Kholvad, Kathor, Petlad)",
    ],
    culturalNotes:
      "The ancestral cradle of all Sunni Bohra branches. Centuries of maritime commerce along the Gulf of Khambhat and agrarian stewardship along the Narmada and Mahi rivers forged the cultural, linguistic, and philanthropic traditions carried worldwide.",
    routeColor: "#B8860B",
  },
  {
    id: "south-africa",
    name: "South Africa & Southern Africa",
    regionLabel: "Southern Africa",
    coordinates: [28.04, -26.2],
    arrivalEra: "1870s – Early 1900s",
    eras: ["all", "1800s-maritime"],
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
      "Kerk Street Masjid (Johannesburg)",
      "Grey Street / Juma Masjid Precinct (Durban)",
      "Transvaal Indian Congress & Anti-Apartheid Heritage Sites",
    ],
    culturalNotes:
      "Pioneering Surti and Bharuchi 'passenger merchants' built iconic country stores and urban trading houses across Natal and the Transvaal. Their descendants—including Ahmed Kathrada, Dr. Yusuf Dadoo, and Amina Cachalia—became towering figures in South Africa's struggle for non-racial democracy, blending Gujarati heritage with South African English and Afrikaans.",
    routeColor: "#9E4733",
  },
  {
    id: "mascarenes",
    name: "Mauritius & Réunion",
    regionLabel: "Indian Ocean Islands",
    coordinates: [55.45, -20.88],
    arrivalEra: "1850s – 1900s",
    eras: ["all", "1800s-maritime"],
    keyCities: ["Saint-Denis (Réunion)", "Saint-Pierre (Réunion)", "Port Louis (Mauritius)"],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: ["French", "Réunion & Mauritian Creole", "Gujarati", "English"],
    historicInstitutions: [
      "Masjid Noor-e-Islam (Saint-Denis, 1905 — oldest mosque in France)",
      "Jummah Mosque (Port Louis)",
      "Surti Sunni Vohra Associations of Réunion",
    ],
    culturalNotes:
      "Known affectionately in Réunion as the 'Zarab' community, Surti Sunni Bohra merchants established thriving textile and spice enterprises on both islands. They created a unique Franco-Gujarati Muslim culture, preserving Surti cuisine and family ties alongside French civic life.",
    routeColor: "#C59B27",
  },
  {
    id: "myanmar",
    name: "Myanmar (Burma)",
    regionLabel: "Southeast Asia",
    coordinates: [96.16, 16.84],
    arrivalEra: "1840s – 1962 (Historic Peak)",
    eras: ["all", "1800s-maritime", "1962-burma"],
    keyCities: ["Yangon (Rangoon)", "Mandalay", "Mawlamyine (Moulmein)", "Pathein"],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: ["Burmese", "Gujarati", "Urdu", "English"],
    historicInstitutions: [
      "Surti Sunni Jamiah Mosque (Yangon, est. 1859)",
      "Randeria & Surti Charitable Trusts of Rangoon",
      "Historic Sunni Bohra Schools & Musafirkhanas",
    ],
    culturalNotes:
      "Before 1962, Rangoon was one of the most prosperous Sunni Bohra capitals outside Gujarat, famed for textile importers, rice millers, and grand charitable endowments. Following General Ne Win's 1962 nationalization, many families relocated to Pakistan, India, the UK, and Malaysia, while a dedicated community still preserves historic mosques in Yangon today.",
    routeColor: "#1B2A4A",
  },
  {
    id: "malaya-singapore",
    name: "Malaysia & Singapore",
    regionLabel: "Malay Peninsula",
    coordinates: [101.69, 3.14],
    arrivalEra: "1870s – Present (reinforced 1962)",
    eras: ["all", "1800s-maritime", "1962-burma"],
    keyCities: ["Penang", "Kuala Lumpur", "Singapore", "Ipoh"],
    primaryBranches: ["Surti Sunni Bohras", "Bharuchi Sunni Bohras"],
    languagesSpoken: ["Bahasa Melayu", "English", "Gujarati", "Tamil", "Urdu"],
    historicInstitutions: [
      "Historic Indian Muslim Merchant Chambers of Penang & Singapore",
      "Masjid India Precinct (Kuala Lumpur)",
      "Gujarati Muslim Welfare Associations",
    ],
    culturalNotes:
      "Drawn by the Straits Settlements spice and textile trade—and later joined by families departing Burma in the 1960s—Sunni Bohras integrated gracefully into the Malay-speaking world while maintaining family trade links to Surat and Bharuch.",
    routeColor: "#2B416E",
  },
  {
    id: "pakistan",
    name: "Pakistan",
    regionLabel: "South Asia",
    coordinates: [67.01, 24.86],
    arrivalEra: "1947 Partition & 1962 Burma Wave",
    eras: ["all", "1947-partition", "1962-burma"],
    keyCities: ["Karachi", "Hyderabad"],
    primaryBranches: [
      "Surti Sunni Bohras",
      "Patani Sunni Bohras",
      "Kathiawari & Central Gujarat Sunni Bohras",
      "Bharuchi Sunni Bohras",
    ],
    languagesSpoken: ["Urdu", "Gujarati", "English"],
    historicInstitutions: [
      "Surti & Patani Sunni Bohra Jamaats of Karachi",
      "Community Maternity Homes, Clinics & Educational Trusts",
      "Historic Gujarati-Urdu Literary & Press Circles",
    ],
    culturalNotes:
      "Following the 1947 Partition and the 1962 exodus from Burma, Karachi became a vibrant urban hub for Sunni Bohra commerce, philanthropy, and scholarship, sustaining active Gujarati-Urdu bilingual culture across generations.",
    routeColor: "#9E4733",
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    regionLabel: "Europe",
    coordinates: [-2.48, 53.75],
    arrivalEra: "1950s – 1970s",
    eras: ["all", "1962-burma", "postwar-west"],
    keyCities: [
      "Blackburn",
      "Preston",
      "Batley & Dewsbury",
      "Bolton",
      "Leicester",
      "London",
    ],
    primaryBranches: [
      "Bharuchi Sunni Bohras",
      "Surti Sunni Bohras",
      "Charotar Sunni Vohras",
    ],
    languagesSpoken: ["English", "Gujarati", "Urdu"],
    historicInstitutions: [
      "Darul Uloom Al-Arabiyya Al-Islamiyya (Bury, founded 1973 by Moulana Yusuf Motala)",
      "Blackburn, Preston & Batley Village-Based Jamaats",
      "Leicester & London Gujarati Sunni Heritage Associations",
    ],
    culturalNotes:
      "Beginning in the post-war textile mill era, Bharuchi and Surti pioneers built one of the largest and most institutionally vibrant Sunni Bohra diaspora communities in the West—founding historic masjids, seminaries, charities, and civic enterprises across Lancashire, Yorkshire, the East Midlands, and London.",
    routeColor: "#1B2A4A",
  },
  {
    id: "north-america-gulf",
    name: "North America & The Gulf",
    regionLabel: "Transatlantic & Arabian Gulf",
    coordinates: [-74.4, 40.5],
    arrivalEra: "1970s – Present",
    eras: ["all", "postwar-west"],
    keyCities: [
      "New Jersey & New York",
      "Chicago",
      "Houston & Dallas (Texas)",
      "Toronto (Canada)",
      "Dubai & Sharjah (UAE)",
    ],
    primaryBranches: [
      "Bharuchi Sunni Bohras",
      "Charotar Sunni Vohras",
      "Surti Sunni Bohras",
      "Kathiawari & Central Gujarat Sunni Bohras",
    ],
    languagesSpoken: ["English", "Gujarati", "Urdu", "Arabic"],
    historicInstitutions: [
      "North American Bharuchi & Charotar Sunni Vohra Associations",
      "Gujarati Muslim Community Centers (Chicago, NJ, Toronto)",
      "UAE Cross-Diaspora Commercial & Philanthropic Networks",
    ],
    culturalNotes:
      "Representing the newest global chapter of Sunni Bohra migration, families from Gujarat, the UK, East Africa, and Pakistan have established thriving professional, medical, entrepreneurial, and civic communities across North America and the Gulf.",
    routeColor: "#B8860B",
  },
];
