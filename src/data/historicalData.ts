export interface NarrativeEra {
  id: string;
  title: string;
  urduTitle: string;
  subtitle: string;
  period: string;
  content: string[];
  keyFigures: string[];
  placeholderText: string;
  placeholderCaption: string;
}

export interface MigrationStep {
  step: number;
  location: string;
  arabicName: string;
  title: string;
  description: string;
}

export interface ShajaraBranchNode {
  id: string;
  name: string;
  urduName?: string;
  dates?: string;
  title?: string;
  spouse?: string;
  note?: string;
  details: string;
  subGroupLabel?: string;
  children?: ShajaraBranchNode[];
}

export interface ShajaraTrunkNode {
  id: string;
  generation: number;
  name: string;
  urduName?: string;
  dates?: string;
  title?: string;
  details: string;
  eraStart?: {
    id: string;
    label: string;
    urduLabel: string;
    period: string;
  };
  branchSectionTitle?: string;
  branches?: ShajaraBranchNode[];
}

export interface ArchivalSource {
  id: string;
  title: string;
  author: string;
  publication: string;
}

export const narrativesData: NarrativeEra[] = [
  {
    id: "era-1",
    title: "Origins, Early Saints, and the Migration from Madinah",
    urduTitle: "ہجرتِ مدینہ اور اولیاءِ کرام",
    subtitle: "Roots in the Ahl al-Bayt and the journey through Bukhara and Lahore",
    period: "Early Islamic Era to Medieval Period",
    content: [
      "The lineage of the Faridpur Syeds traces directly to the Holy Prophet Muhammad ﷺ through his daughter Bibi Fatima al-Zahra and Imam Ali ibn Abi Talib, continuing through Imam Hussein, Imam Ali Zain-ul-Abidin, and Imam Muhammad al-Baqir.",
      "As descendants of the Ahl al-Bayt (آلِ بیت), successive generations carried a dual legacy of Islamic scholarship and spiritual devotion across Baghdad and Central Asia before arriving in the Indian subcontinent.",
      "Among the towering spiritual anchors of this era was Syed Uthman Sher Sawaar, a distinguished Khalifah of Hazrat Baba Fariduddin Ganjshakar whose resting place lies in the mosque of Hazrat Nizamuddin Auliya in Delhi. His son, Syed Muhammad Yusuf Burqa-Posh, migrated from Madinah through Bukhara (Uzbekistan) and Lahore into India, establishing the family's spiritual presence in the subcontinent."
    ],
    keyFigures: [
      "Imam Ali Zain-ul-Abidin",
      "Imam Muhammad al-Baqir",
      "Syed Uthman Sher Sawaar",
      "Syed Muhammad Yusuf Burqa-Posh"
    ],
    placeholderText: "Architectural Painting of Al-Masjid an-Nabawi",
    placeholderCaption:
      "A classic hand-painted architectural layout of Al-Masjid an-Nabawi (The Prophet's Mosque) in Al-Madinah al-Munawwarah, detailing the historic Green Dome, outer minarets, and open courtyards with date palms."
  },
  {
    id: "era-2",
    title: "Scholarly Authority in Delhi & Jaunpur",
    urduTitle: "دہلی اور جونپور میں علمی و قاضیانہ خدمات",
    subtitle: "Administering justice as Qazi of Delhi and Qazi of Jaunpur",
    period: "Mughal Era",
    content: [
      "Settling in the imperial heartland of northern India, the family's mastery of Islamic jurisprudence (Fiqh) and theology earned them high judicial office and lasting scholarly renown.",
      "Syed Abdul Raheem Mufti served with distinction as Qazi of Delhi and later as Qazi of Jaunpur—the celebrated center of Islamic learning known as Shiraz-e-Hind. His legal judgments and scholarly rulings carried immense authority across both courts.",
      "Honored for his piety and devotion alongside his judicial career, Syed Abdul Raheem Mufti's final resting place is in Ajmer Sharif. His descendants maintained close ties with the Mughal administration before moving eastward into Bihar."
    ],
    keyFigures: [
      "Syed Abdul Raheem Mufti",
      "Syed Muhammad Qasim",
      "Syed Abdul Rahman",
      "Syed Ashiq Ali"
    ],
    placeholderText: "Mughal Royal Court Painting",
    placeholderCaption:
      "A traditional Mughal miniature painting depicting the Emperor holding audience (Darbar) under an ornate golden canopy, surrounded by imperial advisors, guards, and courtiers in traditional attire."
  },
  {
    id: "era-3",
    title: "Settlement in Bihar and the Founding of Faridpur",
    urduTitle: "بہار میں سکونت اور فرید پور کا قیام",
    subtitle: "The Farman-e-Shahi Jagir and the ancestral seat near Jehanabad",
    period: "Late 17th – 18th Century",
    content: [
      "The family's roots in Bihar began with Syed Muhammad Farid and his son Syed Muhammad Ibrahim, a respected Mughal court advisor—both of whom rest in Faridpur.",
      "Syed Muhammad Dawood elevated the family's standing when he supplied a contingent of 20,000 soldiers to Mughal Prince Sikandar Bakht (son of Shah Alam I) in battle. In recognition of this decisive military and loyal service, he was awarded a royal Farman-e-Shahi granting a Jagir near Jehanabad.",
      "Honoring his forefather, Syed Muhammad Dawood named the estate Faridpur after Syed Muhammad Farid. The Jagir flourished as the ancestral seat of the family; Syed Muhammad Dawood's mazar stands near Kandoli village, 8 km west of Jehanabad."
    ],
    keyFigures: [
      "Syed Muhammad Farid",
      "Syed Muhammad Ibrahim",
      "Syed Muhammad Dawood",
      "Syed Muhammad Ishaq Faridpuri"
    ],
    placeholderText: "Mughal Imperial Farman-e-Shahi",
    placeholderCaption:
      "An authentic historical Mughal Imperial Farman (royal decree) scroll from the 18th century, featuring elegant Persian Nastaliq calligraphy, imperial medallion seals, and official stamps."
  },
  {
    id: "era-4",
    title: "The 19th Century & Haji Syed Muhammad Shubrati",
    urduTitle: "انیسویں صدی اور حاجی سید محمد شہبراتی",
    subtitle: "Enterprise, the 1857 uprising, Makkah exile, and civic legacy (c. 1800–1885)",
    period: "19th Century (c. 1800–1885)",
    content: [
      "Orphaned at the age of three following the death of his father Syed Mir Amjad Ali, Syed Mir Majid Ali—universally revered as Haji Syed Muhammad Shubrati (c. 1800–1885)—rose from a modest 7-rupee shop to build a formidable Patna–Calcutta trading enterprise.",
      "In 1856, anticipating British scrutiny ahead of the coming upheaval, he concealed his weapons inventory inside a secret basement warehouse and revealed its hidden passage to the freedom fighters of Patna and Sadiqpur for the 1857 uprising before departing for Hajj via Chittagong.",
      "During his long exile and spiritual retreat, he performed Hajj twice and built a Ribat (guesthouse for pilgrims) in Makkah. Upon returning to Patna City, he pioneered kerosene lamp manufacturing—supplying streetlights to the Patna Municipality—and constructed the historic three-domed mosque and family graveyard in Khwaja Kalan, Patna City (1261 AH)."
    ],
    keyFigures: [
      "Haji Syed Muhammad Shubrati (c. 1800–1885)",
      "Haji Syed Mir Muhammad Makki",
      "Haji Syed Abdul Latif",
      "Haji Syed Abdul Majeed"
    ],
    placeholderText: "1857 Indian Rebellion Engraving",
    placeholderCaption:
      "A 19th-century historical wood engraving depicting Indian freedom fighters (sepoys) in close-combat with British forces defending fortifications during the 1857 uprising."
  }
];

