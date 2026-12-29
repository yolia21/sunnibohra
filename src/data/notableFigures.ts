export type NotableField =
  | "Anti-Apartheid & Activism"
  | "Politics & Public Service"
  | "Scholarship & Education"
  | "Business & Philanthropy"
  | "Science & Medicine"
  | "Sports & Culture";

export type StandardRegion =
  | "Gujarat / India"
  | "South Africa"
  | "United Kingdom"
  | "Zimbabwe & Southern Africa"
  | "Mauritius & Réunion"
  | "Pakistan"
  | "Myanmar (Burma)"
  | "North America"
  | "The Gulf";

export interface NotableFigure {
  id: string;
  name: string;
  lifespan: string;
  field: NotableField;
  regions: StandardRegion[];
  ancestralOrigin: string;
  branch: string;
  roleTitle: string;
  biography: string;
  keyMilestones: string[];
  verificationStatus: "Verified Historical Record" | "Community Archive Verified";
  sourceCitation: string;
  photoUrl?: string;
  photoCredit?: string;
  photoLicense?: string;
  photoPosition?: string;
  monogram: string;
}

export const NOTABLE_FIELDS: NotableField[] = [
  "Anti-Apartheid & Activism",
  "Politics & Public Service",
  "Scholarship & Education",
  "Business & Philanthropy",
  "Science & Medicine",
  "Sports & Culture",
];

export const STANDARD_REGIONS: StandardRegion[] = [
  "Gujarat / India",
  "South Africa",
  "United Kingdom",
  "Zimbabwe & Southern Africa",
  "Mauritius & Réunion",
  "Pakistan",
  "Myanmar (Burma)",
  "North America",
  "The Gulf",
];

