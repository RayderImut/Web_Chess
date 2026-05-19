import { byId, $$ } from "../utils/dom.js";

export function bindControlButtons(callbacks) {
  const {
    onRestart,
    onUndo,
    onHint,
    onFlip,
    onTimerToggle,
    onModeChange,
    onDifficultyChange,
    onLanguageChange,
  } = callbacks;

  byId("restartBtn")?.addEventListener("click", onRestart);
  byId("undoBtn")?.addEventListener("click", onUndo);
  byId("hintBtn")?.addEventListener("click", onHint);
  byId("flipBoardBtn")?.addEventListener("click", onFlip);
  byId("timerToggleBtn")?.addEventListener("click", onTimerToggle);

  $$("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => onModeChange(btn.dataset.mode));
  });

  $$("[data-difficulty]").forEach((btn) => {
    btn.addEventListener("click", () => onDifficultyChange(btn.dataset.difficulty));
  });

  $$("[data-language]").forEach((btn) => {
    btn.addEventListener("click", () => onLanguageChange(btn.dataset.language));
  });
}
