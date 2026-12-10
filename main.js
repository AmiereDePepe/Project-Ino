// =========================================================
// MAIN APP CONTROLLER (STATE, NAVIGATION & PER-TOPIC BACKGROUNDS)
// =========================================================

const AppState = {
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

function updateHUD() {
  document.getElementById("hud-player-name").textContent = AppState.playerName;
  document.getElementById("hud-avatar-badge").textContent = AppState.gender === "girl" ? "👧" : "👦";
  document.getElementById("hud-xp").textContent = AppState.xp;
  document.getElementById("hud-coins").textContent = AppState.coins;

  const level = Math.floor(AppState.xp / 100) + 1;
  document.getElementById("hud-player-level").textContent = `Level ${level} • Year 4 Explorer`;
}

// Render Topic Boxes on the World Map (with optional per-topic cardBg)
function renderTopicsGrid() {
  const grid = document.getElementById("topics-grid");
  grid.innerHTML = "";

  Object.values(TOPICS).forEach((topic) => {
    const card = document.createElement("div");
    card.className = "topic-card";
    if (topic.cardBg) {
      card.style.background = topic.cardBg;
    }

    const subjectClass = topic.subject.toLowerCase() === "math" ? "subject-math" : "subject-science";

    card.innerHTML = `
      <div>
        <div class="topic-top">
          <span class="topic-icon">${topic.icon}</span>
          <span class="subject-tag ${subjectClass}">${topic.subject} • ${topic.questions.length} Qs</span>
        </div>
        <h3>${topic.title}</h3>
        <p class="topic-subtitle">${topic.subtitle}</p>
      </div>
      <div>
        <span class="genre-pill">🎮 ${topic.genreLabel}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      SoundFX.click();
      startTopicArena(topic.id);
    });

    grid.appendChild(card);
  });
}

// Start Selected Topic Mini-Game & apply its custom full-page background
function startTopicArena(topicId) {
  AppState.activeTopicId = topicId;
  AppState.currentIndex = 0;
  AppState.score = 0;

  const topic = TOPICS[topicId];
  if (topic.background) {
    document.body.style.background = topic.background;
  }

  document.getElementById("world-map-view").classList.add("hidden");
  document.getElementById("game-arena-view").classList.remove("hidden");

  document.getElementById("arena-genre-tag").textContent = topic.genreLabel;
  document.getElementById("arena-topic-title").textContent = topic.title;
  document.getElementById("q-total").textContent = topic.questions.length;

  renderCurrentQuestion();
}

function exitArenaToWorldMap() {
  document.body.style.background = ""; // Reset back to default World Map background
  document.getElementById("game-arena-view").classList.add("hidden");
  document.getElementById("world-map-view").classList.remove("hidden");
}

function renderCurrentQuestion() {
  const topic = TOPICS[AppState.activeTopicId];
  const qObj = topic.questions[AppState.currentIndex];

  document.getElementById("q-current").textContent = AppState.currentIndex + 1;
  document.getElementById("question-text").textContent = qObj.q;

  const feedbackBox = document.getElementById("feedback-box");
  feedbackBox.classList.add("hidden");

  GenreEngine.renderStage(topic.genreType, {
    playerName: AppState.playerName,
    gender: AppState.gender,
    score: AppState.score,
    total: topic.questions.length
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
    feedbackMsg.innerHTML = `✅ <strong>Awesome!</strong> ${qObj.explanation}`;
  } else {
    SoundFX.wrong();
    clickedBtn.classList.add("wrong");
    allBtns.forEach((b) => {
      if (b.textContent.trim().toLowerCase() === qObj.answer.trim().toLowerCase()) {
        b.classList.add("correct");
      }
    });
    feedbackMsg.innerHTML = `❌ <strong>Not quite!</strong> Correct answer: <strong>${qObj.answer}</strong>. ${qObj.explanation}`;
  }

  const topic = TOPICS[AppState.activeTopicId];
  GenreEngine.renderStage(topic.genreType, {
    playerName: AppState.playerName,
    gender: AppState.gender,
    score: AppState.score,
    total: topic.questions.length
  });

  feedbackBox.classList.remove("hidden");
}

// ==================== EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", async () => {
  const nameInput = document.getElementById("player-name-input");
  document.getElementById("btn-random-name").addEventListener("click", () => {
    SoundFX.click();
    const pick = RANDOM_MALAYSIAN_NAMES[Math.floor(Math.random() * RANDOM_MALAYSIAN_NAMES.length)];
    nameInput.value = pick;
  });

  document.getElementById("btn-to-gender").addEventListener("click", () => {
    SoundFX.click();
    const entered = nameInput.value.trim();
    AppState.playerName = entered || "Junior Explorer";
    document.getElementById("display-name-greeting").textContent = AppState.playerName;
    showScreen("gender");
  });

  const charCards = document.querySelectorAll(".character-card");
  const startWorldBtn = document.getElementById("btn-start-world");

  charCards.forEach((card) => {
    card.addEventListener("click", () => {
      SoundFX.click();
      charCards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      AppState.gender = card.dataset.gender;
      startWorldBtn.disabled = false;
      startWorldBtn.textContent = `PLAY AS ${AppState.gender.toUpperCase()} EXPLORER ➜`;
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
    if (AppState.currentIndex + 1 < topic.questions.length) {
      AppState.currentIndex++;
      renderCurrentQuestion();
    } else {
      alert(`🎉 Quest Complete, ${AppState.playerName}! You scored ${AppState.score}/${topic.questions.length}!`);
      exitArenaToWorldMap();
    }
  });

  const soundBtn = document.getElementById("btn-sound");
  soundBtn.addEventListener("click", () => {
    SoundFX.enabled = !SoundFX.enabled;
    soundBtn.textContent = SoundFX.enabled ? "🔊 Sound ON" : "🔇 Sound OFF";
  });

  // Google Sheets Modal & Auto-Sync
  const modal = document.getElementById("sheet-modal");
  const urlInput = document.getElementById("sheet-url-input");
  const syncLog = document.getElementById("sheet-sync-log");
  const banner = document.getElementById("sheet-status-banner");

  const savedUrl = localStorage.getItem("tahun4_sheet_url") || DEFAULT_GOOGLE_SHEET_CSV_URL;
  urlInput.value = savedUrl;

  if (savedUrl) {
    const res = await loadQuestionsFromGoogleSheets(savedUrl);
    banner.textContent = res.message;
  }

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
    const newUrl = urlInput.value.trim();
    localStorage.setItem("tahun4_sheet_url", newUrl);
    syncLog.textContent = "Syncing with Google Sheets...";
    const res = await loadQuestionsFromGoogleSheets(newUrl);
    syncLog.textContent = res.message;
    banner.textContent = res.message;
    renderTopicsGrid();
  });
});
