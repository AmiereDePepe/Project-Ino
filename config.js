// =========================================================
// CONFIGURATION, BILINGUAL UI & TOPIC DEFINITIONS
// =========================================================

// 1. GOOGLE SHEETS CSV LINKS (Optional — paste your published CSV links below):
const DEFAULT_GOOGLE_SHEET_CSV_URL_EN = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTWsKSI5PWWVC2r0tgxEbEH9R8wJfyhI6ngUq2CNJRI9D3znUBws_neii1zmEyhEJL2FW5xFM2z47mx/pub?gid=0&single=true&output=csv";
const DEFAULT_GOOGLE_SHEET_CSV_URL_BM = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTWsKSI5PWWVC2r0tgxEbEH9R8wJfyhI6ngUq2CNJRI9D3znUBws_neii1zmEyhEJL2FW5xFM2z47mx/pub?gid=2117639810&single=true&output=csv";
  
const RANDOM_MALAYSIAN_NAMES = [
  "Aiman Turbo", "Siti Nova", "Hakim Blaze", "Nurul Star",
  "Zarif Storm", "Aisyah Spark", "Danish Nitro", "Mei Ling Comet",
  "Kavita Orbit", "Rohan Rocket"
];

// 2. INTERFACE LABELS IN ENGLISH & BAHASA MELAYU:
const UI_TEXT = {
  en: {
    subtitleTag: "KSSR / DLP YEAR 4 ADVENTURE",
    gameDesc: "Master Year 4 Math & Science across 6 exciting video-game worlds!",
    step1Label: "STEP 1: ENTER YOUR EXPLORER NAME",
    namePlaceholder: "Tap here & type your name...",
    randomBtn: "🎲 Random",
    continueBtn: "CONTINUE TO CHARACTER SELECT ➜",
    step2Tag: "STEP 2: CHOOSE YOUR HERO",
    welcomePrefix: "Welcome",
    chooseSub: "Click on the full-body Boy or Girl character to select your avatar",
    selectedRibbon: "SELECTED ★",
    boyLabel: "BOY EXPLORER",
    boyRole: "Turbo & Tech Hero",
    girlLabel: "GIRL EXPLORER",
    girlRole: "Bio & Star Strategist",
    backName: "⬅ Change Name",
    selectCharDisabled: "SELECT A CHARACTER TO PLAY",
    playAsBoy: "PLAY AS BOY EXPLORER ➜",
    playAsGirl: "PLAY AS GIRL EXPLORER ➜",
    levelLabel: "Year 4 Explorer",
    coinsLabel: "Coins",
    switchHero: "Change Hero",
    worldHeader: "CHOOSE YOUR QUEST WORLD",
    defaultBanner: "Loaded built-in Year 4 KSSR questions (English)",
    backWorld: "⬅ World Map",
    qLabel: "Question",
    nextBtn: "NEXT ➜",
    awesomePrefix: "✅ <strong>Awesome!</strong>",
    wrongPrefix: "❌ <strong>Not quite!</strong> Correct answer:",
    questComplete: (name, score, total) => `🎉 Quest Complete, ${name}! You scored ${score}/${total}!`,
    subjects: { Math: "Math", Science: "Science" },
    qsUnit: "Qs"
  },
  bm: {
    subtitleTag: "PENGEMBARAAN KSSR TAHUN 4",
    gameDesc: "Kuasai Matematik & Sains Tahun 4 melalui 6 dunia permainan video!",
    step1Label: "LANGKAH 1: MASUKKAN NAMA PENJELAJAH ANDA",
    namePlaceholder: "Tekan di sini & taip nama anda...",
    randomBtn: "🎲 Rawak",
    continueBtn: "TERUSKAN KE PILIHAN WATAK ➜",
    step2Tag: "LANGKAH 2: PILIH WIRA ANDA",
    welcomePrefix: "Selamat Datang",
    chooseSub: "Klik pada watak Lelaki atau Perempuan untuk memilih avatar anda",
    selectedRibbon: "DIPILIH ★",
    boyLabel: "PENJELAJAH LELAKI",
    boyRole: "Wira Turbo & Teknologi",
    girlLabel: "PENJELAJAH PEREMPUAN",
    girlRole: "Pakar Bio & Strategi Bintang",
    backName: "⬅ Tukar Nama",
    selectCharDisabled: "PILIH WATAK UNTUK BERMAIN",
    playAsBoy: "MAIN SEBAGAI PENJELAJAH LELAKI ➜",
    playAsGirl: "MAIN SEBAGAI PENJELAJAH PEREMPUAN ➜",
    levelLabel: "Penjelajah Tahun 4",
    coinsLabel: "Syiling",
    switchHero: "Tukar Watak",
    worldHeader: "PILIH DUNIA MISI ANDA",
    defaultBanner: "Soalan KSSR Tahun 4 terbina dalam dimuatkan (Bahasa Melayu)",
    backWorld: "⬅ Peta Dunia",
    qLabel: "Soalan",
    nextBtn: "SETERUSNYA ➜",
    awesomePrefix: "✅ <strong>Hebat!</strong>",
    wrongPrefix: "❌ <strong>Kurang tepat!</strong> Jawapan betul:",
    questComplete: (name, score, total) => `🎉 Misi Tamat, ${name}! Markah anda ialah ${score}/${total}!`,
    subjects: { Math: "Matematik", Science: "Sains" },
    qsUnit: "Soalan"
  }
};

