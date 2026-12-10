// =========================================================
// MULTI-GENRE VISUAL STAGE ENGINES (EN / BM)
// =========================================================

const GenreEngine = {
  renderStage(genreType, state) {
    const stage = document.getElementById("visual-stage");
    stage.className = `visual-stage stage-${genreType}`;
    const isBM = state.lang === "bm";

    const heroEmoji = state.gender === "girl" ? "👧" : "👦";
    const progressPct = Math.round((state.score / state.total) * 100);
    const enemyHpPct = Math.max(0, 100 - progressPct);

    if (genreType === "racing") {
      stage.innerHTML = `
        <div class="stage-entity" style="transform: translateX(${progressPct * 0.9}px)">
          <span class="stage-sprite">🏎️💨</span>
          <strong>${isBM ? `Kereta Turbo ${state.playerName}` : `${state.playerName}'s Turbo Car`}</strong>
        </div>
        <div class="stage-entity">
          <span class="stage-sprite">🏁</span>
          <strong>${isBM ? "Penamat KL–Pulau Pinang" : "KL–Penang Finish"}</strong>
        </div>
      `;
    } else if (genreType === "td") {
      stage.innerHTML = `
        <div class="stage-entity">
          <span class="stage-sprite">🏰</span>
          <strong>${isBM ? "Menara Kristal" : "Crystal Tower"}</strong>
        </div>
        <div class="stage-entity">
          <span class="stage-sprite">${enemyHpPct > 0 ? "👾" : "💥"}</span>
          <strong>${isBM ? "Gelombang Goblin Matematik" : "Math Goblin Wave"}</strong>
          <div class="hp-bar-wrap"><div class="hp-bar-fill" style="width:${enemyHpPct}%; background:#ef4444;"></div></div>
        </div>
      `;
    } else if (genreType === "tycoon") {
      stage.innerHTML = `
        <div class="stage-entity">
          <span class="stage-sprite">🏮</span>
          <strong>${isBM ? `Gerai ${state.playerName}` : `${state.playerName}'s Stall`}</strong>
        </div>
        <div class="stage-entity">
          <span class="stage-sprite">🪙💰</span>
          <strong>${isBM ? `Jualan Gerai: RM ${state.score * 25}` : `Stall Revenue: RM ${state.score * 25}`}</strong>
        </div>
      `;
    } else if (genreType === "rpg") {
      stage.innerHTML = `
        <div class="stage-entity">
          <span class="stage-sprite">${heroEmoji}⚔️</span>
          <strong>${state.playerName}</strong>
        </div>
        <div class="stage-entity">
          <span class="stage-sprite">${enemyHpPct > 0 ? "🤖" : "✨"}</span>
          <strong>${isBM ? "Raja Jerebu (Bos)" : "Smog Overlord Boss"}</strong>
          <div class="hp-bar-wrap"><div class="hp-bar-fill" style="width:${enemyHpPct}%; background:#a855f7;"></div></div>
        </div>
      `;
    } else if (genreType === "eco") {
      stage.innerHTML = `
        <div class="stage-entity">
          <span class="stage-sprite">🌻🌿</span>
          <strong>${isBM ? "Penjaga Taman Negara" : "Taman Negara Guard"}</strong>
        </div>
        <div class="stage-entity">
          <span class="stage-sprite">${enemyHpPct > 0 ? "🦾" : "🦋"}</span>
          <strong>${isBM ? "Ancaman Hutan" : "Forest Threat"}</strong>
          <div class="hp-bar-wrap"><div class="hp-bar-fill" style="width:${enemyHpPct}%; background:#22c55e;"></div></div>
        </div>
      `;
    } else {
      stage.innerHTML = `
        <div class="stage-entity" style="transform: translateX(${progressPct * 0.6}px)">
          <span class="stage-sprite">🛸</span>
          <strong>${isBM ? `Kapal Angkasa ${state.playerName}` : `Starship ${state.playerName}`}</strong>
        </div>
        <div class="stage-entity">
          <span class="stage-sprite">${enemyHpPct > 0 ? "☄️" : "🌟"}</span>
          <strong>${isBM ? "Lingkaran Meteor" : "Meteor Belt"}</strong>
        </div>
      `;
    }
  }
};
