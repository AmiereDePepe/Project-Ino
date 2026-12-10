// =========================================================
// MAIN APP CONTROLLER (BILINGUAL EN/BM, NAVIGATION & BACKGROUNDS)
// =========================================================

const AppState = {
  lang: "en",
  playerName: "",
  gender: null,
  xp: 0,
  coins: 0,
  activeTopicId: null,
  currentIndex: 0,
  score: 0
};

const screens = {
  name: document.getElementById("screen-name"),
  gender: document.getElementById("screen-gender"),
  world: document.getElementById("screen-world")
};

function showScreen(screenKey) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[screenKey].classList.add("active");
}

function getActiveQuestions(topic) {
  const list = topic.questions[AppState.lang];
  return (list && list.length > 0) ? list : topic.questions.en;
}

function updateHUD() {
  const t = UI_TEXT[AppState.lang];
  document.getElementById("hud-player-name").textContent = AppState.playerName;
  document.getElementById("hud-avatar-badge").textContent = AppState.gender === "girl" ? "👧" : "👦";
  document.getElementById("hud-xp").textContent = AppState.xp;
  document.getElementById("hud-coins").textContent = AppState.coins;
  document.getElementById("ui-coins-label").textContent = t.coinsLabel;
  document.getElementById("btn-switch-hero").textContent = t.switchHero;

  const level = Math.floor(AppState.xp / 100) + 1;
  document.getElementById("hud-player-level").textContent = `Level ${level} • ${t.levelLabel}`;
}

function applyLanguageUI() {
  const t = UI_TEXT[AppState.lang];

  // Sync top button & start screen toggle pills
  document.getElementById("btn-lang").textContent = AppState.lang === "en" ? "🌐 BM / EN" : "🌐 EN / BM";
  document.getElementById("choice-en").classList.toggle("active", AppState.lang === "en");
  document.getElementById("choice-bm").classList.toggle("active", AppState.lang === "bm");

  // Screen 1
  document.getElementById("ui-subtitle-tag").textContent = t.subtitleTag;
  document.getElementById("ui-game-desc").textContent = t.gameDesc;
  document.getElementById("ui-step1-label").textContent = t.step1Label;
  document.getElementById("player-name-input").placeholder = t.namePlaceholder;
  document.getElementById("btn-random-name").textContent = t.randomBtn;
  document.getElementById("btn-to-gender").textContent = t.continueBtn;

  // Screen 2
  document.getElementById("ui-step2-tag").textContent = t.step2Tag;
  document.getElementById("ui-welcome-prefix").textContent = t.welcomePrefix;
  document.getElementById("ui-choose-sub").textContent = t.chooseSub;
  document.getElementById("ui-ribbon-boy").textContent = t.selectedRibbon;
  document.getElementById("ui-ribbon-girl").textContent = t.selectedRibbon;
  document.getElementById("ui-boy-label").textContent = t.boyLabel;
  document.getElementById("ui-boy-role").textContent = t.boyRole;
  document.getElementById("ui-girl-label").textContent = t.girlLabel;
  document.getElementById("ui-girl-role").textContent = t.girlRole;
  document.getElementById("btn-back-name").textContent = t.backName;

  const startWorldBtn = document.getElementById("btn-start-world");
  if (!AppState.gender) {
    startWorldBtn.textContent = t.selectCharDisabled;
  } else {
    startWorldBtn.textContent = AppState.gender === "girl" ? t.playAsGirl : t.playAsBoy;
  }

  // Screen 3 & Arena
  document.getElementById("ui-world-header").textContent = t.worldHeader;
  document.getElementById("btn-exit-arena").textContent = t.backWorld;
  document.getElementById("ui-q-label").textContent = t.qLabel;
  document.getElementById("btn-next-question").textContent = t.nextBtn;

  if (AppState.playerName) updateHUD();
  renderTopicsGrid();

  // If currently inside an active mini-game arena, refresh active question & stage labels
  if (AppState.activeTopicId && !document.getElementById("game-arena-view").classList.contains("hidden")) {
    const topic = TOPICS[AppState.activeTopicId];
    document.getElementById("arena-genre-tag").textContent = topic.genreLabel[AppState.lang];
    document.getElementById("arena-topic-title").textContent = topic.title[AppState.lang];
    renderCurrentQuestion();
  }
}

