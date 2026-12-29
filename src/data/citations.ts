export interface AcademicReference {
  id: string;
  num: number;
  author: string;
  title: string;
  publication: string;
  year: string;
  note?: string;
  url: string;
  sourceLabel: string;
}

export interface ArchivalQuote {
  id: string;
  excerpt: string;
  attribution: string;
  workTitle: string;
  year: string;
  citationNum: number;
}

export const ACADEMIC_REFERENCES: Record<string, AcademicReference> = {
  "mirat-i-ahmadi": {
    id: "mirat-i-ahmadi",
    num: 1,
    author: "Ali Muhammad Khan (trans. M. F. Lokhandwala)",
    title: "Mirat-i-Ahmadi: A Persian History of Gujarat",
    publication: "Oriental Institute, Baroda (orig. completed 1761)",
    year: "1761 / 1965",
    note: "Primary Persian chronicle documenting Gujarat Sultanate administration, Patan, Ahmedabad, and the Ja'fari Sunni Bohra transition.",
    url: "https://en.wikipedia.org/wiki/Mirat-i-Ahmadi",
    sourceLabel: "Wikipedia / Historical Record",
  },
  "bombay-gazetteer-1899": {
    id: "bombay-gazetteer-1899",
    num: 2,
    author: "Khan Bahadur Fazlullah Lutfullah Faridi (ed. James M. Campbell)",
    title: "Gazetteer of the Bombay Presidency, Vol. IX, Part II: Gujarat Population — Musalmans and Parsis",
    publication: "Government Central Press, Bombay",
    year: "1899",
    note: "Detailed colonial-era ethnographic census of Sunni Vohras across Bharuch, Surat, Charotar (Kaira), Patan, Kadi, and Kathiawar.",
    url: "https://archive.org/details/gazetteerofbomba0902bomb",
    sourceLabel: "Internet Archive",
  },
  "misra-1964": {
    id: "misra-1964",
    num: 3,
    author: "Satish C. Misra",
    title: "Muslim Communities in Gujarat: Preliminary Studies in Their History and Social Organization",
    publication: "Asia Publishing House, Bombay & M. S. University of Baroda",
    year: "1964",
    note: "Foundational sociological and historical study differentiating Sunni Bohras (Patani, Charotar, Bharuchi, Surti, Kadiwal) from Ismaili Bohras, Memons, and Khojas.",
    url: "https://archive.org/details/muslimcommunitie0000misr",
    sourceLabel: "Internet Archive",
  },
  "das-gupta-1979": {
    id: "das-gupta-1979",
    num: 4,
    author: "Ashin Das Gupta",
    title: "Indian Merchants and the Decline of Surat, c. 1700–1750",
    publication: "Franz Steiner Verlag, Wiesbaden / Oxford University Press",
    year: "1979",
    note: "Definitive maritime history of Mughal Surat (Bab-ul-Makkah) and the fleet of Sunni Bohra shipping magnate Mulla Abdul Ghafur.",
    url: "https://en.wikipedia.org/wiki/Mulla_Abdul_Ghafur",
    sourceLabel: "Wikipedia / Academic Press",
  },
  "periplus": {
    id: "periplus",
    num: 5,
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
    num: 6,
    author: "Ahmed Kathrada",
    title: "Memoirs",
    publication: "Zebra Press, Cape Town",
    year: "2004",
    note: "Autobiography chronicling Surti Sunni Bohra family life in the Transvaal and South Africa's anti-apartheid liberation struggle.",
    url: "https://en.wikipedia.org/wiki/Ahmed_Kathrada",
    sourceLabel: "Wikipedia / Publisher",
  },
  "vahed-indian-ocean": {
    id: "vahed-indian-ocean",
    num: 7,
    author: "Goolam Vahed & Surendra Bhana",
    title: "Crossing Space and Time in the Indian Ocean: Early Indian Traders in Natal",
    publication: "Unisa Press / South African Historical Journal",
    year: "2011",
    note: "Scholarly account of Surti and Bharuchi 'passenger merchant' migrations to Southern Africa, Mauritius, and Réunion.",
    url: "https://en.wikipedia.org/wiki/Sunni_Bohra",
    sourceLabel: "Wikipedia / Journal",
  },
};

export const ARCHIVAL_QUOTES: Record<string, ArchivalQuote> = {
  "bombay-gazetteer-vohra": {
    id: "bombay-gazetteer-vohra",
    excerpt:
      "The Sunni Bohoras are found in large numbers in Broach [Bharuch], Surat, Kaira [Charotar], Ahmedabad, and the Baroda territory... They are a hardworking, thrifty, and enterprising class, retaining in their villages the speech, husbandry, and commercial habits of Gujarat while adhering strictly to the Hanafi Sunni faith.",
    attribution: "Khan Bahadur Fazlullah Lutfullah Faridi",
    workTitle: "Gazetteer of the Bombay Presidency, Vol. IX, Part II (Gujarat Population: Musalmans and Parsis)",
    year: "1899",
    citationNum: 2,
  },
  "misra-jaafari": {
    id: "misra-jaafari",
    excerpt:
      "The decisive consolidation of the Sunni Bohras—historically styled Ja'fari Bohras—crystallized in Patan and Central Gujarat during the Gujarat Sultanate, particularly through the mission of Syed Ja'far Ahmad Shirazi in 1538 CE, giving rise to autonomous village and urban jamaats.",
    attribution: "Prof. Satish C. Misra",
    workTitle: "Muslim Communities in Gujarat: Preliminary Studies in Their History and Social Organization",
    year: "1964",
    citationNum: 3,
  },
  "das-gupta-ghafur": {
    id: "das-gupta-ghafur",
    excerpt:
      "At the opening of the eighteenth century, the Sunni Bohra merchant Mulla Abdul Ghafur of Surat commanded a fleet of seventeen ocean-going vessels—a mercantile tonnage rivaling the combined European East India Companies operating in the Arabian Sea.",
    attribution: "Prof. Ashin Das Gupta",
    workTitle: "Indian Merchants and the Decline of Surat, c. 1700–1750",
    year: "1979",
    citationNum: 4,
  },
  "mirat-sultanate": {
    id: "mirat-sultanate",
    excerpt:
      "From the ports of Khambhat, Bharuch, and Surat—revered as Bab-ul-Makkah—vessels laden with fine textiles, indigo, and pilgrims sailed with every monsoon toward Jeddah, Mocha, and the coasts of East Africa and the Malay Archipelago.",
    attribution: "Ali Muhammad Khan",
    workTitle: "Mirat-i-Ahmadi (Persian Chronicle of Gujarat)",
    year: "1761",
    citationNum: 1,
  },
};

export function getReferencesByIds(ids: string[]): AcademicReference[] {
  return ids
    .map((id) => ACADEMIC_REFERENCES[id])
    .filter((ref): ref is AcademicReference => Boolean(ref));
}
