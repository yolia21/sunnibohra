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
  citationNums: number[];
  photoUrl: string;
  photoCaption: string;
  photoCredit: string;
  photoLicense: string;
}

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: "antiquity",
    period: "1st – 7th Century CE",
    eraLabel: "Era I · Antiquity",
    title: "The Maritime Gates of Gujarat",
    subtitle: "Barygaza (Bharuch), Khambhat & Ancient Merchant Guilds",
    summary:
      "Long before the arrival of Islam, the Gulf of Khambhat and the port of Bharuch (recorded as Barygaza in the 1st-century Greek mariner's guide, the Periplus of the Erythraean Sea) linked Gujarat to the Roman Empire, Axum, Southern Arabia, and Sassanian Persia.",
    details: [
      "Gujarati merchant guilds (shrenis) pioneered credit notes (hundis), monsoon navigation calendars, and maritime trade customs.",
      "Textiles, indigo, carnelian beads, and spices sailed westward from Bharuch and Khambhat, forging the commercial ethos of trust (vyavahāra) that later defined the Vohra/Bohra identity.",
      "Coastal ports developed cosmopolitan quarters where Gujarati traders interacted daily with Arab, Persian, and East African seafarers.",
    ],
    primarySourceContext:
      "The Periplus of the Erythraean Sea (c. 40–70 CE) describes Barygaza (Bharuch) as the premier emporium of Western India, navigated by local pilot boats guiding ocean-going vessels past the Narmada shoals.",
    keyLocations: ["Barygaza (Bharuch)", "Khambhat (Cambay)", "Gulf of Khambhat"],
    accent: "brass",
    citationNums: [5],
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/e/ec/City_of_Khambaht%28Tower_Area%29.jpg",
    photoCaption: "Historic town of Khambhat (Cambay) on the Gulf of Khambhat",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "early-islamic",
    period: "7th – 11th Century CE",
    eraLabel: "Era II · Early Islamic Arrival",
    title: "Traders, Saints & Da'is on the Gujarat Coast",
    subtitle: "Peaceful Exchange & The Roots of the Bohra Community",
    summary:
      "Following the rise of Islam in the 7th century, Arab, Yemeni, and Persian merchant-scholars settled peacefully in Bharuch, Khambhat, Rander, and Anhilwad Patan under Gujarat's Chaulukya (Solanki) rulers.",
    details: [
      "Early Muslim communities took root through commerce, Sufi hospices, and Fatimid-era missionaries, attracting local Gujarati mercantile and agrarian castes who retained their Gujarati language and commercial customs.",
      "Arab geographers such as Al-Mas'udi (10th century) and Al-Idrisi (12th century) praised the religious tolerance and thriving mosques of Cambay and Patan.",
      "The term 'Bohra / Vohra' (from Gujarati vohorvu, 'to trade') became the enduring identifier for these Gujarati Muslim commercial and rural communities.",
    ],
    primarySourceContext:
      "Al-Mas'udi's Muruj al-Dhahab (c. 947 CE) and later inscriptions in Khambhat document flourishing, autonomous Muslim merchant settlements integrated into Gujarati civic life.",
    keyLocations: ["Khambhat", "Bharuch", "Anhilwad Patan", "Rander"],
    accent: "indigo",
    citationNums: [2, 3],
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Rani_ki_vav_02.jpg/960px-Rani_ki_vav_02.jpg",
    photoCaption: "Medieval heritage of Anhilwad Patan, North Gujarat",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "sultanate-transition",
    period: "14th – 16th Century CE",
    eraLabel: "Era III · The Pivotal Turning Point",
    title: "The Gujarat Sultanate & The Ja'fari Sunni Transition",
    subtitle: "Crystallization of the Sunni Bohra Identity (1538 CE)",
    summary:
      "Under the independent Gujarat Sultanate founded by Sultan Muzaffar Shah I and Sultan Ahmad Shah I, a decisive majority of Gujarati Bohras consolidated within Sunni Hanafi Islam—culminating in the 15th–16th century leadership of Jafar Patani and Syed Ja'far Ahmad Shirazi (1538 CE).",
    details: [
      "Historical chronicles highlight the pivotal role of Jafar Patani and Syed Ja'far Ahmad Shirazi (1538 CE) in guiding Patani, Charotar, Kadiwal, Bharuchi, and Surti Bohras into the Sunni Hanafi tradition—giving rise to the classical name 'Ja'fari Bohras'.",
      "Unlike the centralized Da'wat structure retained by Ismaili Bohras, Sunni Bohras organized into localized, self-governing village and urban jamaats anchored by neighborhood masjids and Hanafi scholarship.",
      "Indo-Islamic architecture flourished across Patan, Ahmedabad (Jama Masjid, Sidi Saiyyed Mosque), Bharuch, and Champaner.",
    ],
    primarySourceContext:
      "Mirat-i-Ahmadi (1761) and Prof. Satish C. Misra's Muslim Communities in Gujarat (1964) chronicle the Sultanate-era consolidation of Sunni Bohra (Ja'fari) settlements across Patan, Kadi, Charotar, Bharuch, and Surat.",
    keyLocations: ["Anhilwad Patan", "Ahmedabad", "Kadi", "Bharuch & Charotar"],
    accent: "terracotta",
    citationNums: [1, 3],
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Sidi_Saiyyed_Mosque%2C_Ahmedabad.jpg/960px-Sidi_Saiyyed_Mosque%2C_Ahmedabad.jpg",
    photoCaption: "Sidi Saiyyed Mosque (1573), Gujarat Sultanate architecture in Ahmedabad",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
  {
    id: "mughal-surat",
    period: "16th – 18th Century CE",
    eraLabel: "Era IV · The Golden Port Era",
    title: "Mughal Surat, Bab-ul-Makkah & Mulla Abdul Ghafur",
    subtitle: "The Gateway to the Hajj & Indian Ocean Maritime Supremacy",
    summary:
      "After Emperor Akbar annexed Gujarat in 1573, Surat rose as the wealthiest maritime port of the Mughal Empire and earned the honorific Bab-ul-Makkah—the Gateway to Makkah—for pilgrims sailing across the Arabian Sea.",
    details: [
      "Sunni Bohra shipowner Mulla Abdul Ghafur (d. 1718) commanded a private fleet of seventeen ocean-going vessels rivaling the European East India Companies.",
      "Patani Sunni Bohra jurist Qazi Abdul Wahhab (d. 1675) served as Chief Qazi (Qazi-ul-Quzat) of the Mughal Empire under Emperor Aurangzeb.",
      "Kadiwal and Ahmedabadi Sunni Vohras patronized the historic Pir Muhammad Shah shrine and manuscript library in Ahmedabad.",
    ],
    primarySourceContext:
      "Ashin Das Gupta's Indian Merchants and the Decline of Surat (1979) and Mughal port custom registers document Surti and Rander merchants operating vessels between Surat, Mocha, Jeddah, Bandar Abbas, and Malacca.",
    keyLocations: ["Surat", "Rander", "Bharuch", "Jeddah & Mocha"],
    accent: "brass",
    citationNums: [1, 4],
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg/1280px-Gezicht_op_de_haven_van_S%C5%ABrat_%28Gujar%C4%81t%29%2C_SK-A-4778.jpg",
    photoCaption: "17th-century view of the Port of Surat (Rijksmuseum, Amsterdam)",
    photoCredit: "Rijksmuseum / Wikimedia Commons",
    photoLicense: "CC0 Public Domain",
  },
  {
    id: "colonial-expansion",
    period: "19th – Early 20th Century",
    eraLabel: "Era V · Indian Ocean Expansion",
    title: "The Colonial Indian Ocean Diaspora",
    subtitle: "Passenger Merchants Across Africa, the Mascarenes & Burma",
    summary:
      "As British and French colonial maritime lanes linked India to Southern Africa, East Africa, the Mascarene Islands, Burma, and Malaya, pioneering Sunni Bohra 'passenger merchants' sailed on dhows and steamships to build trading houses and charitable waqfs abroad.",
    details: [
      "Burma (Myanmar): Surti and Randeria merchants built thriving textile and rice enterprises in Rangoon and Mandalay, endowing the landmark Surti Sunni Jamiah Mosque (1859), dispensaries, and schools.",
      "South Africa & Zimbabwe: From the 1870s–1890s, Surti and Bharuchi traders settled across Natal, the Transvaal, and Rhodesia—producing anti-apartheid leaders including Ahmed Kathrada, Dr. Yusuf Dadoo, Amina Cachalia, and Zainab Asvat.",
      "Mauritius & Réunion: Surti merchant philanthropists such as Ajum Goolam Hossen and the Zarab community of Réunion endowed Port Louis's Jummah Mosque and Saint-Denis's Masjid Noor-e-Islam (1905).",
    ],
    primarySourceContext:
      "The 1899 Gazetteer of the Bombay Presidency (Vol. IX) alongside early mosque trust deeds in Rangoon (1859), Durban (1881), and Saint-Denis (1905) trace the exact village origins of these pioneer families.",
    keyLocations: [
      "Rangoon (Yangon)",
      "Durban & Johannesburg",
      "Port Louis & Saint-Denis",
      "Zanzibar & Penang",
    ],
    accent: "indigo",
    citationNums: [2, 7],
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Noor-al-islam.jpg/960px-Noor-al-islam.jpg",
    photoCaption: "Masjid Noor-e-Islam (1905), built by Surti Sunni Bohras in Réunion",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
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
      "1947 Partition: Surti, Charotar, Patani, and Kathiawari Sunni Vohras relocated to Karachi and Hyderabad in Pakistan, founding the Charotar Muslim Anjuman, maternity hospitals, and schools.",
      "1962 Burma Nationalization: General Ne Win's sweeping nationalization displaced thousands of Burmese Sunni Bohra families, who rebuilt their lives in Pakistan, Gujarat, the UK, and Malaysia.",
      "1950s–1970s United Kingdom: Bharuchi and Surti pioneers built vibrant communities in Blackburn, Preston, Batley, Dewsbury, Bolton, Leicester, and London—establishing Darul Uloom Bury (1973) and Dewsbury Markaz.",
    ],
    primarySourceContext:
      "Oral histories recorded across Blackburn, Dewsbury, Karachi, and Yangon preserve the stories of families who carried village ledgers, nikahnamas, and recipes across three continents in a single lifetime.",
    keyLocations: [
      "Karachi",
      "Blackburn & Preston",
      "Batley & Dewsbury",
      "Leicester & London",
    ],
    accent: "terracotta",
    citationNums: [3, 6],
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/1c/Blackburn_Top_Lock%2C_Leeds_and_Liverpool_Canal_-_geograph.org.uk_-_624824.jpg",
    photoCaption: "Blackburn, Lancashire — hub of post-war UK Bharuchi & Surti settlement",
    photoCredit: "Dr Neil Clifton / Wikimedia Commons",
    photoLicense: "CC BY-SA 2.0",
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
      "New generations excel in infectious-disease research, medicine, law, entrepreneurship, public service, and international sport while maintaining ancestral village welfare trusts in Gujarat.",
      "The Arabian Gulf (Dubai, Sharjah, Muscat) has emerged as a modern crossroads reuniting diaspora branches from India, Pakistan, South Africa, and Europe.",
      "Multilingual identity—spanning Gujarati, Urdu, English, French, Afrikaans, Malay, and Burmese—remains a hallmark of Sunni Bohra global citizenship.",
    ],
    primarySourceContext:
      "Contemporary village heritage societies, digital archives, and international Sunni Bohra welfare trusts continue to bridge ancestral homelands with global diaspora youth.",
    keyLocations: [
      "Gujarat",
      "United Kingdom & North America",
      "South Africa",
      "Dubai & The Gulf",
    ],
    accent: "brass",
    citationNums: [7],
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/The_view_of_Dubai_Creek.jpg/960px-The_view_of_Dubai_Creek.jpg",
    photoCaption: "Dubai Creek — bridging centuries of Arabian Sea maritime heritage",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA",
  },
];
