import { state } from "./state.js";
import { formatClock } from "../utils/helpers.js";
import { byId } from "../utils/dom.js";
import { t } from "../utils/i18n.js";

let interval = null;

export function resetClocks(seconds = state.settings.clockSeconds) {
  state.clocks.w = seconds;
  state.clocks.b = seconds;
  renderClocks();
}

export function renderClocks() {
  const white = byId("whiteClock");
  const black = byId("blackClock");
  if (white) white.textContent = formatClock(state.clocks.w);
  if (black) black.textContent = formatClock(state.clocks.b);
}

export function setTimerEnabled(enabled) {
  state.timerEnabled = enabled;
  const btn = byId("timerToggleBtn");
  if (btn) btn.textContent = enabled ? t("timerOn") : t("timerOff");
  const hint = byId("clockHint");
  if (hint) hint.textContent = enabled ? t("timersActive") : t("timersOff");
  if (enabled) startTimer();
  else stopTimer();
}

export function startTimer() {
  stopTimer();
  state.lastTickAt = Date.now();
  interval = setInterval(() => {
    if (!state.timerEnabled || !state.chess || state.gameOver) return;

    const side = state.chess.turn();
    state.clocks[side] = Math.max(0, state.clocks[side] - 1);
    renderClocks();

    if (state.clocks[side] <= 0) {
      state.gameOver = true;
      state.statusText = t("timeOut", { side: side === "w" ? t("white") : t("black") });
    }
  }, 1000);
}

export function stopTimer() {
  if (interval) clearInterval(interval);
  interval = null;
}

export function switchTimerOnMove() {
  if (!state.timerEnabled) return;
  renderClocks();
}