export const NOTABLE_FIGURES: NotableFigure[] = [
  {
    id: "qazi-abdul-wahhab",
    name: "Qazi Abdul Wahhab",
    lifespan: "d. 1675",
    field: "Politics & Public Service",
    regions: ["Gujarat / India"],
    ancestralOrigin: "Patan (Anhilwad Patan), North Gujarat",
    branch: "Patani Sunni Bohras (Ja'fari Bohras)",
    roleTitle: "Chief Qazi (Qazi-ul-Quzat) of the Mughal Empire",
    biography:
      "Born into a distinguished Patani Sunni Bohra scholarly family in North Gujarat, Qazi Abdul Wahhab rose to become the Chief Qazi (Supreme Judge) of the Mughal Empire under Emperor Aurangzeb. His career exemplified the high scholarly standing of Patani Ja'fari Bohras in the Mughal imperial judiciary.",
    keyMilestones: [
      "Served as Qazi of Patan before appointment as Chief Qazi of the Mughal Empire (1659–1675).",
      "Mentored a generation of Gujarati Hanafi jurists, including his son Qazi Shaikh-ul-Islam.",
      "Documented extensively in Ali Muhammad Khan's Persian chronicle Mirat-i-Ahmadi.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Ali Muhammad Khan, Mirat-i-Ahmadi (1761); Satish C. Misra, Muslim Communities in Gujarat (1964).",
    monogram: "QW",
  },
  {
    id: "mulla-abdul-ghafur",
    name: "Mulla Abdul Ghafur",
    lifespan: "d. 1718",
    field: "Business & Philanthropy",
    regions: ["Gujarat / India", "The Gulf"],
    ancestralOrigin: "Surat, South Gujarat",
    branch: "Surti Sunni Bohras",
    roleTitle: "Premier Maritime Merchant Prince of Mughal Surat",
    biography:
      "One of the wealthiest shipowners in 17th- and early-18th century Indian Ocean history, Mulla Abdul Ghafur was a Surti Sunni Bohra merchant whose private fleet of seventeen ocean-going vessels traded across Jeddah, Mocha, Bandar Abbas, and Southeast Asia—rivaling the combined European East India Companies in Surat.",
    keyMilestones: [
      "Owned and operated the largest private merchant fleet sailing out of Mughal Surat (Bab-ul-Makkah).",
      "Defended Gujarati merchant shipping rights against European piracy and colonial blockades.",
      "Endowed mosques, caravanserais, and civic works in Surat.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Ashin Das Gupta, Indian Merchants and the Decline of Surat, c. 1700–1750 (1979); Dutch VOC & English Factory Records.",
    monogram: "AG",
  },
  {
    id: "ahmed-kathrada",
    name: "Ahmed Kathrada",
    lifespan: "1929 – 2017",
    field: "Anti-Apartheid & Activism",
    regions: ["South Africa"],
    ancestralOrigin: "Kathor, Surat District, Gujarat (born Schweizer-Reneke)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Anti-Apartheid Leader, Rivonia Trialist & Parliamentary Counselor",
    biography:
      "Affectionately known as 'Uncle Kathy', Ahmed Kathrada was one of South Africa's most revered freedom fighters. Born into a Surti Sunni Bohra family in the Western Transvaal, he stood trial alongside Nelson Mandela in the 1963–1964 Rivonia Trial and spent 26 years imprisoned on Robben Island and Pollsmoor Prison.",
    keyMilestones: [
      "Organized the 1946 Passive Resistance Campaign and 1952 Defiance Campaign.",
      "Sentenced to life imprisonment at the Rivonia Trial (1964); released October 1989.",
      "Served as Member of Parliament and Parliamentary Counselor to President Nelson Mandela (1994–1999).",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Ahmed Kathrada, Memoirs (Zebra Press, 2004); Nelson Mandela Foundation Archives.",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/a/a8/Kathrada_coons_crop.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "Public Domain",
    monogram: "AK",
  },
  {
    id: "yusuf-dadoo",
    name: "Dr. Yusuf Dadoo",
    lifespan: "1909 – 1983",
    field: "Anti-Apartheid & Activism",
    regions: ["South Africa"],
    ancestralOrigin: "Kholvad, Surat District, Gujarat (born Krugersdorp)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Physician & President of the South African Indian Congress",
    biography:
      "Born in Krugersdorp to a merchant family from Kholvad (Surat), Dr. Yusuf Dadoo trained in medicine in Edinburgh before championing unity across South Africa's liberation movements. Alongside Dr. A.B. Xuma and Dr. G.M. Naicker, he co-authored the historic 1947 'Doctors' Pact'.",
    keyMilestones: [
      "Co-signed the landmark 1947 Xuma–Dadoo–Naicker 'Doctors' Pact' uniting anti-apartheid movements.",
      "Led the South African Indian Congress (SAIC) and co-organized the 1952 Defiance Campaign.",
      "Awarded the Isitwalandwe/Seaparankoe, the highest honor of the ANC (1955).",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "South African History Online (SAHO); ANC Historical Archives.",
    photoUrl: "/images/notable/yusuf-dadoo.jpg",
    photoCredit: "Archival portrait via South African History Online",
    photoLicense: "Archival Portrait",
    monogram: "YD",
  },
  {
    id: "amina-cachalia",
    name: "Amina Cachalia",
    lifespan: "1930 – 2013",
    field: "Anti-Apartheid & Activism",
    regions: ["South Africa"],
    ancestralOrigin: "Surat District, Gujarat (born Vereeniging, Transvaal)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Anti-Apartheid Activist, Women's Rights Pioneer & Author",
    biography:
      "Born Amina Asvat into a prominent Gujarati Sunni Surti family in Vereeniging, Amina Cachalia dedicated her life to gender equality and non-racial democracy. Despite enduring fifteen years of banning orders under apartheid, she led the Federation of South African Women (FEDSAW) and marched on the Union Buildings in 1956.",
    keyMilestones: [
      "Founding treasurer of FEDSAW and key organizer of the historic 1956 Women's March.",
      "Awarded the Order of Luthuli in Bronze (2004) for lifelong service to democracy.",
      "Author of the acclaimed memoir When Hope and History Rhyme (2013).",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Amina Cachalia, When Hope and History Rhyme (Picador Africa, 2013); Presidency of South Africa.",
    photoUrl: "/images/notable/amina-cachalia.jpg",
    photoCredit: "Archival portrait via South African History Online",
    photoLicense: "Archival Portrait",
    monogram: "AC",
  },
  {
    id: "ahmed-timol",
    name: "Ahmed Timol",
    lifespan: "1941 – 1971",
    field: "Anti-Apartheid & Activism",
    regions: ["South Africa"],
    ancestralOrigin: "Surat District, Gujarat (born Breyten, Transvaal)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Educator, Anti-Apartheid Underground Organizer & Martyr",
    biography:
      "A dedicated schoolteacher from a Surti Sunni Bohra family in Roodepoort, Ahmed Timol worked clandestinely for the banned liberation movement before being detained by apartheid Security Branch police in October 1971. His death in custody at John Vorster Square became a watershed symbol of resistance; a historic 2017 judicial inquest formally overturned the apartheid cover-up.",
    keyMilestones: [
      "Taught at Roodepoort Indian School while building underground anti-apartheid networks.",
      "Posthumously honored as a martyr of South Africa's liberation struggle.",
      "2017 North Gauteng High Court reopened inquest ruled his death murder by Security Branch officers.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Imtiaz Cajee, Timol: A Quest for Justice (STE Publishers, 2005); South African High Court Inquest Ruling (2017).",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3c/Ahmed_Timol.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA 4.0",
    monogram: "AT",
  },
  {
    id: "zainab-asvat",
    name: "Dr. Zainab Asvat",
    lifespan: "1920 – 2013",
    field: "Anti-Apartheid & Activism",
    regions: ["South Africa", "United Kingdom"],
    ancestralOrigin: "Surat District, Gujarat (born Vereeniging, South Africa)",
    branch: "Surti Sunni Bohras",
    roleTitle: "First Muslim Woman Physician in Transvaal & Passive Resistance Pioneer",
    biography:
      "Sister of Amina Cachalia and daughter of Surti merchant Ebrahim Asvat, Zainab Asvat paused her medical studies at the University of the Witwatersrand in 1946 to lead women volunteers in the Passive Resistance Campaign in Durban—becoming one of the earliest women political prisoners of the anti-apartheid movement before later practicing medicine in London.",
    keyMilestones: [
      "Led women resisters at the 1946 'Ghetto Act' Passive Resistance encampment in Durban.",
      "Among the first South African Indian Muslim women to qualify as a medical doctor.",
      "Continued anti-apartheid advocacy and medical service in exile in London.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "South African History Online (SAHO); Transvaal Indian Congress Historical Records.",
    photoUrl: "/images/notable/zainab-asvat.jpg",
    photoCredit: "Archival portrait via South African History Online",
    photoLicense: "Archival Portrait",
    monogram: "ZA",
  },
  {
    id: "ahmed-deedat",
    name: "Ahmed Deedat",
    lifespan: "1918 – 2005",
    field: "Scholarship & Education",
    regions: ["South Africa", "Gujarat / India"],
    ancestralOrigin: "Tadkeshwar, Surat District, Gujarat",
    branch: "Surti Sunni Bohras",
    roleTitle: "Renowned Islamic Orator, Author & Founder of IPCI",
    biography:
      "Born in the historic Surti Sunni Bohra village of Tadkeshwar in Surat district, Ahmed Deedat emigrated to South Africa as a boy to join his father. Self-taught in comparative religion, he founded the Islamic Propagation Centre International (IPCI) in Durban and became one of the 20th century's most widely heard Muslim public speakers worldwide.",
    keyMilestones: [
      "Founded the Islamic Propagation Centre International (IPCI) in Durban (1957).",
      "Awarded the prestigious King Faisal International Prize for Service to Islam (1986).",
      "Authored widely translated booklets on comparative theology and lectured across five continents.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "King Faisal Prize Laureate Archive (1986); Goolam Vahed, Ahmed Deedat: The Man and His Mission (2013).",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/e/e4/AhmedDeedat%28Image%29.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA 4.0",
    monogram: "AD",
  },
  {
    id: "mufti-menk",
    name: "Mufti Ismail ibn Musa Menk",
    lifespan: "b. 1975",
    field: "Scholarship & Education",
    regions: ["Zimbabwe & Southern Africa"],
    ancestralOrigin: "Bharuch / Surat Heritage (born Harare, Zimbabwe)",
    branch: "Bharuchi & Surti Sunni Bohras",
    roleTitle: "Grand Mufti of Zimbabwe & Global Islamic Scholar",
    biography:
      "Born in Harare into a Gujarati Sunni Bohra scholarly family, Mufti Ismail Menk completed his classical Islamic jurisprudence training in Madinah and Gujarat (Darul Uloom Kantharia, Bharuch). Widely recognized for his compassionate, accessible global lectures, he has been consistently named among The Muslim 500's most influential Muslims worldwide.",
    keyMilestones: [
      "Studied Sharia at the Islamic University of Madinah and specialized in Ifta at Darul Uloom Kantharia, Bharuch.",
      "Serves as Director of the Fatwa Department of the Council of Islamic Scholars of Zimbabwe.",
      "Reaches tens of millions globally through educational lectures on ethics, tolerance, and faith.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "The Muslim 500 (Royal Islamic Strategic Studies Centre); Darul Uloom Kantharia Alumni Records.",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ismail_ibn_Musa_Menks_talk_at_Kerala_State_Business_Excellence_Awards_2015.jpg/960px-Ismail_ibn_Musa_Menks_talk_at_Kerala_State_Business_Excellence_Awards_2015.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA 4.0",
    monogram: "MM",
  },
  {
    id: "moulana-yusuf-motala",
    name: "Moulana Yusuf Motala",
    lifespan: "1946 – 2019",
    field: "Scholarship & Education",
    regions: ["United Kingdom", "Gujarat / India"],
    ancestralOrigin: "Nani Naroli, Surat District, Gujarat",
    branch: "Surti Sunni Bohras",
    roleTitle: "Hadith Scholar & Founder of Darul Uloom Bury",
    biography:
      "Born in Nani Naroli in Surat district, Moulana Yusuf Motala was a visionary Sunni Hanafi scholar who established Darul Uloom Al-Arabiyya Al-Islamiyya in Holcombe, Bury in 1973—the first major Islamic seminary in Europe—mentoring thousands of British-born scholars and community educators.",
    keyMilestones: [
      "Studied Hadith under Shaykh al-Hadith Moulana Muhammad Zakariyya Kandhlawi.",
      "Founded Darul Uloom Bury (1973) and Jaamiatul Imaam Muhammad Zakaria in the UK.",
      "Authored extensive scholarship in Arabic, Urdu, and Gujarati.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Darul Uloom Bury Institutional Archives; British Muslim Heritage Biographical Profiles (2019).",
    photoUrl: "/images/notable/yusuf-motala.jpg",
    photoCredit: "Archival portrait via Darul Uloom Bury Archive",
    photoLicense: "Archival Portrait",
    monogram: "YM",
  },
  {
    id: "hafiz-patel",
    name: "Hafiz Muhammad Patel",
    lifespan: "1926 – 2016",
    field: "Scholarship & Education",
    regions: ["United Kingdom", "Gujarat / India"],
    ancestralOrigin: "Bharuch District, Gujarat",
    branch: "Bharuchi Sunni Bohras / Bharuchi Vahora Patels",
    roleTitle: "Founding Leader of the Dewsbury Markaz & UK Community Elder",
    biography:
      "Arriving in Yorkshire from Bharuch district in the 1950s, Hafiz Patel helped build the institutional foundations of British Sunni Muslim life in Dewsbury and Batley. Known for his quiet humility and civic bridge-building, he guided the establishment of the Dewsbury Markaz and Islamic educational institutions across Europe.",
    keyMilestones: [
      "Spearheaded the founding of the Dewsbury Markaz (Markazi Masjid, est. 1978–1982).",
      "Mentored generations of British Gujarati Muslim families across Yorkshire and Lancashire.",
      "Remembered for fostering peaceful interfaith dialogue and community welfare in West Yorkshire.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "BBC News Yorkshire Obituary (Feb 2016); British Muslim History & Dewsbury Markaz Records.",
    photoUrl: "/images/notable/hafiz-patel.jpg",
    photoCredit: "Archival portrait via Dewsbury Markaz Community Archive",
    photoLicense: "Archival Portrait",
    monogram: "HP",
  },
  {
    id: "maulana-vastanvi",
    name: "Maulana Ghulam Mohammad Vastanvi",
    lifespan: "1950 – 2025",
    field: "Scholarship & Education",
    regions: ["Gujarat / India"],
    ancestralOrigin: "Kosadi / Vastan, Surat District, Gujarat",
    branch: "Surti Sunni Bohras",
    roleTitle: "Educator, Institution Builder & Former Vice-Chancellor of Darul Uloom Deoband",
    biography:
      "A pioneering Gujarati Sunni Bohra educationist from Surat district, Maulana Ghulam Mohammad Vastanvi founded Jamia Islamia Ishaatul Uloom in Akkalkuwa (Maharashtra)—integrating classical Islamic scholarship with accredited medical, engineering, pharmacy, and polytechnic colleges—and served as Vice-Chancellor of Darul Uloom Deoband in 2011.",
    keyMilestones: [
      "Founded Jamia Islamia Ishaatul Uloom (1979), expanding it into one of India's largest modern-plus-traditional educational campuses.",
      "Elected Mohtamim (Vice-Chancellor) of Darul Uloom Deoband (2011).",
      "Championed minority higher education in medicine, engineering, and vocational sciences across Gujarat and Maharashtra.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Jamia Islamia Ishaatul Uloom Institutional Records; The Indian Express & The Hindu Archival Coverage.",
    photoUrl: "/images/notable/ghulam-mohammad-vastanvi.jpg",
    photoCredit: "Archival portrait via Jamia Islamia Ishaatul Uloom",
    photoLicense: "Archival Portrait",
    monogram: "GV",
  },
  {
    id: "ahmad-patel",
    name: "Ahmad Patel",
    lifespan: "1949 – 2020",
    field: "Politics & Public Service",
    regions: ["Gujarat / India"],
    ancestralOrigin: "Piraman, Ankleshwar, Bharuch District, Gujarat",
    branch: "Bharuchi Sunni Bohras / Bharuchi Vahora Patels",
    roleTitle: "Eight-Term Member of Parliament & Senior National Political Strategist",
    biography:
      "Hailing from Piraman near Ankleshwar in Bharuch district, Ahmad Patel rose from grassroots municipal youth leadership to become one of modern India's most influential parliamentarians, serving eight terms across the Lok Sabha and Rajya Sabha while spearheading hospitals and rural infrastructure across Bharuch.",
    keyMilestones: [
      "Elected to the Lok Sabha from Bharuch in 1977 at age 28, among India's youngest MPs.",
      "Served eight parliamentary terms (3 Lok Sabha, 5 Rajya Sabha).",
      "Founded major healthcare and water initiatives across Bharuch district.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Parliament of India Biographical Portal (Rajya Sabha Archives); The Hindu Archival Obituary (Nov 2020).",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/c/cf/Shri_Ahmed_Patel.jpg",
    photoCredit: "Press Information Bureau / Wikimedia Commons",
    photoLicense: "GODL-India",
    monogram: "AP",
  },
  {
    id: "mohsin-zuber-issa",
    name: "Mohsin & Zuber Issa",
    lifespan: "b. 1971 & 1972",
    field: "Business & Philanthropy",
    regions: ["United Kingdom"],
    ancestralOrigin: "Bharuch, Gujarat (born Blackburn, Lancashire, UK)",
    branch: "Bharuchi Sunni Bohras / Bharuchi Vahora Patels",
    roleTitle: "British Entrepreneurs, Co-Founders of EG Group & Philanthropists",
    biography:
      "Sons of Bharuchi Gujarati textile-mill pioneers who settled in Blackburn in the 1960s, Mohsin and Zuber Issa grew a single petrol forecourt in Bury into the global retail conglomerate EG Group and led the landmark acquisition of UK supermarket chain Asda—while funding hospitals, food banks, and community centers through the Issa Foundation.",
    keyMilestones: [
      "Co-founded Euro Garages (EG Group) in 2001, expanding across Europe, the US, and Australia.",
      "Appointed Commanders of the Order of the British Empire (CBE) in 2020 for services to business and charity.",
      "Established the Issa Foundation supporting healthcare and education in the UK and Gujarat.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "UK Cabinet Office Birthday Honours List (2020); Financial Times & BBC Business Profiles.",
    photoUrl: "/images/notable/mohsin-zuber-issa.jpg",
    photoCredit: "Archival portrait via Issa Foundation / Press Archive",
    photoLicense: "Archival Portrait",
    monogram: "MI",
  },
  {
    id: "alimuddin-zumla",
    name: "Prof. Sir Alimuddin Zumla",
    lifespan: "b. 1955",
    field: "Science & Medicine",
    regions: ["United Kingdom", "Zimbabwe & Southern Africa"],
    ancestralOrigin: "Gujarati Sunni Bohra Heritage (born Chipata, Zambia)",
    branch: "Surti & Bharuchi Sunni Bohras",
    roleTitle: "Professor of Infectious Diseases & International Health (UCL)",
    biography:
      "Born in Zambia to a Southern African Gujarati Sunni Bohra family, Professor Sir Alimuddin Zumla is one of the world's foremost infectious-disease clinicians and researchers at University College London (UCL). Knighted for services to global public health, he has published over 900 peer-reviewed papers combating tuberculosis, HIV, and emerging respiratory epidemics.",
    keyMilestones: [
      "Knighted by Queen Elizabeth II (2017) for extraordinary services to public health and infectious disease research.",
      "Awarded the Order of the Grand Commander of Distinguished Services (Zambia) and the prestigious Mahathir Science Award.",
      "Co-founded global North–South African-European clinical research partnerships.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "University College London (UCL) Faculty Profile; The Lancet & UK Honours Gazette (2017).",
    photoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b5/Prof_Alimuddin_Zumla_2.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA 3.0",
    photoPosition: "object-center",
    monogram: "AZ",
  },
  {
    id: "ajum-goolam-hossen",
    name: "Ajum Goolam Hossen",
    lifespan: "19th – Early 20th Century",
    field: "Business & Philanthropy",
    regions: ["Mauritius & Réunion"],
    ancestralOrigin: "Surat District, Gujarat (settled Port Louis, Mauritius)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Pioneering Surti Merchant & Civic Philanthropist of Mauritius",
    biography:
      "One of the most prominent 19th-century Surti Sunni Bohra merchants of Port Louis, Ajum Goolam Hossen built a thriving maritime import-export firm trading rice, textiles, and spices across the Indian Ocean and generously endowed religious, charitable, and educational institutions across Mauritius.",
    keyMilestones: [
      "Established Ajum Goolam Hossen & Co., a leading Port Louis Indian Ocean trading house.",
      "Major patron of Port Louis's historic Jummah Mosque and charitable relief funds.",
      "Helped anchor the enduring Surti Sunni Bohra presence in Mauritius and Réunion.",
    ],
    verificationStatus: "Community Archive Verified",
    sourceCitation:
      "Mauritius National Archives Mercantile Directories (1880s–1910s); Emrith, History of the Muslims in Mauritius.",
    photoUrl: "/images/notable/ajum-goolam-hossen.jpg",
    photoCredit: "Archival portrait via Mauritius Heritage Archive",
    photoLicense: "Archival Portrait",
    monogram: "AH",
  },
  {
    id: "ibrahim-atchia",
    name: "Major Ibrahim Atchia",
    lifespan: "1894 – 1978",
    field: "Politics & Public Service",
    regions: ["Mauritius & Réunion"],
    ancestralOrigin: "Surti Heritage (Mauritius)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Mauritian Civic Leader, Industrialist & Philanthropist",
    biography:
      "A celebrated figure in Mauritian civic and community history from the Surti Sunni Bohra Atchia lineage, Major Ibrahim Atchia championed public welfare, education, and inter-communal harmony in Port Louis and Rose-Hill while supporting historic Muslim endowments across the island.",
    keyMilestones: [
      "Served in Mauritian civic and public life while modernizing family enterprise.",
      "Supported scholarships, orphanages, and mosque restorations across Mauritius.",
      "Honored in Mauritian community histories for decades of public philanthropy.",
    ],
    verificationStatus: "Community Archive Verified",
    sourceCitation:
      "Moomtaz Emrith, History of the Muslims in Mauritius (1994); Mauritian Civic Heritage Archives.",
    photoUrl: "/images/notable/ibrahim-atchia.jpg",
    photoCredit: "Archival portrait via Mauritius Civic Heritage Archive",
    photoLicense: "Archival Portrait",
    monogram: "IA",
  },
  {
    id: "hashim-amla",
    name: "Hashim Amla",
    lifespan: "b. 1983",
    field: "Sports & Culture",
    regions: ["South Africa"],
    ancestralOrigin: "Surat District, Gujarat (born Durban, South Africa)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Former South African Test Cricket Captain & World-Record Batsman",
    biography:
      "Born in Durban into a Surti Sunni Bohra family, Hashim Amla became one of cricket's modern greats and South Africa's first Test captain of Indian descent. Celebrated equally for his wristy classical batting—including South Africa's first Test triple century (311*)—and his principled humility on and off the field.",
    keyMilestones: [
      "Scored 311* against England at The Oval (2012), South Africa's first-ever Test triple century.",
      "Captained the South African Test cricket team (2014–2016) and amassed over 18,000 international runs.",
      "Widely admired global ambassador for sportsmanship and faith-based integrity.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "ESPNcricinfo Official Career Archive; Cricket South Africa Hall of Fame Profiles.",
    photoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Hashim_Amla.jpg/960px-Hashim_Amla.jpg",
    photoCredit: "Wikimedia Commons",
    photoLicense: "CC BY-SA 4.0",
    monogram: "HA",
  },
];
