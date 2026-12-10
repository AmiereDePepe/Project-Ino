// =========================================================
// GOOGLE SHEETS LIVE CSV LOADER WITH AUTOMATIC FALLBACK
// =========================================================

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

async function loadQuestionsFromGoogleSheets(csvUrl) {
  const url = (csvUrl || "").trim();
  if (!url) {
    return { ok: false, message: "Using built-in Year 4 KSSR questions (No Google Sheet URL set)." };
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
      const [topicId, question, optA, optB, optC, optD, rawAnswer, explanation] = parseCSVRow(line);
      if (!topicId || !question || !optA || !optB) return;

      const options = [optA, optB, optC, optD].filter(Boolean);

      // Support typing either "A"/"B"/"C"/"D" or the exact answer text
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
        explanation: explanation || "Great effort!"
      });
      totalLoaded++;
    });

    let updatedTopics = 0;
    Object.keys(sheetBank).forEach((topicId) => {
      if (TOPICS[topicId] && sheetBank[topicId].length > 0) {
        TOPICS[topicId].questions = sheetBank[topicId];
        updatedTopics++;
      }
    });

    if (totalLoaded === 0) {
      return { ok: false, message: "Sheet connected, but 0 valid rows found. Using built-in backup questions." };
    }

    return {
      ok: true,
      message: `Synced ${totalLoaded} live questions across ${updatedTopics} topic(s) from Google Sheets!`
    };
  } catch (err) {
    console.warn("Google Sheets fallback triggered:", err);
    return {
      ok: false,
      message: "Offline or invalid CSV link — safely using built-in backup questions."
    };
  }
}
