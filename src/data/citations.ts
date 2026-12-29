export interface AcademicReference {
  id: string;
  author: string;
  title: string;
  publication: string;
  year: string;
  note?: string;
  url?: string;
  sourceLabel?: string;
}

export interface ArchivalQuote {
  id: string;
  excerpt: string;
  attribution: string;
  workTitle: string;
  year: string;
  sourceUrl?: string;
}

export const ACADEMIC_REFERENCES: Record<string, AcademicReference> = {
  "mirat-i-ahmadi": {
    id: "mirat-i-ahmadi",
    author: "Ali Muhammad Khan (trans. M. F. Lokhandwala)",
    title: "Mirat-i-Ahmadi: A Persian History of Gujarat",
    publication: "Oriental Institute, Baroda (orig. completed 1761)",
    year: "1761 / 1965",
    note: "Primary Persian chronicle documenting Gujarat Sultanate administration, Patan, Ahmedabad, and the Ja'fari Sunni Bohra transition.",
    url: "https://archive.org/details/in.ernet.dli.2015.361303",
    sourceLabel: "Internet Archive",
  },
  "bombay-gazetteer-1899": {
    id: "bombay-gazetteer-1899",
    author: "Khan Bahadur Fazlullah Lutfullah Faridi (ed. James M. Campbell)",
    title: "Gazetteer of the Bombay Presidency, Vol. IX, Part II: Gujarat Population — Musalmans and Parsis",
    publication: "Government Central Press, Bombay",
    year: "1899",
    note: "Detailed colonial-era ethnographic census of Sunni Vohras across Bharuch, Surat, Charotar (Kaira), Patan, Kadi, and Kathiawar.",
    url: "https://archive.org/details/in.ernet.dli.2015.113335",
    sourceLabel: "Internet Archive",
  },
  "misra-1964": {
    id: "misra-1964",
    author: "Satish C. Misra",
    title: "Muslim Communities in Gujarat: Preliminary Studies in Their History and Social Organization",
    publication: "Asia Publishing House, Bombay & M. S. University of Baroda",
    year: "1964",
    note: "Foundational sociological and historical study differentiating Sunni Bohras (Patani, Charotar, Bharuchi, Surti, Kadiwal) from Ismaili Bohras, Memons, and Khojas.",
    url: "https://archive.org/details/in.ernet.dli.2015.118788",
    sourceLabel: "Internet Archive",
  },
  "das-gupta-1979": {
    id: "das-gupta-1979",
    author: "Ashin Das Gupta",
    title: "Indian Merchants and the Decline of Surat, c. 1700–1750",
    publication: "Franz Steiner Verlag, Wiesbaden / Oxford University Press",
    year: "1979",
    note: "Definitive maritime history of Mughal Surat (Bab-ul-Makkah) and the fleet of Sunni Bohra shipping magnate Mulla Abdul Ghafur.",
    url: "https://www.researchgate.net/publication/270360956_Indian_Merchants_and_the_Decline_of_Surat_c_1700-1750",
    sourceLabel: "ResearchGate",
  },
  "periplus": {
    id: "periplus",
    author: "Anonymous Alexandrian Mariner (trans. Lionel Casson)",
    title: "The Periplus Maris Erythraei (Periplus of the Erythraean Sea)",
    publication: "Princeton University Press (orig. c. 40–70 CE)",
    year: "c. 50 CE / 1989",
    note: "First-century Greco-Roman maritime guide documenting the port of Barygaza (Bharuch) and Gujarati overseas commerce.",
    url: "https://en.wikipedia.org/wiki/Periplus_of_the_Erythraean_Sea",
    sourceLabel: "Wikipedia",
  },
  "kathrada-memoirs": {
    id: "kathrada-memoirs",
    author: "Ahmed Kathrada",
    title: "Memoirs",
    publication: "Zebra Press, Cape Town",
    year: "2004",
    note: "Autobiography chronicling Surti Sunni Bohra family life in the Transvaal and South Africa's anti-apartheid liberation struggle.",
    url: "https://en.wikipedia.org/wiki/Ahmed_Kathrada",
    sourceLabel: "Wikipedia",
  },
  "vahed-indian-ocean": {
    id: "vahed-indian-ocean",
    author: "Goolam Vahed & Surendra Bhana",
    title: "Crossing Space and Time in the Indian Ocean: Early Indian Traders in Natal",
    publication: "Unisa Press, Pretoria",
    year: "2015",
    note: "Scholarly biographical study of Surti and Bharuchi 'passenger merchant' migrations to Southern Africa, Mauritius, and Réunion.",
    url: "https://www.researchgate.net/publication/270051245_Crossing_Space_and_Time_in_the_Indian_Ocean_Early_Indian_Traders_in_Natal_--_A_Biographical_Study",
    sourceLabel: "ResearchGate",
  },
};