function renderTopicsGrid() {
  const grid = document.getElementById("topics-grid");
  const t = UI_TEXT[AppState.lang];
  grid.innerHTML = "";

  Object.values(TOPICS).forEach((topic) => {
    const card = document.createElement("div");
    card.className = "topic-card";
    if (topic.cardBg) {
      card.style.background = topic.cardBg;
    }

    const questionsList = getActiveQuestions(topic);
    const subjectClass = topic.subject.toLowerCase() === "math" ? "subject-math" : "subject-science";
    const subjectLabel = t.subjects[topic.subject] || topic.subject;

    card.innerHTML = `
      <div>
        <div class="topic-top">
          <span class="topic-icon">${topic.icon}</span>
          <span class="subject-tag ${subjectClass}">${subjectLabel} • ${questionsList.length} ${t.qsUnit}</span>
        </div>
        <h3>${topic.title[AppState.lang]}</h3>
        <p class="topic-subtitle">${topic.subtitle[AppState.lang]}</p>
      </div>
      <div>
        <span class="genre-pill">🎮 ${topic.genreLabel[AppState.lang]}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      SoundFX.click();
      startTopicArena(topic.id);
    });

    grid.appendChild(card);
  });
}

function startTopicArena(topicId) {
  AppState.activeTopicId = topicId;
  AppState.currentIndex = 0;
  AppState.score = 0;

  const topic = TOPICS[topicId];
  const questionsList = getActiveQuestions(topic);

  if (topic.background) {
    document.body.style.background = topic.background;
  }

  document.getElementById("world-map-view").classList.add("hidden");
  document.getElementById("game-arena-view").classList.remove("hidden");

  document.getElementById("arena-genre-tag").textContent = topic.genreLabel[AppState.lang];
  document.getElementById("arena-topic-title").textContent = topic.title[AppState.lang];
  document.getElementById("q-total").textContent = questionsList.length;

  renderCurrentQuestion();
}

function exitArenaToWorldMap() {
  document.body.style.background = "";
  AppState.activeTopicId = null;
  document.getElementById("game-arena-view").classList.add("hidden");
  document.getElementById("world-map-view").classList.remove("hidden");
}

function renderCurrentQuestion() {
  const topic = TOPICS[AppState.activeTopicId];
  const questionsList = getActiveQuestions(topic);
  const qObj = questionsList[AppState.currentIndex];

  document.getElementById("q-current").textContent = AppState.currentIndex + 1;
  document.getElementById("q-total").textContent = questionsList.length;
  document.getElementById("question-text").textContent = qObj.q;

  const feedbackBox = document.getElementById("feedback-box");
  feedbackBox.classList.add("hidden");

  GenreEngine.renderStage(topic.genreType, {
    lang: AppState.lang,
    playerName: AppState.playerName,
    gender: AppState.gender,
    score: AppState.score,
    total: questionsList.length
  });

  const optionsGrid = document.getElementById("options-grid");
  optionsGrid.innerHTML = "";

  qObj.options.forEach((optText) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => handleAnswer(btn, optText, qObj));
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(clickedBtn, chosenText, qObj) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  const t = UI_TEXT[AppState.lang];
  const isCorrect = chosenText.trim().toLowerCase() === qObj.answer.trim().toLowerCase();
  const feedbackBox = document.getElementById("feedback-box");
  const feedbackMsg = document.getElementById("feedback-msg");

  if (isCorrect) {
    SoundFX.correct();
    clickedBtn.classList.add("correct");
    AppState.score++;
    AppState.xp += 25;
    AppState.coins += 10;
    updateHUD();
    feedbackMsg.innerHTML = `${t.awesomePrefix} ${qObj.explanation}`;
  } else {
    SoundFX.wrong();
    clickedBtn.classList.add("wrong");
    allBtns.forEach((b) => {
      if (b.textContent.trim().toLowerCase() === qObj.answer.trim().toLowerCase()) {
        b.classList.add("correct");
      }
    });
    feedbackMsg.innerHTML = `${t.wrongPrefix} <strong>${qObj.answer}</strong>. ${qObj.explanation}`;
  }

  const topic = TOPICS[AppState.activeTopicId];
  const questionsList = getActiveQuestions(topic);
  GenreEngine.renderStage(topic.genreType, {
    lang: AppState.lang,
    playerName: AppState.playerName,
    gender: AppState.gender,
    score: AppState.score,
    total: questionsList.length
  });

  feedbackBox.classList.remove("hidden");
}

// ==================== EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", async () => {
  const banner = document.getElementById("sheet-status-banner");
  const urlInputEn = document.getElementById("sheet-url-input-en");
  const urlInputBm = document.getElementById("sheet-url-input-bm");

  const savedEn = localStorage.getItem("tahun4_sheet_url_en") || DEFAULT_GOOGLE_SHEET_CSV_URL_EN;
  const savedBm = localStorage.getItem("tahun4_sheet_url_bm") || DEFAULT_GOOGLE_SHEET_CSV_URL_BM;
  urlInputEn.value = savedEn;
  urlInputBm.value = savedBm;

  async function syncActiveLanguageSheet() {
    const activeUrl = AppState.lang === "bm"
      ? (localStorage.getItem("tahun4_sheet_url_bm") || DEFAULT_GOOGLE_SHEET_CSV_URL_BM)
      : (localStorage.getItem("tahun4_sheet_url_en") || DEFAULT_GOOGLE_SHEET_CSV_URL_EN);

    const res = await loadQuestionsFromGoogleSheets(activeUrl, AppState.lang);
    banner.textContent = res.message;
    return res;
  }

  async function setLanguage(newLang) {
    AppState.lang = newLang;
    applyLanguageUI();
    await syncActiveLanguageSheet();
    renderTopicsGrid();
  }

  // Language switchers (Top bar & Screen 1 chooser pills)
  document.getElementById("btn-lang").addEventListener("click", async () => {
    SoundFX.click();
    await setLanguage(AppState.lang === "en" ? "bm" : "en");
  });

  document.querySelectorAll(".lang-choice-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      SoundFX.click();
      await setLanguage(btn.dataset.lang);
    });
  });

  // Initial load
  applyLanguageUI();
  await syncActiveLanguageSheet();

  // Name entry
  const nameInput = document.getElementById("player-name-input");
  document.getElementById("btn-random-name").addEventListener("click", () => {
    SoundFX.click();
    const pick = RANDOM_MALAYSIAN_NAMES[Math.floor(Math.random() * RANDOM_MALAYSIAN_NAMES.length)];
    nameInput.value = pick;
  });

  document.getElementById("btn-to-gender").addEventListener("click", () => {
    SoundFX.click();
    const entered = nameInput.value.trim();
    AppState.playerName = entered || (AppState.lang === "bm" ? "Penjelajah Muda" : "Junior Explorer");
    document.getElementById("display-name-greeting").textContent = AppState.playerName;
    showScreen("gender");
  });

  // Gender character select
  const charCards = document.querySelectorAll(".character-card");
  const startWorldBtn = document.getElementById("btn-start-world");

  charCards.forEach((card) => {
    card.addEventListener("click", () => {
      SoundFX.click();
      charCards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      AppState.gender = card.dataset.gender;
      startWorldBtn.disabled = false;
      const t = UI_TEXT[AppState.lang];
      startWorldBtn.textContent = AppState.gender === "girl" ? t.playAsGirl : t.playAsBoy;
    });
  });

  document.getElementById("btn-back-name").addEventListener("click", () => {
    SoundFX.click();
    showScreen("name");
  });

  startWorldBtn.addEventListener("click", () => {
    SoundFX.correct();
    updateHUD();
    renderTopicsGrid();
    showScreen("world");
  });

  // World map & arena navigation
  document.getElementById("btn-switch-hero").addEventListener("click", () => {
    SoundFX.click();
    exitArenaToWorldMap();
    showScreen("gender");
  });

  document.getElementById("btn-exit-arena").addEventListener("click", () => {
    SoundFX.click();
    exitArenaToWorldMap();
  });

  document.getElementById("btn-next-question").addEventListener("click", () => {
    SoundFX.click();
    const topic = TOPICS[AppState.activeTopicId];
    const questionsList = getActiveQuestions(topic);
    if (AppState.currentIndex + 1 < questionsList.length) {
      AppState.currentIndex++;
      renderCurrentQuestion();
    } else {
      const t = UI_TEXT[AppState.lang];
      alert(t.questComplete(AppState.playerName, AppState.score, questionsList.length));
      exitArenaToWorldMap();
    }
  });

  // Sound toggle
  const soundBtn = document.getElementById("btn-sound");
  soundBtn.addEventListener("click", () => {
    SoundFX.enabled = !SoundFX.enabled;
    soundBtn.textContent = SoundFX.enabled ? "🔊 Sound ON" : "🔇 Sound OFF";
  });

  // Google Sheets Modal
  const modal = document.getElementById("sheet-modal");
  const syncLog = document.getElementById("sheet-sync-log");

  document.getElementById("btn-open-sheet-modal").addEventListener("click", () => {
    SoundFX.click();
    modal.classList.remove("hidden");
  });

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    SoundFX.click();
    modal.classList.add("hidden");
  });

  document.getElementById("btn-sync-sheet").addEventListener("click", async () => {
    SoundFX.click();
    localStorage.setItem("tahun4_sheet_url_en", urlInputEn.value.trim());
    localStorage.setItem("tahun4_sheet_url_bm", urlInputBm.value.trim());
    syncLog.textContent = AppState.lang === "bm" ? "Menyegerakkan dengan Google Sheets..." : "Syncing with Google Sheets...";
    const res = await syncActiveLanguageSheet();
    syncLog.textContent = res.message;
    renderTopicsGrid();
  });
});
