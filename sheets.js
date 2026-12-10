// =========================================================
// BILINGUAL GOOGLE SHEETS LIVE CSV LOADER WITH FALLBACK
// =========================================================

const STYLE_LABELS = {
  racing: { en: "TURBO RACING", bm: "PERLUMBAAN TURBO" },
  td: { en: "TOWER DEFENSE", bm: "PERTAHANAN MENARA" },
  tycoon: { en: "TYCOON ADVENTURE", bm: "PENGEMBARAAN TAIKUN" },
  rpg: { en: "RPG BOSS BATTLE", bm: "PERTARUNGAN BOS RPG" },
  eco: { en: "ECO-STRATEGY", bm: "STRATEGI EKO" },
  space: { en: "SPACE ARCADE", bm: "ARKED ANGKASA" }
};

function parseCSVRow(row) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < row.length; i++) {
    const char = row[i];
    if (char === '"') {
      if (inQuotes && row[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

async function loadQuestionsFromGoogleSheets(csvUrl, lang = "en") {
  const url = (csvUrl || "").trim();
  if (!url) {
    return {
      ok: false,
      message: UI_TEXT[lang].defaultBanner
    };
  }

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const csvText = await response.text();
    const lines = csvText.split(/\r?\n/).slice(1);
    const sheetBank = {};
    let totalLoaded = 0;

    lines.forEach((line) => {
      if (!line.trim()) return;
      const [topicId, question, optA, optB, optC, optD, rawAnswer, explanation, rawGameStyle] = parseCSVRow(line);
      if (!topicId || !question || !optA || !optB) return;

      const styleKey = (rawGameStyle || "").trim().toLowerCase();
      if (TOPICS[topicId] && STYLE_LABELS[styleKey]) {
        TOPICS[topicId].genreType = styleKey;
        TOPICS[topicId].genreLabel = STYLE_LABELS[styleKey];
      }

      const options = [optA, optB, optC, optD].filter(Boolean);

      let resolvedAnswer = rawAnswer;
      const letterMap = { A: optA, B: optB, C: optC, D: optD };
      if (rawAnswer && letterMap[rawAnswer.toUpperCase()]) {
        resolvedAnswer = letterMap[rawAnswer.toUpperCase()];
      }

      if (!sheetBank[topicId]) sheetBank[topicId] = [];
      sheetBank[topicId].push({
        q: question,
        options,
        answer: resolvedAnswer,
        explanation: explanation || (lang === "bm" ? "Syabas!" : "Great effort!")
      });
      totalLoaded++;
    });

    let updatedTopics = 0;
    Object.keys(sheetBank).forEach((topicId) => {
      if (TOPICS[topicId] && sheetBank[topicId].length > 0) {
        TOPICS[topicId].questions[lang] = sheetBank[topicId];
        updatedTopics++;
      }
    });

    if (totalLoaded === 0) {
      return {
        ok: false,
        message: lang === "bm"
          ? "Helaian disambung, tetapi tiada baris sah ditemui. Menggunakan soalan sandaran."
          : "Sheet connected, but 0 valid rows found. Using built-in backup questions."
      };
    }

    return {
      ok: true,
      message: lang === "bm"
        ? `Berjaya memuatkan ${totalLoaded} soalan langsung merentas ${updatedTopics} topik dari Google Sheets!`
        : `Synced ${totalLoaded} live questions across ${updatedTopics} topic(s) from Google Sheets!`
    };
  } catch (err) {
    console.warn("Google Sheets fallback triggered:", err);
    return {
      ok: false,
      message: lang === "bm"
        ? "Luar talian atau pautan CSV tidak sah — menggunakan soalan sandaran terbina dalam."
        : "Offline or invalid CSV link — safely using built-in backup questions."
    };
  }
}