export const migrationSteps: MigrationStep[] = [
  {
    step: 1,
    location: "Al-Madinah al-Munawwarah",
    arabicName: "المدينة المنورة",
    title: "Origin: The Radiant City",
    description:
      "The spiritual cradle of the lineage in the Hijaz, tracing directly to the Holy Prophet ﷺ through Imam Ali, Bibi Fatima al-Zahra, Imam Hussein, Imam Ali Zain-ul-Abidin, and Imam Muhammad al-Baqir."
  },
  {
    step: 2,
    location: "Baghdad",
    arabicName: "بغداد",
    title: "Waypoint: Center of Islamic Scholarship",
    description:
      "Generations of early ancestors settled in Baghdad, the intellectual and theological capital of the Islamic world, mastering jurisprudence and spiritual sciences."
  },
  {
    step: 3,
    location: "Bukhara, Uzbekistan",
    arabicName: "بخارا، أوزبكستان",
    title: "Waypoint: Overland Transit Route",
    description:
      "Overland migration route from Madinah through Bukhara (Uzbekistan) and Transoxiana traversed by Syed Muhammad Yusuf Burqa-Posh and his forebears en route to India."
  },
  {
    step: 4,
    location: "Lahore",
    arabicName: "لاہور",
    title: "Waypoint: Early Subcontinent Entry",
    description:
      "The historic northern gateway through which Syed Muhammad Yusuf Burqa-Posh entered India, linking Central Asian scholarship with the spiritual traditions of the subcontinent."
  },
  {
    step: 5,
    location: "Delhi, India",
    arabicName: "دہلی",
    title: "Waypoint: Seat of Judicial & Spiritual Authority",
    description:
      "Home to Syed Uthman Sher Sawaar (Khalifah of Baba Fariduddin Ganjshakar, resting in Hazrat Nizamuddin Auliya's mosque) and Syed Abdul Raheem Mufti, who served as Qazi of Delhi."
  },
  {
    step: 6,
    location: "Jaunpur",
    arabicName: "جونپور",
    title: "Waypoint: Pre-Bihar Judicial Seat",
    description:
      "Celebrated as Shiraz-e-Hind, where Syed Abdul Raheem Mufti later served as Qazi of Jaunpur before his final resting place in Ajmer Sharif."
  },
  {
    step: 7,
    location: "Faridpur, Jehanabad, Bihar",
    arabicName: "فریدپور، جہان آباد، بہار",
    title: "Destination: The Ancestral Estate & Royal Jagir",
    description:
      "Granted via Farman-e-Shahi to Syed Muhammad Dawood after supplying 20,000 soldiers to Prince Sikandar Bakht (son of Shah Alam I), named after Syed Muhammad Farid. Dawood's mazar lies near Kandoli village, 8 km west of Jehanabad."
  },
  {
    step: 8,
    location: "Makkah al-Mukarramah",
    arabicName: "مكة المكرمة",
    title: "Exile: Haji Shubrati's Pilgrimage & Retreat",
    description:
      "After secretly arming the freedom fighters of Patna and Sadiqpur in 1856–57, Haji Syed Muhammad Shubrati departed via Chittagong, performed Hajj twice, and built a Ribat (guesthouse) in Makkah."
  },
  {
    step: 9,
    location: "Sadar Gali, Patna / Faridpur",
    arabicName: "صدر گلی، پٹنہ / فریدپور",
    title: "Return: Continuation of the Legacy",
    description:
      "Return to Patna City and Faridpur, where Haji Shubrati pioneered kerosene streetlight manufacturing for Patna Municipality and built the 3-domed mosque and family graveyard in Khwaja Kalan (1261 AH)."
  }
];