// 3. TOPICS WITH BUILT-IN ENGLISH & BAHASA MELAYU QUESTIONS + PER-TOPIC BACKGROUNDS:
const TOPICS = {
  math_racing: {
    id: "math_racing",
    subject: "Math",
    title: { en: "KL–Penang Grand Prix", bm: "Grand Prix KL–Pulau Pinang" },
    subtitle: { en: "Numbers & Operations (Up to 100,000)", bm: "Nombor & Operasi (Hingga 100,000)" },
    icon: "🏎️",
    genreLabel: { en: "TURBO RACING", bm: "PERLUMBAAN TURBO" },
    genreType: "racing",
    background: "radial-gradient(circle at top, #0284c7 0%, #0f172a 75%)",
    cardBg: "linear-gradient(145deg, rgba(2, 132, 199, 0.35), rgba(30, 41, 59, 0.92))",
    questions: {
      en: [
        {
          q: "Round off 43,782 to the nearest thousand.",
          options: ["43,000", "44,000", "43,800", "40,000"],
          answer: "44,000",
          explanation: "The hundreds digit is 7 (5 or more), so 43,782 rounds up to 44,000!"
        },
        {
          q: "Calculate: 24,500 + 13,250 = ?",
          options: ["37,750", "38,750", "37,250", "36,750"],
          answer: "37,750",
          explanation: "24,500 + 13,250 = 37,750."
        },
        {
          q: "What is 64,000 − 18,500?",
          options: ["46,500", "45,500", "55,500", "44,500"],
          answer: "45,500",
          explanation: "64,000 minus 18,500 equals 45,500."
        },
        {
          q: "Multiply: 1,250 × 4 = ?",
          options: ["4,800", "5,000", "5,250", "4,500"],
          answer: "5,000",
          explanation: "1,000 × 4 = 4,000 and 250 × 4 = 1,000. Total = 5,000."
        },
        {
          q: "Divide: 36,900 ÷ 3 = ?",
          options: ["12,300", "13,200", "12,030", "11,300"],
          answer: "12,300",
          explanation: "36 ÷ 3 = 12 and 900 ÷ 3 = 300, giving 12,300."
        }
      ],
      bm: [
        {
          q: "Bundarkan 43,782 kepada ribu yang terdekat.",
          options: ["43,000", "44,000", "43,800", "40,000"],
          answer: "44,000",
          explanation: "Digit ratus ialah 7 (5 atau lebih), jadi 43,782 dibundarkan kepada 44,000!"
        },
        {
          q: "Hitung: 24,500 + 13,250 = ?",
          options: ["37,750", "38,750", "37,250", "36,750"],
          answer: "37,750",
          explanation: "24,500 + 13,250 = 37,750."
        },
        {
          q: "Berapakah 64,000 − 18,500?",
          options: ["46,500", "45,500", "55,500", "44,500"],
          answer: "45,500",
          explanation: "64,000 tolak 18,500 bersamaan 45,500."
        },
        {
          q: "Darab: 1,250 × 4 = ?",
          options: ["4,800", "5,000", "5,250", "4,500"],
          answer: "5,000",
          explanation: "1,000 × 4 = 4,000 dan 250 × 4 = 1,000. Jumlah = 5,000."
        },
        {
          q: "Bahagi: 36,900 ÷ 3 = ?",
          options: ["12,300", "13,200", "12,030", "11,300"],
          answer: "12,300",
          explanation: "36 ÷ 3 = 12 dan 900 ÷ 3 = 300, menjadikan 12,300."
        }
      ]
    }
  },

  math_td: {
    id: "math_td",
    subject: "Math",
    title: { en: "Crystal Castle Defense", bm: "Pertahanan Istana Kristal" },
    subtitle: { en: "Fractions, Decimals & Percentages", bm: "Pecahan, Perpuluhan & Peratus" },
    icon: "🏰",
    genreLabel: { en: "TOWER DEFENSE", bm: "PERTAHANAN MENARA" },
    genreType: "td",
    background: "radial-gradient(circle at top, #4338ca 0%, #1e1b4b 55%, #090d16 100%)",
    cardBg: "linear-gradient(145deg, rgba(67, 56, 202, 0.35), rgba(30, 41, 59, 0.92))",
    questions: {
      en: [
        {
          q: "Convert 2 3/5 into an improper fraction.",
          options: ["13/5", "11/5", "10/5", "8/5"],
          answer: "13/5",
          explanation: "(2 × 5) + 3 = 13, so 13/5."
        },
        {
          q: "What is 0.45 + 1.32?",
          options: ["1.77", "1.67", "1.87", "0.77"],
          answer: "1.77",
          explanation: "Align the decimal points: 0.45 + 1.32 = 1.77."
        },
        {
          q: "Write 35% as a fraction in simplest form.",
          options: ["7/20", "35/10", "3/5", "7/10"],
          answer: "7/20",
          explanation: "35/100 divided by 5 top and bottom = 7/20."
        },
        {
          q: "Calculate: 3/8 + 4/8 = ?",
          options: ["7/8", "7/16", "1/8", "12/8"],
          answer: "7/8",
          explanation: "Same denominator (8): add numerators 3 + 4 = 7 → 7/8."
        },
        {
          q: "Subtract: 5.6 − 2.15 = ?",
          options: ["3.45", "3.55", "3.35", "2.45"],
          answer: "3.45",
          explanation: "5.60 − 2.15 = 3.45."
        }
      ],
      bm: [
        {
          q: "Tukarkan 2 3/5 kepada pecahan tak wajar.",
          options: ["13/5", "11/5", "10/5", "8/5"],
          answer: "13/5",
          explanation: "(2 × 5) + 3 = 13, jadi 13/5."
        },
        {
          q: "Apakah hasil tambah 0.45 + 1.32?",
          options: ["1.77", "1.67", "1.87", "0.77"],
          answer: "1.77",
          explanation: "Susun titik perpuluhan: 0.45 + 1.32 = 1.77."
        },
        {
          q: "Tulis 35% sebagai pecahan dalam bentuk termudah.",
          options: ["7/20", "35/10", "3/5", "7/10"],
          answer: "7/20",
          explanation: "35/100 dibahagi 5 di atas dan bawah = 7/20."
        },
        {
          q: "Hitung: 3/8 + 4/8 = ?",
          options: ["7/8", "7/16", "1/8", "12/8"],
          answer: "7/8",
          explanation: "Penyebut sama (8): tambah pengangka 3 + 4 = 7 → 7/8."
        },
        {
          q: "Tolak: 5.6 − 2.15 = ?",
          options: ["3.45", "3.55", "3.35", "2.45"],
          answer: "3.45",
          explanation: "5.60 − 2.15 = 3.45."
        }
      ]
    }
  },

  math_tycoon: {
    id: "math_tycoon",
    subject: "Math",
    title: { en: "Pasar Malam Tycoon", bm: "Taikun Pasar Malam" },
    subtitle: { en: "Money (RM) & Time (24-Hour System)", bm: "Wang (RM) & Masa (Sistem 24 Jam)" },
    icon: "🏮",
    genreLabel: { en: "TYCOON ADVENTURE", bm: "PENGEMBARAAN TAIKUN" },
    genreType: "tycoon",
    background: "radial-gradient(circle at top, #b45309 0%, #451a03 65%, #1c0a00 100%)",
    cardBg: "linear-gradient(145deg, rgba(180, 83, 9, 0.38), rgba(30, 41, 59, 0.92))",
    questions: {
      en: [
        {
          q: "A customer buys nasi lemak for RM 6.50 and pays with RM 20. What is the change?",
          options: ["RM 13.50", "RM 14.50", "RM 12.50", "RM 13.00"],
          answer: "RM 13.50",
          explanation: "RM 20.00 − RM 6.50 = RM 13.50."
        },
        {
          q: "Convert 8:45 p.m. into the 24-hour system.",
          options: ["2045 hours", "0845 hours", "1845 hours", "2245 hours"],
          answer: "2045 hours",
          explanation: "Add 12 hours to p.m. times: 8 + 12 = 20 → 2045 hours."
        },
        {
          q: "1 packet of satay costs RM 12.40. How much do 5 packets cost?",
          options: ["RM 62.00", "RM 60.00", "RM 61.50", "RM 64.00"],
          answer: "RM 62.00",
          explanation: "RM 12.40 × 5 = RM 62.00."
        },
        {
          q: "How many hours are there in 3 days?",
          options: ["72 hours", "48 hours", "60 hours", "36 hours"],
          answer: "72 hours",
          explanation: "1 day = 24 hours, so 3 × 24 = 72 hours."
        },
        {
          q: "RM 450.80 + RM 320.50 = ?",
          options: ["RM 771.30", "RM 770.30", "RM 781.30", "RM 771.80"],
          answer: "RM 771.30",
          explanation: "RM 450.80 + RM 320.50 = RM 771.30."
        }
      ],
      bm: [
        {
          q: "Pelanggan membeli nasi lemak berharga RM 6.50 dan membayar dengan RM 20. Berapakah baki wangnya?",
          options: ["RM 13.50", "RM 14.50", "RM 12.50", "RM 13.00"],
          answer: "RM 13.50",
          explanation: "RM 20.00 − RM 6.50 = RM 13.50."
        },
        {
          q: "Tukarkan jam 8:45 malam kepada sistem 24 jam.",
          options: ["Jam 2045", "Jam 0845", "Jam 1845", "Jam 2245"],
          answer: "Jam 2045",
          explanation: "Tambah 12 jam untuk waktu malam (p.m.): 8 + 12 = 20 → Jam 2045."
        },
        {
          q: "1 bungkus sate berharga RM 12.40. Berapakah harga bagi 5 bungkus sate?",
          options: ["RM 62.00", "RM 60.00", "RM 61.50", "RM 64.00"],
          answer: "RM 62.00",
          explanation: "RM 12.40 × 5 = RM 62.00."
        },
        {
          q: "Berapa jamkah terdapat dalam 3 hari?",
          options: ["72 jam", "48 jam", "60 jam", "36 jam"],
          answer: "72 jam",
          explanation: "1 hari = 24 jam, jadi 3 × 24 = 72 jam."
        },
        {
          q: "RM 450.80 + RM 320.50 = ?",
          options: ["RM 771.30", "RM 770.30", "RM 781.30", "RM 771.80"],
          answer: "RM 771.30",
          explanation: "RM 450.80 + RM 320.50 = RM 771.30."
        }
      ]
    }
  },

  sci_rpg: {
    id: "sci_rpg",
    subject: "Science",
    title: { en: "Bio-Bot Dungeon Quest", bm: "Misi Kurungan Bio-Bot" },
    subtitle: { en: "Human Breathing, Excretion & Defecation", bm: "Pernafasan, Perkumuhan & Penyahtinjaan" },
    icon: "🧬",
    genreLabel: { en: "RPG BOSS BATTLE", bm: "PERTARUNGAN BOS RPG" },
    genreType: "rpg",
    background: "radial-gradient(circle at top, #6b21a8 0%, #2e1065 60%, #090d16 100%)",
    cardBg: "linear-gradient(145deg, rgba(107, 33, 168, 0.38), rgba(30, 41, 59, 0.92))",
    questions: {
      en: [
        {
          q: "Which organ works with the nose and trachea during human breathing?",
          options: ["Lungs", "Kidneys", "Stomach", "Liver"],
          answer: "Lungs",
          explanation: "The lungs are the main human breathing organs where gas exchange happens."
        },
        {
          q: "What happens to our chest when we inhale (breathe in)?",
          options: ["Chest moves upwards and expands", "Chest moves downwards and contracts", "Chest stays completely still", "Lungs shrink"],
          answer: "Chest moves upwards and expands",
          explanation: "During inhalation, air enters the lungs so the chest expands upwards and outwards."
        },
        {
          q: "Which organ removes urine as an excretory product?",
          options: ["Kidneys", "Skin", "Lungs", "Large intestine"],
          answer: "Kidneys",
          explanation: "The kidneys filter waste from blood to produce urine."
        },
        {
          q: "What waste products are released through the skin during sweating?",
          options: ["Water and mineral salts", "Carbon dioxide only", "Undigested food", "Oxygen and sugar"],
          answer: "Water and mineral salts",
          explanation: "Sweat glands in the skin excrete excess water and mineral salts."
        },
        {
          q: "What is the process of removing undigested food (faeces) through the anus called?",
          options: ["Defecation", "Excretion", "Respiration", "Photosynthesis"],
          answer: "Defecation",
          explanation: "Defecation removes faeces (undigested food) from the body."
        }
      ],
      bm: [
        {
          q: "Organ manakah yang terlibat bersama hidung dan trakea semasa manusia bernafas?",
          options: ["Peparu", "Ginjal", "Perut", "Hati"],
          answer: "Peparu",
          explanation: "Peparu ialah organ utama pernafasan manusia tempat pertukaran gas berlaku."
        },
        {
          q: "Apakah yang berlaku pada dada kita apabila menarik nafas?",
          options: ["Dada naik dan mengembang", "Dada turun dan mengempis", "Dada tidak bergerak langsung", "Peparu mengecut"],
          answer: "Dada naik dan mengembang",
          explanation: "Semasa menarik nafas, udara masuk ke peparu menyebabkan dada naik dan mengembang."
        },
        {
          q: "Organ manakah yang menyingkirkan air kencing sebagai hasil perkumuhan?",
          options: ["Ginjal", "Kulit", "Peparu", "Usus besar"],
          answer: "Ginjal",
          explanation: "Ginjal menapis bahan buangan daripada darah untuk menghasilkan air kencing."
        },
        {
          q: "Apakah bahan buangan yang disingkirkan melalui kulit semasa berpeluh?",
          options: ["Air dan garam mineral", "Karbon dioksida sahaja", "Makanan tidak tercerna", "Oksigen dan gula"],
          answer: "Air dan garam mineral",
          explanation: "Kelenjar peluh pada kulit menyingkirkan air berlebihan dan garam mineral."
        },
        {
          q: "Apakah nama proses penyingkiran tinja (makanan tidak tercerna) melalui dubur?",
          options: ["Penyahtinjaan", "Perkumuhan", "Respirasi", "Fotosintesis"],
          answer: "Penyahtinjaan",
          explanation: "Penyahtinjaan ialah proses menyingkirkan tinja daripada badan."
        }
      ]
    }
  },

  sci_eco: {
    id: "sci_eco",
    subject: "Science",
    title: { en: "Taman Negara Sanctuary", bm: "Santuari Taman Negara" },
    subtitle: { en: "Animals & Plants Life Processes", bm: "Proses Hidup Haiwan & Tumbuhan" },
    icon: "🌿",
    genreLabel: { en: "ECO-STRATEGY", bm: "STRATEGI EKO" },
    genreType: "eco",
    background: "radial-gradient(circle at top, #047857 0%, #064e3b 60%, #022c22 100%)",
    cardBg: "linear-gradient(145deg, rgba(4, 120, 87, 0.38), rgba(30, 41, 59, 0.92))",
    questions: {
      en: [
        {
          q: "How do fish and tadpoles breathe underwater?",
          options: ["Using gills", "Using lungs", "Using spiracles", "Using moist skin only"],
          answer: "Using gills",
          explanation: "Fish and tadpoles have gills to absorb dissolved oxygen in water."
        },
        {
          q: "Which breathing structure do insects like grasshoppers and butterflies use?",
          options: ["Spiracles", "Gills", "Lungs", "Moist skin"],
          answer: "Spiracles",
          explanation: "Insects breathe through tiny openings along their abdomen called spiracles."
        },
        {
          q: "What do plants need to carry out photosynthesis?",
          options: ["Sunlight, water, carbon dioxide & chlorophyll", "Oxygen, soil & darkness", "Only water and rocks", "Moonlight and nitrogen"],
          answer: "Sunlight, water, carbon dioxide & chlorophyll",
          explanation: "Plants use sunlight, water, carbon dioxide, and chlorophyll to make glucose and oxygen."
        },
        {
          q: "Which part of a plant responds positively to gravity (geotropism)?",
          options: ["Roots", "Leaves", "Flowers", "Fruits"],
          answer: "Roots",
          explanation: "Plant roots grow downwards toward gravity and water."
        },
        {
          q: "Which animal can breathe using both lungs and moist skin?",
          options: ["Frog", "Shark", "Eagle", "Cat"],
          answer: "Frog",
          explanation: "Amphibians like frogs breathe with lungs on land and moist skin in water."
        }
      ],
      bm: [
        {
          q: "Bagaimanakah ikan dan berudu bernafas di dalam air?",
          options: ["Menggunakan insang", "Menggunakan peparu", "Menggunakan spirakel", "Menggunakan kulit lembap sahaja"],
          answer: "Menggunakan insang",
          explanation: "Ikan dan berudu mempunyai insang untuk menyerap oksigen terlarut di dalam air."
        },
        {
          q: "Struktur pernafasan manakah yang digunakan oleh serangga seperti belalang dan rama-rama?",
          options: ["Spirakel", "Insang", "Peparu", "Kulit lembap"],
          answer: "Spirakel",
          explanation: "Serangga bernafas melalui liang seni di bahagian abdomen yang dipanggil spirakel."
        },
        {
          q: "Apakah keperluan tumbuhan untuk menjalankan proses fotosintesis?",
          options: ["Cahaya matahari, air, karbon dioksida & klorofil", "Oksigen, tanah & kegelapan", "Air dan batu sahaja", "Cahaya bulan dan nitrogen"],
          answer: "Cahaya matahari, air, karbon dioksida & klorofil",
          explanation: "Tumbuhan memerlukan cahaya matahari, air, karbon dioksida, dan klorofil untuk membuat makanan."
        },
        {
          q: "Bahagian tumbuhan manakah yang bergerak balas secara positif terhadap graviti?",
          options: ["Akar", "Daun", "Bunga", "Buah"],
          answer: "Akar",
          explanation: "Akar tumbuhan tumbuh ke bawah ke arah tarikan graviti dan sumber air."
        },
        {
          q: "Haiwan manakah yang boleh bernafas menggunakan peparu dan kulit lembap?",
          options: ["Katak", "Ikan jerung", "Burung helang", "Kucing"],
          answer: "Katak",
          explanation: "Amfibia seperti katak bernafas menggunakan peparu di darat dan kulit lembap di dalam air."
        }
      ]
    }
  },

  sci_space: {
    id: "sci_space",
    subject: "Science",
    title: { en: "Astro-Racer Meteor Blast", bm: "Pelumba Astro Pemusnah Meteor" },
    subtitle: { en: "Light, Sound, Energy & Earth", bm: "Cahaya, Bunyi, Tenaga & Bumi" },
    icon: "🛸",
    genreLabel: { en: "SPACE ARCADE", bm: "ARKED ANGKASA" },
    genreType: "space",
    background: "radial-gradient(circle at 25% 20%, #312e81 0%, #090d16 75%)",
    cardBg: "linear-gradient(145deg, rgba(49, 46, 129, 0.45), rgba(15, 23, 42, 0.95))",
    questions: {
      en: [
        {
          q: "How does light travel?",
          options: ["In a straight line", "In a zig-zag curve", "In circles only", "Backwards only"],
          answer: "In a straight line",
          explanation: "Light always travels in a straight line, which is why opaque objects form shadows."
        },
        {
          q: "How is sound produced?",
          options: ["Through vibrations", "Through freezing water", "Through shadows", "Through magnets only"],
          answer: "Through vibrations",
          explanation: "All sounds are created when an object vibrates."
        },
        {
          q: "Which of the following is a renewable energy source?",
          options: ["Solar energy", "Coal", "Petroleum", "Natural gas"],
          answer: "Solar energy",
          explanation: "Solar energy from the Sun is continuously replenished and never runs out."
        },
        {
          q: "What causes objects thrown upwards to fall back down to Earth?",
          options: ["Earth's gravitational pull", "Moonlight", "Air pressure only", "Magnetism"],
          answer: "Earth's gravitational pull",
          explanation: "Gravity pulls all objects toward the center of the Earth."
        },
        {
          q: "How long does Earth take to complete one full rotation on its axis?",
          options: ["24 hours (1 day)", "365 days (1 year)", "7 days", "12 hours"],
          answer: "24 hours (1 day)",
          explanation: "Earth rotates once on its axis every 24 hours, causing day and night."
        }
      ],
      bm: [
        {
          q: "Bagaimanakah cahaya bergerak?",
          options: ["Dalam garis lurus", "Dalam lengkung zig-zag", "Dalam bulatan sahaja", "Ke belakang sahaja"],
          answer: "Dalam garis lurus",
          explanation: "Cahaya sentiasa bergerak dalam garis lurus, sebab itulah objek legap membentuk bayang-bayang."
        },
        {
          q: "Bagaimanakah bunyi dihasilkan?",
          options: ["Melalui getaran", "Melalui pembekuan air", "Melalui bayang-bayang", "Melalui magnet sahaja"],
          answer: "Melalui getaran",
          explanation: "Semua bunyi terhasil apabila sesuatu objek bergetar."
        },
        {
          q: "Antara berikut, yang manakah sumber tenaga boleh dibaharui?",
          options: ["Tenaga suria (solar)", "Arang batu", "Petroleum", "Gas asli"],
          answer: "Tenaga suria (solar)",
          explanation: "Tenaga suria daripada Matahari sentiasa ada dan tidak akan habis."
        },
        {
          q: "Apakah yang menyebabkan objek yang dilambung ke atas jatuh semula ke Bumi?",
          options: ["Daya tarikan graviti Bumi", "Cahaya bulan", "Tekanan udara sahaja", "Kemagnetan"],
          answer: "Daya tarikan graviti Bumi",
          explanation: "Daya tarikan graviti menarik semua objek ke arah pusat Bumi."
        },
        {
          q: "Berapa lamakah masa yang diambil oleh Bumi untuk melengkapkan satu putaran penuh pada paksinya?",
          options: ["24 jam (1 hari)", "365 hari (1 tahun)", "7 hari", "12 jam"],
          answer: "24 jam (1 hari)",
          explanation: "Bumi berputar pada paksinya sekali setiap 24 jam, menyebabkan kejadian siang dan malam."
        }
      ]
    }
  }
};
