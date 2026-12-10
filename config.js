// =========================================================
// CONFIGURATION & TOPIC DEFINITIONS
// =========================================================

// 1. GOOGLE SHEETS LINK:
// Paste your published Google Sheet CSV URL inside the quotes below
// so every student loads your questions automatically!
const DEFAULT_GOOGLE_SHEET_CSV_URL = "";

const RANDOM_MALAYSIAN_NAMES = [
  "Aiman Turbo", "Siti Nova", "Hakim Blaze", "Nurul Star",
  "Zarif Storm", "Aisyah Spark", "Danish Nitro", "Mei Ling Comet",
  "Kavita Orbit", "Rohan Rocket"
];

// 2. TOPICS & PER-TOPIC BACKGROUNDS:
// Each topic has its own `background` (full-page background when playing)
// and `cardBg` (the box color on the World Map).
// You can use CSS gradients OR an image like: "url('race.jpg') center/cover no-repeat fixed"
const TOPICS = {
  math_racing: {
    id: "math_racing",
    subject: "Math",
    title: "KL–Penang Grand Prix",
    subtitle: "Numbers & Operations (Up to 100,000)",
    icon: "🏎️",
    genreLabel: "TURBO RACING",
    genreType: "racing",
    background: "radial-gradient(circle at top, #0284c7 0%, #0f172a 75%)",
    cardBg: "linear-gradient(145deg, rgba(2, 132, 199, 0.35), rgba(30, 41, 59, 0.92))",
    questions: [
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
    ]
  },

  math_td: {
    id: "math_td",
    subject: "Math",
    title: "Crystal Castle Defense",
    subtitle: "Fractions, Decimals & Percentages",
    icon: "🏰",
    genreLabel: "TOWER DEFENSE",
    genreType: "td",
    background: "radial-gradient(circle at top, #4338ca 0%, #1e1b4b 55%, #090d16 100%)",
    cardBg: "linear-gradient(145deg, rgba(67, 56, 202, 0.35), rgba(30, 41, 59, 0.92))",
    questions: [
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
    ]
  },

  math_tycoon: {
    id: "math_tycoon",
    subject: "Math",
    title: "Pasar Malam Tycoon",
    subtitle: "Money (RM) & Time (24-Hour System)",
    icon: "🏮",
    genreLabel: "TYCOON ADVENTURE",
    genreType: "tycoon",
    background: "radial-gradient(circle at top, #b45309 0%, #451a03 65%, #1c0a00 100%)",
    cardBg: "linear-gradient(145deg, rgba(180, 83, 9, 0.38), rgba(30, 41, 59, 0.92))",
    questions: [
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
    ]
  },

  sci_rpg: {
    id: "sci_rpg",
    subject: "Science",
    title: "Bio-Bot Dungeon Quest",
    subtitle: "Human Breathing, Excretion & Defecation",
    icon: "🧬",
    genreLabel: "RPG BOSS BATTLE",
    genreType: "rpg",
    background: "radial-gradient(circle at top, #6b21a8 0%, #2e1065 60%, #090d16 100%)",
    cardBg: "linear-gradient(145deg, rgba(107, 33, 168, 0.38), rgba(30, 41, 59, 0.92))",
    questions: [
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
    ]
  },

  sci_eco: {
    id: "sci_eco",
    subject: "Science",
    title: "Taman Negara Sanctuary",
    subtitle: "Animals & Plants Life Processes",
    icon: "🌿",
    genreLabel: "ECO-STRATEGY",
    genreType: "eco",
    background: "radial-gradient(circle at top, #047857 0%, #064e3b 60%, #022c22 100%)",
    cardBg: "linear-gradient(145deg, rgba(4, 120, 87, 0.38), rgba(30, 41, 59, 0.92))",
    questions: [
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
    ]
  },

  sci_space: {
    id: "sci_space",
    subject: "Science",
    title: "Astro-Racer Meteor Blast",
    subtitle: "Light, Sound, Energy & Earth",
    icon: "🛸",
    genreLabel: "SPACE ARCADE",
    genreType: "space",
    background: "radial-gradient(circle at 25% 20%, #312e81 0%, #090d16 75%)",
    cardBg: "linear-gradient(145deg, rgba(49, 46, 129, 0.45), rgba(15, 23, 42, 0.95))",
    questions: [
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
    ]
  }
};
