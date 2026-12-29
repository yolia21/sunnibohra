export interface TimelineEra {
  id: string;
  period: string;
  eraLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  primarySourceContext: string;
  keyLocations: string[];
  accent: "indigo" | "brass" | "terracotta";
}

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: "antiquity",
    period: "1st – 7th Century CE",
    eraLabel: "Era I · Antiquity",
    title: "The Maritime Gates of Gujarat",
    subtitle: "Barygaza, Khambhat & Ancient Merchant Guilds",
    summary:
      "Long before the arrival of Islam, the Gulf of Khambhat and the port of Bharuch (recorded as Barygaza in the 1st-century Greek mariner's guide, the Periplus of the Erythraean Sea) linked Gujarat to the Roman Empire, Axum, Southern Arabia, and Sassanian Persia.",
    details: [
      "Gujarati merchant guilds (shrenis) pioneered double-entry credit notes (hundis), monsoon navigation calendars, and maritime insurance customs.",
      "Textiles, indigo, carnelian beads, and spices sailed westward from Bharuch and Khambhat, forging a commercial ethos of trust and enterprise that later defined the Bohra (vyavahāra) identity.",
      "Coastal towns developed cosmopolitan quarters where local Gujarati traders interacted daily with Arab, Persian, and East African seafarers.",
    ],
    primarySourceContext:
      "The Periplus of the Erythraean Sea (c. 40–70 CE) describes Barygaza (Bharuch) as the premier emporium of Western India, navigated by local pilot boats guiding ocean-going vessels past the Narmada shoals.",
    keyLocations: ["Barygaza (Bharuch)", "Khambhat (Cambay)", "Gulf of Khambhat"],
    accent: "brass",
  },
  {
    id: "early-islamic",
    period: "7th – 11th Century CE",
    eraLabel: "Era II · Early Islamic Arrival",
    title: "Traders, Saints & Da'is on the Gujarat Coast",
    subtitle: "Peaceful Exchange & The Roots of the Bohra Community",
    summary:
      "Following the rise of Islam in the 7th century, Arab, Yemeni, and Persian merchant-scholars settled peacefully in Bharuch, Khambhat, Rander, and Anhilwad Patan under the protection of Gujarat's Chaulukya (Solanki) rulers.",
    details: [
      "Early Muslim communities took root through commerce, Sufi hospices, and Fatimid-era missionaries, attracting local Gujarati mercantile and agrarian castes who retained their Gujarati language and commercial customs.",
      "Arab geographers such as Al-Mas'udi (10th century) and Al-Idrisi (12th century) praised the religious tolerance and thriving mosques of Cambay and Patan.",
      "The term 'Bohra' (from Gujarati vohorvu, 'to trade') became the enduring identifier for these Gujarati Muslim commercial and rural communities.",
    ],
    primarySourceContext:
      "Al-Mas'udi's Muruj al-Dhahab (c. 947 CE) and later inscriptions in Khambhat document flourishing, autonomous Muslim merchant settlements integrated into Gujarati civic life.",
    keyLocations: ["Khambhat", "Bharuch", "Anhilwad Patan", "Rander"],
    accent: "indigo",
  },
  {
    id: "sultanate-transition",
    period: "14th – 15th Century CE",
    eraLabel: "Era III · The Pivotal Turning Point",
    title: "The Gujarat Sultanate & The Ja'fari Sunni Transition",
    subtitle: "Crystallization of the Sunni Bohra Identity",
    summary:
      "Under the independent Gujarat Sultanate founded by Sultan Muzaffar Shah I (Zafar Khan) and consolidated by Sultan Ahmad Shah I (founder of Ahmedabad in 1411), a major segment of the Bohra community embraced Sunni Hanafi Islam.",
    details: [
      "Historical chronicles highlight the pivotal role of scholars such as Syed Ja'far (from whom the Sunni branch acquired the historic title Ja'fari Bohras) in guiding large numbers of Patani, Charotar, Bharuchi, and Surti Bohras into the Sunni Hanafi tradition.",
      "Unlike the centralized Da'wat structure retained by Ismaili Bohras, Sunni Bohras organized into localized, self-governing village and urban jamaats anchored by neighborhood masjids and Hanafi scholarship.",
      "Indo-Islamic architecture flourished across Patan, Ahmedabad, Bharuch, and Champaner, blending Gujarati stone-carving traditions with Islamic mosque design.",
    ],
    primarySourceContext:
      "Mir'at-i-Ahmadi (18th-century Persian history of Gujarat by Ali Muhammad Khan) and regional tazkirahs chronicle the Sultanate-era consolidation of Sunni Bohra (Ja'fari) settlements across Patan, Kheda, Bharuch, and Surat.",
    keyLocations: ["Anhilwad Patan", "Ahmedabad", "Bharuch", "Charotar"],
    accent: "terracotta",
  },
  {
    id: "mughal-surat",
    period: "16th – 18th Century CE",
    eraLabel: "Era IV · The Golden Port Era",
    title: "Mughal Surat & Bab-ul-Makkah",
    subtitle: "The Gateway to the Hajj & Indian Ocean Supremacy",
    summary:
      "After Emperor Akbar annexed Gujarat in 1573, Surat rose as the wealthiest maritime port of the Mughal Empire and earned the honorific Bab-ul-Makkah—the Gateway to Makkah—for pilgrims sailing across the Arabian Sea.",
    details: [
      "Sunni Bohra merchants of Surat, Rander, and Bharuch prospered in fine cotton textiles, shipbuilding, timber, spices, and regional finance.",
      "European travelers—including Jean-Baptiste Tavernier and John Ovington—marveled at Surat's shipyards and the cosmopolitan reach of its Gujarati merchant houses.",
      "Even as Mughal central power waned in the 18th century, Surti and Bharuchi merchant families preserved resilient family-based trade networks ready for the steamship age.",
    ],
    primarySourceContext:
      "Mughal port custom registers and 17th-century European factory records document Surti and Rander merchants operating vessels between Surat, Mocha, Jeddah, Bandar Abbas, and Malacca.",
    keyLocations: ["Surat", "Rander", "Bharuch", "Jeddah & Mocha"],
    accent: "brass",
  },
  {
    id: "colonial-expansion",
    period: "19th – Early 20th Century",
    eraLabel: "Era V · Indian Ocean Expansion",
    title: "The Colonial Indian Ocean Diaspora",
    subtitle: "Passenger Merchants Across Africa, the Mascarenes & Burma",
    summary:
      "As British and French colonial maritime lanes linked India to Southern Africa, the Mascarene Islands, Burma, and Malaya, pioneering Sunni Bohra 'passenger merchants' paid their own passage on dhows and steamships to establish trading houses abroad.",
    details: [
      "Burma (Myanmar): Surti merchants built thriving textile, rice, and hardware enterprises in Rangoon (Yangon) and Mandalay, founding the landmark Surti Sunni Jamiah Mosque in 1859.",
      "South Africa: From the 1870s–1890s, Surti and Bharuchi traders settled in Natal (Durban) and the Transvaal (Johannesburg, Krugersdorp, Schweizer-Reneke), later playing a decisive role in the anti-apartheid struggle.",
      "Mauritius & Réunion: Surti families established enduring Franco-Gujarati (Zarab) communities in Port Louis, Saint-Denis, and Saint-Pierre.",
      "Malaya & Singapore: Merchants established textile and spice houses in Penang, Kuala Lumpur, and Singapore.",
    ],
    primarySourceContext:
      "Colonial shipping manifests from Bombay and Surat, alongside early mosque trust deeds in Durban (1880s), Rangoon (1859), and Saint-Denis (1905), trace the exact village origins of these pioneer families.",
    keyLocations: [
      "Rangoon (Yangon)",
      "Durban & Johannesburg",
      "Port Louis & Saint-Denis",
      "Penang & Singapore",
    ],
    accent: "indigo",
  },
  {
    id: "mid-20th-upheavals",
    period: "1947 – 1970s",
    eraLabel: "Era VI · Upheaval & Secondary Migrations",
    title: "Partition, Nationalization & The Western Horizon",
    subtitle: "Resilience Through Political Transformation",
    summary:
      "Mid-20th century geopolitical shifts reshaped the Sunni Bohra map, triggering major secondary migrations from India, Burma, and East Africa to Pakistan, the United Kingdom, and North America.",
    details: [
      "1947 Partition: Significant numbers of Surti, Patani, and Kathiawari Sunni Bohras relocated to Karachi and Hyderabad in newly formed Pakistan, founding hospitals, schools, and jamaat welfare associations.",
      "1962 Burma Nationalization: General Ne Win's military coup and sweeping nationalization of private commerce displaced thousands of prosperous Burmese Sunni Bohra families, who rebuilt their lives in Pakistan, Gujarat, the UK, and Malaysia.",
      "1950s–1970s United Kingdom: Responding to post-war industrial labor demand in Lancashire and Yorkshire textile mills, Bharuchi and Surti pioneers built vibrant communities in Blackburn, Preston, Batley, Dewsbury, Bolton, Leicester, and London.",
    ],
    primarySourceContext:
      "Oral histories recorded across Blackburn, Karachi, and Yangon preserve the stories of families who carried village ledgers, family nikahnamas, and recipes across three continents in a single lifetime.",
    keyLocations: [
      "Karachi",
      "Blackburn & Preston",
      "Batley & Dewsbury",
      "Leicester & London",
    ],
    accent: "terracotta",
  },
  {
    id: "modern-global",
    period: "1980s – Present",
    eraLabel: "Era VII · Contemporary Era",
    title: "The Modern Global Community",
    subtitle: "Six Continents, Shared Heritage & Digital Preservation",
    summary:
      "Today, multi-generational Sunni Bohra communities thrive across six continents—from ancestral Gujarat villages to Johannesburg, Blackburn, Karachi, Saint-Denis, Toronto, Chicago, and Dubai.",
    details: [
      "New generations excel in medicine, law, engineering, academia, public service, and entrepreneurship while maintaining ancestral village welfare trusts in Bharuch, Surat, Charotar, and Patan.",
      "Community institutions increasingly focus on archival preservation, documenting oral histories of elders from Burma, South Africa, and pre-Partition Gujarat before they are lost.",
      "Multilingual identity—spanning Gujarati, Urdu, English, French, Afrikaans, Malay, and Burmese—remains a hallmark of Sunni Bohra global citizenship.",
    ],
    primarySourceContext:
      "Contemporary village heritage societies, digital genealogies, and international Sunni Bohra welfare trusts continue to bridge ancestral homelands with global diaspora youth.",
    keyLocations: [
      "Gujarat",
      "United Kingdom",
      "South Africa",
      "North America & UAE",
    ],
    accent: "brass",
  },
];