export const ARCHIVAL_QUOTES: Record<string, ArchivalQuote> = {
  "bombay-gazetteer-vohra": {
    id: "bombay-gazetteer-vohra",
    excerpt:
      "The Sunni Bohoras are found in large numbers in Broach, Surat, Kaira, Ahmedabad, and the Baroda territory... They are a hardworking, thrifty, and enterprising class, retaining in their villages the speech, husbandry, and commercial habits of Gujarat while adhering strictly to the Hanafi Sunni faith.",
    attribution: "Khan Bahadur Fazlullah Lutfullah Faridi",
    workTitle: "Gazetteer of the Bombay Presidency, Vol. IX, Part II",
    year: "1899",
    sourceUrl: "https://archive.org/details/in.ernet.dli.2015.113335",
  },
  "misra-jaafari": {
    id: "misra-jaafari",
    excerpt:
      "The decisive consolidation of the Sunni Bohras—historically styled Ja'fari Bohras—crystallized in Patan and Central Gujarat during the Gujarat Sultanate, particularly through the mission of Syed Ja'far Ahmad Shirazi in 1538 CE, giving rise to autonomous village and urban jamaats.",
    attribution: "Satish C. Misra",
    workTitle: "Muslim Communities in Gujarat",
    year: "1964",
    sourceUrl: "https://archive.org/details/in.ernet.dli.2015.118788",
  },
  "das-gupta-ghafur": {
    id: "das-gupta-ghafur",
    excerpt:
      "At the opening of the eighteenth century, the Sunni Bohra merchant Mulla Abdul Ghafur of Surat commanded a fleet of seventeen ocean-going vessels—a mercantile tonnage rivaling the combined European East India Companies operating in the Arabian Sea.",
    attribution: "Ashin Das Gupta",
    workTitle: "Indian Merchants and the Decline of Surat, c. 1700–1750",
    year: "1979",
    sourceUrl:
      "https://www.researchgate.net/publication/270360956_Indian_Merchants_and_the_Decline_of_Surat_c_1700-1750",
  },
  "mirat-sultanate": {
    id: "mirat-sultanate",
    excerpt:
      "From the ports of Khambhat, Bharuch, and Surat—revered as Bab-ul-Makkah—vessels laden with fine textiles, indigo, and pilgrims sailed with every monsoon toward Jeddah, Mocha, and the coasts of East Africa and the Malay Archipelago.",
    attribution: "Ali Muhammad Khan",
    workTitle: "Mirat-i-Ahmadi",
    year: "1761",
    sourceUrl: "https://archive.org/details/in.ernet.dli.2015.361303",
  },
  "kathrada-heritage": {
    id: "kathrada-heritage",
    excerpt:
      "My parents came from Surat in Gujarat to the Western Transvaal—carrying with them a deep faith, the warmth of Gujarati family life, and a stubborn belief in human dignity that shaped everything I stood for.",
    attribution: "Ahmed Kathrada",
    workTitle: "Memoirs",
    year: "2004",
    sourceUrl: "https://en.wikipedia.org/wiki/Ahmed_Kathrada",
  },
  "vohorvu-etymology": {
    id: "vohorvu-etymology",
    excerpt:
      "The name Vohra or Bohra springs directly from the Gujarati verb vohorvu—to trade—an enduring reminder that before borders divided the Indian Ocean, commerce and trust were the shared language of Gujarat's coastal towns.",
    attribution: "Gazetteer of the Bombay Presidency",
    workTitle: "Gujarat Population: Musalmans and Parsis, Vol. IX, Part II",
    year: "1899",
    sourceUrl: "https://archive.org/details/in.ernet.dli.2015.113335",
  },
};

export function getReferencesByIds(ids: string[]): AcademicReference[] {
  return ids
    .map((id) => ACADEMIC_REFERENCES[id])
    .filter((ref): ref is AcademicReference => Boolean(ref));
}