/**
 * Verified 34-generation direct trunk (Imam Ali & Bibi Fatima -> Syed Muhammad Ishaq Faridpuri)
 * continuing through the historical patriarchs (Gens 35-38) and strictly deceased historical branches.
 * Source: "Yaad-e-Raftegaan aur Faridul Ansaab" (2026) & classical ansab works.
 */
export const shajaraTrunk: ShajaraTrunkNode[] = [
  // ERA 1: THE IMAMS OF AHL AL-BAYT (Gens 1-4)
  {
    id: "gen-1-imam-ali",
    generation: 1,
    name: "Imam Ali ibn Abi Talib & Bibi Fatima al-Zahra",
    urduName: "امام علی ابن ابی طالب و بی بی فاطمہ الزہراء",
    title: "Amir al-Mu'minin & Sayyidat Nisa al-Alamin",
    details:
      "Cousin and son-in-law of the Holy Prophet Muhammad ﷺ, and the beloved daughter of the Prophet ﷺ. Through their blessed union the noble lineage of the Ahl al-Bayt (آلِ بیت) endures.",
    eraStart: {
      id: "era-imams",
      label: "The Ahl al-Bayt & Holy Imams",
      urduLabel: "آلِ بیت اور ائمہ کرام",
      period: "7th – 8th Century"
    }
  },
  {
    id: "gen-2-imam-hussein",
    generation: 2,
    name: "Imam Hussein",
    urduName: "امام حسین علیہ السلام",
    dates: "d. 680 CE (61 AH)",
    title: "Sayyid al-Shuhada",
    details:
      "Grandson of the Holy Prophet Muhammad ﷺ and martyr of Karbala, whose stand for truth and justice became an eternal spiritual compass for his descendants."
  },
  {
    id: "gen-3-imam-zain-ul-abidin",
    generation: 3,
    name: "Imam Ali Zain-ul-Abidin",
    urduName: "امام علی زین العابدین",
    dates: "d. 713 CE (95 AH)",
    title: "Al-Sajjad",
    details:
      "Fourth Imam and ornament of the worshippers, renowned for his supplications (Sahifa al-Sajjadiyya) and spiritual leadership in Al-Madinah al-Munawwarah."
  },
  {
    id: "gen-4-imam-baqir",
    generation: 4,
    name: "Imam Muhammad al-Baqir",
    urduName: "امام محمد الباقر",
    dates: "d. 733 CE (114 AH)",
    title: "Baqir al-Ulum",
    details:
      "Fifth Imam and pioneering scholar of Islamic jurisprudence, Quranic exegesis, and Hadith in Madinah, from whom the Baqiri-Husseini branch of the Faridpur Syeds descends."
  },

  // ERA 2: EARLY ANCESTORS (Gens 5-16)
  {
    id: "gen-5-abdullah",
    generation: 5,
    name: "Syedna Abdullah Kutub-ul-Karim",
    urduName: "سیدنا عبداللہ کُتُبُ الْکَرِیم",
    title: "Early Patriarch",
    details:
      "Son of Imam Muhammad al-Baqir and direct link carrying the noble Baqiri-Husseini lineage forward from the Hijaz.",
    eraStart: {
      id: "era-early-ancestors",
      label: "Early Ancestors & Migration",
      urduLabel: "آبا و اجداد اور ہجرت",
      period: "8th – 13th Century"
    }
  },
  {
    id: "gen-6-habibullah",
    generation: 6,
    name: "Syedna Habibullah",
    urduName: "سیدنا حبیب اللہ",
    details:
      "Respected ancestor in the unbroken genealogical chain documented in classical ansab manuscripts."
  },
  {
    id: "gen-7-barkatullah",
    generation: 7,
    name: "Syed Barkatullah",
    urduName: "سید برکت اللہ",
    details:
      "Preserved link in the early scholarly lineage connecting the Hijaz with the centers of Islamic learning in Iraq and Persia."
  },
  {
    id: "gen-8-shahabuddin-noor",
    generation: 8,
    name: "Syed Shahabuddin Noor-ul-Anwar",
    urduName: "سید شہاب الدین نور الانوار",
    title: "Noor-ul-Anwar",
    details:
      "Celebrated in family ansab records for his spiritual illumination and devotion."
  },
  {
    id: "gen-9-najmuddin",
    generation: 9,
    name: "Syedna Najmuddin",
    urduName: "سیدنا نجم الدین",
    details:
      "Early ancestor in the direct trunk preserved across Kanz-ul-Ansab and Faridul Ansaab."
  },
  {
    id: "gen-10-sufi-sadiq",
    generation: 10,
    name: "Syedna Muhammad Sufi Sadiq",
    urduName: "سیدنا محمد صوفی صادق",
    title: "Sufi Sadiq",
    details:
      "Renowned ascetic and Sufi scholar whose epithet reflects his lifelong truthfulness and spiritual discipline."
  },
  {
    id: "gen-11-shahabuddin-sani",
    generation: 11,
    name: "Syed Shahabuddin Sani (Bilal Misri)",
    urduName: "سید شہاب الدین ثانی (بلال مصری)",
    title: "Bilal Misri",
    details:
      "Known in genealogical chronicles as Shahabuddin Sani and Bilal Misri, reflecting the family's scholarly connections across the broader Islamic world."
  },
  {
    id: "gen-12-ahmad-ilahi",
    generation: 12,
    name: "Syed Ahmad Ilahi",
    urduName: "سید احمد الٰہی",
    details:
      "Direct forebear in the unbroken trunk during the eastward scholarly migrations."
  },
  {
    id: "gen-13-muhammad-maroof",
    generation: 13,
    name: "Syed Muhammad Maroof",
    urduName: "سید محمد معروف",
    details:
      "Recorded in the classical lineage scrolls linking Central Asian and Middle Eastern centers of learning."
  },
  {
    id: "gen-14-junaid",
    generation: 14,
    name: "Syed Junaid",
    urduName: "سید جنید",
    details:
      "Direct ancestor in the medieval trunk of the lineage."
  },
  {
    id: "gen-15-muhammad-uthman",
    generation: 15,
    name: "Syed Muhammad Uthman",
    urduName: "سید محمد عثمان",
    details:
      "Direct ancestor preceding the family's historic spiritual establishment in northern India."
  },
  {
    id: "gen-16-abdul-wahab",
    generation: 16,
    name: "Syed Abdul Wahab",
    urduName: "سید عبدالوہاب",
    details:
      "Father of Syed Uthman Sher Sawaar and direct link to the Chishti spiritual heritage in India."
  },

  // ERA 3: SAINTS & JURISTS OF DELHI & JAUNPUR (Gens 17-23)
  {
    id: "gen-17-uthman-sher-sawaar",
    generation: 17,
    name: "Syed Uthman Sher Sawaar",
    urduName: "سید عثمان شیر سوار",
    title: "Khalifah of Baba Fariduddin Ganjshakar",
    details:
      "Distinguished Sufi saint and Khalifah of Hazrat Baba Fariduddin Ganjshakar. His resting place is located within the mosque of Hazrat Nizamuddin Auliya in Delhi.",
    eraStart: {
      id: "era-delhi-jaunpur",
      label: "Saints & Jurists of Delhi & Jaunpur",
      urduLabel: "دہلی و جونپور کے اولیاء اور قاضی",
      period: "13th – 17th Century"
    }
  },
  {
    id: "gen-18-yusuf-burqa-posh",
    generation: 18,
    name: "Syed Muhammad Yusuf Burqa-Posh",
    urduName: "سید محمد یوسف برقعہ پوش",
    title: "Burqa-Posh",
    details:
      "Son of Syed Uthman Sher Sawaar. Migrated from Madinah through Bukhara (Uzbekistan) and Lahore into India, remembered as a veiled saint of deep spiritual humility."
  },
  {
    id: "gen-19-muhammad-qasim",
    generation: 19,
    name: "Syed Muhammad Qasim",
    urduName: "سید محمد قاسم",
    details:
      "Son of Syed Muhammad Yusuf Burqa-Posh, continuing the family's scholarly traditions in northern India."
  },
  {
    id: "gen-20-muhammad",
    generation: 20,
    name: "Syed Muhammad",
    urduName: "سید محمد",
    details:
      "Father of Qazi Syed Abdul Raheem Mufti in the unbroken Delhi lineage."
  },
  {
    id: "gen-21-abdul-raheem-mufti",
    generation: 21,
    name: "Syed Abdul Raheem Mufti",
    urduName: "سید عبدالرحیم مفتی",
    title: "Qazi of Delhi & Qazi of Jaunpur",
    details:
      "Renowned Islamic jurist who served as Qazi of Delhi and later as Qazi of Jaunpur (Shiraz-e-Hind). His final resting place is in Ajmer Sharif."
  },
  {
    id: "gen-22-abdul-rahman",
    generation: 22,
    name: "Syed Abdul Rahman",
    urduName: "سید عبدالرحمٰن",
    details:
      "Son of Qazi Syed Abdul Raheem Mufti, carrying forward the scholarly heritage between Delhi, Jaunpur, and Bihar."
  },
  {
    id: "gen-23-ashiq-ali",
    generation: 23,
    name: "Syed Ashiq Ali",
    urduName: "سید عاشق علی",
    details:
      "Father of Syed Muhammad Farid and bridge to the family's permanent settlement in Bihar."
  },

  // ERA 4: FOUNDERS OF FARIDPUR ESTATE (Gens 24-34)
  {
    id: "gen-24-muhammad-farid",
    generation: 24,
    name: "Syed Muhammad Farid",
    urduName: "سید محمد فرید",
    title: "Eponym of Faridpur",
    details:
      "Early pioneer of the family's settlement in Bihar. The ancestral estate of Faridpur was named in his honor by his grandson Syed Muhammad Dawood. He is buried in Faridpur alongside his son Syed Muhammad Ibrahim.",
    eraStart: {
      id: "era-faridpur-founders",
      label: "Founders of the Faridpur Estate",
      urduLabel: "بانیانِ فرید پور، بہار",
      period: "17th – 18th Century"
    }
  },
  {
    id: "gen-25-muhammad-ibrahim",
    generation: 25,
    name: "Syed Muhammad Ibrahim",
    urduName: "سید محمد ابراہیم",
    title: "Mughal Court Advisor",
    details:
      "Son of Syed Muhammad Farid and advisor to the Mughal court. Buried alongside his father in Faridpur, Jehanabad."
  },
  {
    id: "gen-26-muhammad-dawood",
    generation: 26,
    name: "Syed Muhammad Dawood",
    urduName: "سید محمد داؤد",
    title: "Founder of Faridpur Jagir (Farman-e-Shahi)",
    details:
      "Supplied a contingent of 20,000 soldiers to Mughal Prince Sikandar Bakht (son of Shah Alam I) in battle, earning the Farman-e-Shahi Jagir near Jehanabad, which he named Faridpur after Syed Muhammad Farid. His mazar stands near Kandoli village, 8 km west of Jehanabad."
  },
  {
    id: "gen-27-muhammad-yahya",
    generation: 27,
    name: "Syed Muhammad Yahya",
    urduName: "سید محمد یحییٰ",
    details:
      "Son of Syed Muhammad Dawood and custodian of the newly established Faridpur estate."
  },
  {
    id: "gen-28-najmuddin",
    generation: 28,
    name: "Syed Muhammad Najmuddin",
    urduName: "سید محمد نجم الدین",
    details:
      "Direct descendant in the Faridpur lineage preserving the family's landholdings and spiritual traditions."
  },
  {
    id: "gen-29-muhammad-ali",
    generation: 29,
    name: "Syed Muhammad Ali",
    urduName: "سید محمد علی",
    details:
      "Patriarch of the Faridpur estate in the 18th-century Bihar lineage."
  },
  {
    id: "gen-30-abdul-karim",
    generation: 30,
    name: "Syed Abdul Karim",
    urduName: "سید عبدالکریم",
    details:
      "Direct ancestor in the Faridpur trunk documented in Kanz-ul-Ansab and Faridul Ansaab."
  },
  {
    id: "gen-31-abdul-quddus",
    generation: 31,
    name: "Syed Abdul Quddus",
    urduName: "سید عبدالقدوس",
    details:
      "Respected elder of the Faridpur Sadat lineage."
  },
  {
    id: "gen-32-muhammad-mohsin",
    generation: 32,
    name: "Syed Muhammad Mohsin",
    urduName: "سید محمد محسن",
    details:
      "Direct ancestor in the Faridpur Sadat trunk."
  },
  {
    id: "gen-33-muhammad-yusuf",
    generation: 33,
    name: "Syed Muhammad Yusuf",
    urduName: "سید محمد یوسف",
    details:
      "Father of Syed Muhammad Ishaq Faridpuri in the unbroken Faridpur lineage."
  },
  {
    id: "gen-34-muhammad-ishaq",
    generation: 34,
    name: "Syed Muhammad Ishaq Faridpuri",
    urduName: "سید محمد اسحاق فریدپوری",
    title: "Patriarch of the Faridpuri Branches",
    details:
      "34th generation in the direct trunk from Imam Ali & Bibi Fatima al-Zahra. Father of Syed Mir Karam Ali (Sherghati branch) and Syed Mir Mubarak Ali Faridpuri (main Faridpur–Patna trunk).",
    branchSectionTitle: "Sons of Syed Muhammad Ishaq Faridpuri (2 branches)",
    branches: [
      {
        id: "branch-karam-ali",
        name: "Syed Mir Karam Ali",
        urduName: "سید میر کرم علی",
        note: "Sherghati Line",
        details:
          "Son of Syed Muhammad Ishaq Faridpuri and progenitor of the Sherghati branch of the Faridpur Syeds.",
        children: [
          {
            id: "branch-ismail-ali",
            name: "Syed Ismail Ali",
            urduName: "سید اسماعیل علی",
            details: "Son of Syed Mir Karam Ali in the Sherghati line.",
            children: [
              {
                id: "branch-asghar-ali",
                name: "Syed Asghar Ali",
                urduName: "سید اصغر علی",
                details: "Son of Syed Ismail Ali in the Sherghati line.",
                children: [
                  {
                    id: "branch-tabarak-hussain",
                    name: "Qazi Syed Tabarak Hussain",
                    urduName: "قاضی سید تبارک حسین",
                    title: "Qazi — Sherghati Line",
                    details:
                      "Distinguished jurist and notable historical figure of the Sherghati branch descending from Syed Mir Karam Ali."
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ERA 5: PATRIARCHS & HISTORICAL BRANCHES OF FARIDPUR & PATNA (Gens 35-38)
  {
    id: "gen-35-mubarak-ali",
    generation: 35,
    name: "Syed Mir Mubarak Ali Faridpuri",
    urduName: "سید میر مبارک علی فریدپوری",
    title: "Main Trunk — Faridpur Patriarch",
    details:
      "Son of Syed Muhammad Ishaq Faridpuri and father of five sons: Syed Mir Barkat Ali (main trunk), Syed Mir Azmat Ali, Syed Mir Ashraf Ali, Syed Mir Murad Ali, and Syed Mir Asad Ali.",
    eraStart: {
      id: "era-modern-patriarchs",
      label: "Patriarchs of Faridpur & Patna City",
      urduLabel: "فرید پور و پٹنہ کے اکابرین",
      period: "Late 18th – 20th Century"
    },
    branchSectionTitle: "Collateral Sons of Syed Mir Mubarak Ali Faridpuri (5 branches total)",
    branches: [
      {
        id: "branch-azmat-ali",
        name: "Syed Mir Azmat Ali",
        urduName: "سید میر عظمت علی",
        note: "Qazi Ashraful / Ashrafi Line",
        details:
          "Son of Syed Mir Mubarak Ali Faridpuri and ancestor of the Qazi Ashraful / Ashrafi historical branch.",
        children: [
          {
            id: "branch-qazi-ashraful",
            name: "Qazi Ashraful / Ashrafi Line",
            urduName: "قاضی اشرف / اشرفی خاندان",
            title: "Judicial & Scholarly Lineage",
            details:
              "Historical branch descending from Syed Mir Azmat Ali, noted for judicial and scholarly service in Bihar."
          }
        ]
      },
      {
        id: "branch-ashraf-ali",
        name: "Syed Mir Ashraf Ali",
        urduName: "سید میر اشرف علی",
        details:
          "Son of Syed Mir Mubarak Ali Faridpuri and forebear of Maulvi Syed Ali Karim ('Maulvi Barati').",
        children: [
          {
            id: "branch-azhar-ali",
            name: "Syed Azhar Ali",
            urduName: "سید اظہر علی",
            details: "Son of Syed Mir Ashraf Ali.",
            children: [
              {
                id: "branch-ali-karim",
                name: 'Maulvi Syed Ali Karim "Maulvi Barati"',
                urduName: 'مولوی سید علی کریم "مولوی باراتی"',
                title: "Scholar & Historical Notable",
                details:
                  "Renowned historical figure and scholar descending from Syed Mir Ashraf Ali through Syed Azhar Ali."
              }
            ]
          }
        ]
      },
      {
        id: "branch-murad-ali",
        name: "Syed Mir Murad Ali",
        urduName: "سید میر مراد علی",
        details:
          "Son of Syed Mir Mubarak Ali Faridpuri; his historical line includes the celebrated biographer and historian of Patna, Syed Badr-ul-Hasan.",
        children: [
          {
            id: "branch-badr-ul-hasan",
            name: "Syed Badr-ul-Hasan",
            urduName: "سید بدر الحسن",
            title: "Author of Yadgar-e-Rozgar (1931)",
            details:
              "Distinguished historian and author of 'Tazkira-e-Kamilan-e-Patna (Yadgar-e-Rozgar)' (1931), a foundational biographical chronicle of Patna's scholars and notables."
          }
        ]
      },
      {
        id: "branch-asad-ali",
        name: "Syed Mir Asad Ali",
        urduName: "سید میر اسد علی",
        note: "No issue",
        details:
          "Son of Syed Mir Mubarak Ali Faridpuri. Passed away without descendants (no issue)."
      }
    ]
  },
  {
    id: "gen-36-barkat-ali",
    generation: 36,
    name: "Syed Mir Barkat Ali",
    urduName: "سید میر برکت علی",
    title: "Main Trunk",
    details:
      "Son of Syed Mir Mubarak Ali Faridpuri and father of three sons: Syed Mir Amjad Ali (main trunk), Syed Mir Aman Ali, and Syed Mir Afzal Ali.",
    branchSectionTitle: "Collateral Sons of Syed Mir Barkat Ali (3 branches total)",
    branches: [
      {
        id: "branch-aman-ali",
        name: "Syed Mir Aman Ali",
        urduName: "سید میر امان علی",
        details:
          "Son of Syed Mir Barkat Ali and ancestor of Sikandar Nawaz Jung Hafiz Syed Muhammad Raza.",
        children: [
          {
            id: "branch-sikandar-nawaz-jung",
            name: "Sikandar Nawaz Jung Hafiz Syed Muhammad Raza",
            urduName: "سکندر نواز جنگ حافظ سید محمد رضا",
            title: "Madar-ul-Maham of Bhopal & Judge in Hyderabad Deccan",
            details:
              "Eminent statesman and jurist who served as Madar-ul-Maham (Prime Minister / Chief Administrator) of Bhopal State and as a senior Judge in Hyderabad Deccan."
          }
        ]
      },
      {
        id: "branch-afzal-ali",
        name: "Syed Mir Afzal Ali",
        urduName: "سید میر افضل علی",
        details:
          "Son of Syed Mir Barkat Ali in the Faridpur Sadat lineage."
      }
    ]
  },
  {
    id: "gen-37-amjad-ali",
    generation: 37,
    name: "Syed Mir Amjad Ali",
    urduName: "سید میر امجد علی",
    dates: "d. c. 1803",
    title: "Main Trunk",
    details:
      "Son of Syed Mir Barkat Ali and father of Haji Syed Muhammad Shubrati (Syed Mir Majid Ali). Passed away circa 1803 when his son was three years old."
  },
  {
    id: "gen-38-haji-shubrati",
    generation: 38,
    name: "Syed Mir Majid Ali (Haji Syed Muhammad Shubrati)",
    urduName: "سید میر ماجد علی (حاجی سید محمد شہبراتی)",
    dates: "c. 1800 – 1885",
    title: "Entrepreneur, 1857 Supporter & Civic Benefactor",
    details:
      "Orphaned at age 3, he built a major Patna–Calcutta trading enterprise from a 7-rupee shop. In 1856, anticipating British scrutiny, he hid his weapons inventory in a secret basement warehouse and revealed the passage to the freedom fighters of Patna and Sadiqpur for the 1857 uprising before departing for Hajj via Chittagong. Performed Hajj twice, built a Ribat (guesthouse) in Makkah, pioneered kerosene lamp manufacturing for Patna Municipality streetlights, and built the 3-domed mosque and family graveyard in Khwaja Kalan, Patna City (1261 AH).",
    branchSectionTitle: "Historical Descendants of Haji Syed Muhammad Shubrati (Deceased Generations)",
    branches: [
      // MAHAL-E-AWWAL (First Wife)
      {
        id: "branch-muhammad-makki",
        name: "Haji Syed Mir Muhammad Makki",
        urduName: "حاجی سید میر محمد مکی",
        subGroupLabel: "Mahal-e-Awwal (First Wife — محلِ اول)",
        title: "Manuscript Hunter for Khuda Bakhsh Library",
        note: "No issue",
        details:
          "Born in Makkah al-Mukarramah during his father's residence there. Served for 18 years as a renowned rare manuscript hunter for the Khuda Bakhsh Oriental Public Library in Patna. Passed away without issue."
      },
      {
        id: "branch-muhammad-madani",
        name: "Haji Syed Mir Muhammad Madani",
        urduName: "حاجی سید میر محمد مدنی",
        subGroupLabel: "Mahal-e-Awwal (First Wife — محلِ اول)",
        details:
          "Son of Haji Syed Muhammad Shubrati from Mahal-e-Awwal and father of Syed Abdul Wahab and Syed Abdul Ghafoor.",
        children: [
          {
            id: "branch-abdul-wahab-madani",
            name: "Syed Abdul Wahab",
            urduName: "سید عبدالوہاب",
            dates: "1880 – 1902",
            details: "Son of Haji Syed Mir Muhammad Madani (1880–1902)."
          },
          {
            id: "branch-abdul-ghafoor",
            name: "Syed Abdul Ghafoor",
            urduName: "سید عبدالغفور",
            details: "Son of Haji Syed Mir Muhammad Madani."
          }
        ]
      },

      // MAHAL-E-SANI (Second Wife)
      {
        id: "branch-abdul-wahid",
        name: "Haji Syed Abdul Wahid",
        urduName: "حاجی سید عبدالواحد",
        dates: "d. 1947",
        subGroupLabel: "Mahal-e-Sani (Second Wife — محلِ ثانی)",
        details:
          "Eldest son of Haji Syed Muhammad Shubrati from Mahal-e-Sani (d. 1947).",
        children: [
          {
            id: "branch-wahid-ahmad",
            name: "Syed Ahmad",
            urduName: "سید احمد",
            dates: "d. 1965",
            details: "Son of Haji Syed Abdul Wahid (d. 1965)."
          },
          {
            id: "branch-wahid-saeed",
            name: "Syed Saeed",
            urduName: "سید سعید",
            details: "Son of Haji Syed Abdul Wahid."
          },
          {
            id: "branch-wahid-mahmood",
            name: "Syed Mahmood",
            urduName: "سید محمود",
            details: "Son of Haji Syed Abdul Wahid."
          },
          {
            id: "branch-wahid-maryam",
            name: "Maryam Khatoon",
            urduName: "مریم خاتون",
            details: "Daughter of Haji Syed Abdul Wahid."
          },
          {
            id: "branch-wahid-ayesha",
            name: "Ayesha Khatoon",
            urduName: "عائشہ خاتون",
            details: "Daughter of Haji Syed Abdul Wahid."
          },
          {
            id: "branch-wahid-safiya",
            name: "Safiya Khatoon",
            urduName: "صفیہ خاتون",
            details: "Daughter of Haji Syed Abdul Wahid."
          }
        ]
      },
      {
        id: "branch-abdul-latif",
        name: "Haji Syed Abdul Latif",
        urduName: "حاجی سید عبداللطیف",
        dates: "1865–1944",
        spouse: "Bibi Wilayati Begum (d. 1937)",
        subGroupLabel: "Mahal-e-Sani (Second Wife — محلِ ثانی)",
        details:
          "Son of Haji Syed Muhammad Shubrati from Mahal-e-Sani (1865–1944). Married Bibi Wilayati Begum (d. 1937). Father of Syed Muhammad Yusuf Vakil, Syed Muhammad Hashim, and Syed Ali Habib.",
        children: [
          {
            id: "branch-yusuf-vakil",
            name: "Syed Muhammad Yusuf Vakil",
            urduName: "سید محمد یوسف وکیل",
            dates: "1895 – 1982",
            title: "Advocate, Co-founder Hashbi & Co., MD Orient Bank & B.B. Light Railway",
            details:
              "First university graduate of his area, prominent Vakil (advocate), partner in Hashbi & Co., and Managing Director of Orient Bank and the Bakhtiarpur–Bihar Light Railway (1895–1982).",
            children: [
              {
                id: "branch-sultan-yusuf",
                name: "Syed Sultan Yusuf",
                urduName: "سید سلطان یوسف",
                dates: "1922 – 1992",
                details: "Son of Syed Muhammad Yusuf Vakil (1922–1992)."
              },
              {
                id: "branch-ahmad-yusuf",
                name: "Dr. Ahmad Yusuf (Syed Uthman Yusuf)",
                urduName: "ڈاکٹر احمد یوسف (سید عثمان یوسف)",
                dates: "1930 – 2008",
                title: "Renowned Urdu Writer & Vice Chairman, Bihar Urdu Academy",
                details:
                  "Acclaimed Urdu short-story writer, literary critic, and Vice Chairman of the Bihar Urdu Academy (1930–2008)."
              },
              {
                id: "branch-hasan-ara",
                name: "Syeda Hasan Ara Begum",
                urduName: "سیدہ حسن آراء بیگم",
                dates: "1917 – 1998",
                spouse: "Syed Shah Inayatullah Firdausi (Sajjada Nashin, Khanqah Maner Sharif)",
                details:
                  "Daughter of Syed Muhammad Yusuf Vakil (1917–1998). Married Syed Shah Inayatullah Firdausi, Sajjada Nashin of the historic Khanqah Maner Sharif."
              },
              {
                id: "branch-sultana-ara",
                name: "Sultana Ara Begum",
                urduName: "سلطانہ آراء بیگم",
                dates: "d. 2003",
                spouse: "Prof. Syed Manazir Alam (1918–1986)",
                details:
                  "Daughter of Syed Muhammad Yusuf Vakil (d. 2003). Married Prof. Syed Manazir Alam (1918–1986)."
              },
              {
                id: "branch-hashmat-ara",
                name: "Hashmat Ara Begum (Shahida Yusuf)",
                urduName: "حشمت آراء بیگم (شاہدہ یوسف)",
                dates: "d. 2000",
                title: "Urdu Writer",
                spouse: "Hasan Naeem (1927–1991, Poet & Diplomat)",
                details:
                  "Daughter of Syed Muhammad Yusuf Vakil and noted Urdu writer (d. 2000). Married Hasan Naeem (1927–1991), acclaimed Urdu poet and diplomat."
              },
              {
                id: "branch-shaukat-ara",
                name: "Shaukat Ara Begum",
                urduName: "شوکت آراء بیگم",
                dates: "d. 2022",
                details: "Daughter of Syed Muhammad Yusuf Vakil (d. 2022)."
              },
              {
                id: "branch-zeenat-ara",
                name: "Zeenat Ara Begum",
                urduName: "زینت آراء بیگم",
                dates: "d. 2007",
                details: "Daughter of Syed Muhammad Yusuf Vakil (d. 2007)."
              }
            ]
          },
          {
            id: "branch-muhammad-hashim",
            name: "Syed Muhammad Hashim",
            urduName: "سید محمد ہاشم",
            dates: "1907 – 1976",
            title: "Co-founder, Hashbi & Co.",
            details:
              "Son of Haji Syed Abdul Latif and co-founder of the family enterprise Hashbi & Co. (1907–1976)."
          },
          {
            id: "branch-ali-habib",
            name: "Syed Ali Habib",
            urduName: "سید علی حبیب",
            dates: "d. 1954",
            title: "Co-founder, Hashbi & Co.",
            details:
              "Son of Haji Syed Abdul Latif and co-founder of Hashbi & Co. (d. 1954)."
          }
        ]
      },
      {
        id: "branch-abdul-majeed",
        name: "Haji Syed Abdul Majeed",
        urduName: "حاجی سید عبدالمجید",
        dates: "d. 1939",
        spouse: "Syedah Itrat Khatoon",
        subGroupLabel: "Mahal-e-Sani (Second Wife — محلِ ثانی)",
        title: "Majeed Building (Patna City) & Majeed Court (Calcutta)",
        details:
          "Son of Haji Syed Muhammad Shubrati from Mahal-e-Sani. Married Syedah Itrat Khatoon. Prominent merchant and builder of Majeed Building in Patna City and Majeed Court in Calcutta. Passed away in 1939 in Calcutta, West Bengal, India.",
        children: [
          {
            id: "branch-abdul-hameed",
            name: "Syed Abdul Hameed",
            urduName: "سید عبدالحمید",
            dates: "d. 1928",
            details: "Son of Haji Syed Abdul Majeed (d. 1928)."
          },
          {
            id: "branch-majeed-qasim",
            name: "Syed Muhammad Qasim",
            urduName: "سید محمد قاسم",
            details: "Son of Haji Syed Abdul Majeed."
          },
          {
            id: "branch-majeed-kazim",
            name: "Syed Muhammad Kazim",
            urduName: "سید محمد کاظم",
            dates: "1910–1958",
            spouse: "Israr Jannat",
            details:
              "Son of Haji Syed Abdul Majeed and Syedah Itrat Khatoon. Born in 1910 in Calcutta, West Bengal, India, and married Israr Jannat. Passed away on October 16, 1958 in Karachi, Sindh, Pakistan (age 48).",
            children: [
              {
                id: "branch-kazim-tara",
                name: "Tara Kazim",
                urduName: "تارہ کاظم",
                dates: "1926–1937",
                details:
                  "Daughter of Syed Muhammad Kazim and Israr Jannat (1926–1937, Calcutta)."
              },
              {
                id: "branch-kazim-shamim-ara",
                name: "Shamim Ara",
                urduName: "شمیم آراء",
                dates: "1928–2006",
                details:
                  "Daughter of Syed Muhammad Kazim and Israr Jannat. Born December 19, 1928 in Calcutta; passed away in 2006."
              },
              {
                id: "branch-kazim-mumtaz-jannat",
                name: "Mumtaz Jannat",
                urduName: "ممتاز جنت",
                dates: "1930–2024",
                details:
                  "Daughter of Syed Muhammad Kazim and Israr Jannat. Born June 1, 1930; passed away in 2024."
              },
              {
                id: "branch-kazim-maqsood-azam",
                name: "Syed Maqsood Azam",
                urduName: "سید مقصود اعظم",
                dates: "1934–2024",
                details:
                  "Son of Syed Muhammad Kazim and Israr Jannat. Born October 12, 1934 in Calcutta; passed away in 2024."
              },
              {
                id: "branch-kazim-masoud-azam",
                name: "Syed Masoud Azam",
                urduName: "سید مسعود اعظم",
                dates: "1944–2024",
                details:
                  "Son of Syed Muhammad Kazim and Israr Jannat. Born May 28, 1944 in Karachi; passed away in 2024."
              },
              {
                id: "branch-kazim-rana",
                name: "Rana Kazim",
                urduName: "رانا کاظم",
                dates: "1947–2024",
                details:
                  "Daughter of Syed Muhammad Kazim and Israr Jannat. Born September 2, 1947 in Karachi; passed away in 2024."
              }
            ]
          },
          {
            id: "branch-sharfuddin-ahmad",
            name: "Syed Sharfuddin Ahmad",
            urduName: "سید شرف الدین احمد",
            dates: "d. 1977",
            details: "Son of Haji Syed Abdul Majeed (d. 1977)."
          },
          {
            id: "branch-majeed-saeeda",
            name: "Saeeda Khatoon",
            urduName: "سعیدہ خاتون",
            details: "Daughter of Haji Syed Abdul Majeed."
          },
          {
            id: "branch-majeed-iffat",
            name: "Iffat-ul-Fatima",
            urduName: "عفت الفاطمہ",
            details: "Daughter of Haji Syed Abdul Majeed."
          },
          {
            id: "branch-majeed-kulsoom",
            name: "Kulsoom Khatoon",
            urduName: "کلثوم خاتون",
            details: "Daughter of Haji Syed Abdul Majeed."
          },
          {
            id: "branch-majeed-zubaida",
            name: "Zubaida Khatoon",
            urduName: "زبیدہ خاتون",
            details: "Daughter of Haji Syed Abdul Majeed."
          }
        ]
      }
    ]
  }
];

export const primarySources: ArchivalSource[] = [
  {
    id: "yaad-e-raftegaan",
    title: "Yaad-e-Raftegaan aur Faridul Ansaab",
    author: "Dr. Syed Irfan Zaya Yusuf",
    publication: "Educational Publishing House, New Delhi, 2026"
  },
  {
    id: "kanz-makhzan",
    title: "Kanz-ul-Ansab & Makhzan-ul-Ansab",
    author: "Syed Shah Ata Hussain Munami Fani Gayawi",
    publication: "Classical Genealogical Compendium"
  },
  {
    id: "yadgar-e-rozgar",
    title: "Tazkira-e-Kamilan-e-Patna (Yadgar-e-Rozgar)",
    author: "Syed Badr-ul-Hasan",
    publication: "Patna, 1931"
  },
  {
    id: "paiwasta-guzishta",
    title: "Paiwasta Guzishta",
    author: "Syed Zaki Ahmad Hashmi Ayyubi Firdausi",
    publication: "2008"
  }
];
