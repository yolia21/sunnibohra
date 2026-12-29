export type NotableField =
  | "Anti-Apartheid & Activism"
  | "Politics & Public Service"
  | "Scholarship & Education"
  | "Business & Philanthropy"
  | "Arts & Literature";

export interface NotableFigure {
  id: string;
  name: string;
  lifespan: string;
  field: NotableField;
  region: string;
  ancestralOrigin: string;
  branch: string;
  roleTitle: string;
  biography: string;
  keyMilestones: string[];
  verificationStatus: "Verified Historical Record" | "Community Archive Verified";
  sourceCitation: string;
}

export const NOTABLE_FIELDS: NotableField[] = [
  "Anti-Apartheid & Activism",
  "Politics & Public Service",
  "Scholarship & Education",
  "Business & Philanthropy",
  "Arts & Literature",
];

export const NOTABLE_FIGURES: NotableFigure[] = [
  {
    id: "ahmed-kathrada",
    name: "Ahmed Kathrada",
    lifespan: "1929 – 2017",
    field: "Anti-Apartheid & Activism",
    region: "South Africa",
    ancestralOrigin: "Surat District, Gujarat (born Schweizer-Reneke, Transvaal)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Anti-Apartheid Leader, Rivonia Trialist & Parliamentary Counselor",
    biography:
      "Affectionately known as 'Uncle Kathy', Ahmed Kathrada was one of South Africa's most revered freedom fighters. Born into a Surti Sunni Bohra family in the Western Transvaal, he joined the anti-apartheid struggle as a teenager, stood trial alongside Nelson Mandela in the 1963–1964 Rivonia Trial, and spent 26 years imprisoned on Robben Island and Pollsmoor Prison.",
    keyMilestones: [
      "Organized the 1946 Passive Resistance Campaign and 1952 Defiance Campaign.",
      "Sentenced to life imprisonment at the Rivonia Trial (1964); released in October 1989.",
      "Served as Member of Parliament and Parliamentary Counselor to President Nelson Mandela (1994–1999).",
      "Founded the Ahmed Kathrada Foundation to promote non-racialism and civic justice.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Ahmed Kathrada, Memoirs (Zebra Press, 2004); South African History Online (SAHO); Nelson Mandela Foundation Archives.",
  },
  {
    id: "yusuf-dadoo",
    name: "Dr. Yusuf Dadoo",
    lifespan: "1909 – 1983",
    field: "Anti-Apartheid & Activism",
    region: "South Africa",
    ancestralOrigin: "Kholvad, Surat District, Gujarat (born Krugersdorp)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Physician, President of the South African Indian Congress & Anti-Apartheid Strategist",
    biography:
      "Born in Krugersdorp to a merchant family originally from Kholvad (Surat), Dr. Yusuf Dadoo trained in medicine in Edinburgh before returning to South Africa to champion unity between African, Indian, and Coloured liberation movements. Alongside Dr. A.B. Xuma and Dr. G.M. Naicker, he co-authored the historic 1947 'Doctors' Pact', laying the cornerstone of the Congress Alliance.",
    keyMilestones: [
      "Co-signed the landmark 1947 Xuma–Dadoo–Naicker 'Doctors' Pact' uniting anti-apartheid movements.",
      "Led the South African Indian Congress (SAIC) and co-organized the 1952 Defiance Campaign.",
      "Awarded the Isitwalandwe/Seaparankoe, the highest honor of the African National Congress (1955).",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "South African History Online (SAHO); Essop Pahad, 'The Development of Indian Political Movements in South Africa 1924–1946'; ANC Historical Archives.",
  },
  {
    id: "amina-cachalia",
    name: "Amina Cachalia",
    lifespan: "1930 – 2013",
    field: "Anti-Apartheid & Activism",
    region: "South Africa",
    ancestralOrigin: "Surat District, Gujarat (born Vereeniging, Transvaal)",
    branch: "Surti Sunni Bohras",
    roleTitle: "Anti-Apartheid Activist, Women's Rights Pioneer & Author",
    biography:
      "Born Amina Asvat into a prominent Gujarati Sunni Surti family in Vereeniging, Amina Cachalia dedicated her life to gender equality and the liberation of South Africa. Despite enduring fifteen years of banning orders under apartheid, she led the Federation of South African Women (FEDSAW), marched on the Union Buildings in 1956, and later served in South Africa's first democratic Parliament.",
    keyMilestones: [
      "Founding treasurer of the Federation of South African Women (FEDSAW) and key organizer of the 1956 Women's March.",
      "Awarded the Order of Luthuli in Bronze (2004) for her lifelong contribution to democracy and women's emancipation.",
      "Published her acclaimed memoir, When Hope and History Rhyme (2013).",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Amina Cachalia, When Hope and History Rhyme (Picador Africa, 2013); Presidency of the Republic of South Africa National Orders Citation.",
  },
  {
    id: "ahmad-patel",
    name: "Ahmad Patel",
    lifespan: "1949 – 2020",
    field: "Politics & Public Service",
    region: "India (Gujarat)",
    ancestralOrigin: "Piraman, Ankleshwar, Bharuch District, Gujarat",
    branch: "Bharuchi Sunni Bohras",
    roleTitle: "Eight-Term Member of Parliament & Senior National Political Strategist",
    biography:
      "Hailing from Piraman near Ankleshwar in Bharuch district, Ahmad Patel rose from grassroots municipal youth leadership to become one of modern India's most influential parliamentarians. Representing Gujarat across three terms in the Lok Sabha and five terms in the Rajya Sabha, he championed rural infrastructure, healthcare, and educational development in Bharuch while serving at the highest levels of national politics.",
    keyMilestones: [
      "Elected to the Lok Sabha from Bharuch in 1977 at age 28, becoming one of India's youngest MPs.",
      "Served eight total terms in the Indian Parliament (3 Lok Sabha, 5 Rajya Sabha).",
      "Spearheaded major hospital, water, and educational philanthropy initiatives across Bharuch district.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Parliament of India Biographical Portal (Rajya Sabha Archives); The Hindu & Indian Express Archival Obituaries (Nov 2020).",
  },
  {
    id: "moulana-yusuf-motala",
    name: "Moulana Yusuf Motala",
    lifespan: "1946 – 2019",
    field: "Scholarship & Education",
    region: "United Kingdom & India",
    ancestralOrigin: "Nani Naroli, Surat District, Gujarat",
    branch: "Surti Sunni Bohras",
    roleTitle: "Renowned Islamic Scholar & Founder of Darul Uloom Bury",
    biography:
      "Born in Nani Naroli in Surat district, Moulana Yusuf Motala was a visionary Sunni Hanafi scholar and Hadith specialist who transformed Islamic education in the Western world. In 1973, he founded Darul Uloom Al-Arabiyya Al-Islamiyya in Holcombe, Bury—the first major Islamic seminary in Europe—mentoring thousands of British-born scholars, imams, and community educators.",
    keyMilestones: [
      "Studied under Shaykh al-Hadith Moulana Muhammad Zakariyya Kandhlawi at Mazahir Uloom, Saharanpur.",
      "Founded Darul Uloom Bury (1973), followed by Jaamiatul Imaam Muhammad Zakaria and numerous UK institutions.",
      "Authored extensive works in Arabic, Urdu, and Gujarati on Hadith, spirituality, and Islamic pedagogy.",
    ],
    verificationStatus: "Verified Historical Record",
    sourceCitation:
      "Darul Uloom Bury Institutional Archives; BBC & British Muslim Heritage Biographical Profiles (Sept 2019).",
  },
  {
    id: "abdul-karim-randeria",
    name: "Haji Ismail & Surti Merchant Philanthropists of Rangoon",
    lifespan: "1850s – 1940s",
    field: "Business & Philanthropy",
    region: "Myanmar (Burma) & Gujarat",
    ancestralOrigin: "Rander & Surat, Gujarat",
    branch: "Surti Sunni Bohras",
    roleTitle: "Civic Endowers, Mosque Builders & Educational Patrons",
    biography:
      "A celebrated lineage of Surti and Randeria Sunni Bohra merchant families in colonial Rangoon who channeled profits from rice, timber, and textiles into enduring public endowments—including the Surti Sunni Jamiah Mosque (1859), free dispensaries, orphanages, and village schools back in Rander, Kholvad, and Kathor.",
    keyMilestones: [
      "Established the Surti Sunni Jamiah Mosque Trust on Mogul Street, Rangoon (1859).",
      "Funded public libraries, hospitals, and waterworks across both Burma and South Gujarat.",
      "Modeled the classic Sunni Bohra waqf tradition of cross-border civic philanthropy.",
    ],
    verificationStatus: "Community Archive Verified",
    sourceCitation:
      "Rangoon Gazetteer Historical Records; Surti Sunni Jamiah Mosque Trust Deed Archive (Yangon).",
  },
];
