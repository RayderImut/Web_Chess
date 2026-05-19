import { state, attachChess, applySettings, syncStatePatch, resetTransientState, setDomRefs } from "../game/state.js";
import { loadSettings, saveSettings } from "./config.js";
import { bindHashListener, getModeFromHash, setModeHash } from "./router.js";
import { bindBoardEvents } from "../ui/board-ui.js";
import { bindControlButtons } from "../ui/controls.js";
import { renderAll } from "../ui/render.js";
import { applyTheme, bindThemeSwitcher } from "../ui/theme-switcher.js";
import { initToasts, showToast } from "../ui/notifications.js";
import { initModalSystem } from "../ui/modals.js";
import { initMobileUI } from "../ui/mobile-ui.js";
import { getAIMove } from "../ai/ai-engine.js";
import { getLegalMovesForSquare, buildMoveObject } from "../game/moves.js";
import { isGameOver, buildStatusMessage } from "../game/rules.js";
import { resetClocks, setTimerEnabled, switchTimerOnMove, stopTimer } from "../game/timer.js";
import { normalizeDifficultyKey } from "../ai/difficulty.js";
import { t } from "../utils/i18n.js";

function cacheDom() {
  return {
    board: document.getElementById("board"),
    historyList: document.getElementById("historyList"),
    modeLabel: document.getElementById("modeLabel"),
    difficultyLabel: document.getElementById("difficultyLabel"),
    turnLabel: document.getElementById("turnLabel"),
    statusTitle: document.getElementById("statusTitle"),
    gameStatePill: document.getElementById("gameStatePill"),
    clockHint: document.getElementById("clockHint"),
    whiteClock: document.getElementById("whiteClock"),
    blackClock: document.getElementById("blackClock"),
    modalRoot: document.getElementById("modalRoot"),
    toastRoot: document.getElementById("toastRoot"),
  };
}

export function bootstrapApp() {
  if (!window.Chess) {
    document.body.innerHTML = "<main style='padding:24px;color:white'>Chess library failed to load from CDN.</main>";
    return;
  }

  const settings = loadSettings();
  applySettings(settings);
  attachChess(new window.Chess());

  const dom = cacheDom();
  setDomRefs(dom);

  applyTheme(state.theme);
  resetClocks(state.settings.clockSeconds);
  setTimerEnabled(Boolean(state.timerEnabled));

  bindBoardEvents(handleSquareClick);
  bindControlButtons({
    onRestart: restartGame,
    onUndo: undoMove,
    onHint: showHint,
    onFlip: flipBoard,
    onTimerToggle: toggleTimer,
    onModeChange: changeMode,
    onDifficultyChange: changeDifficulty,
    onLanguageChange: changeLanguage,
  });

  bindThemeSwitcher(() => state, toggleTheme);
  initModalSystem();
  initToasts();
  initMobileUI();

  bindHashListener((mode) => {
    if (mode !== state.mode) changeMode(mode, false);
  });

  const hashMode = getModeFromHash();
  if (hashMode) changeMode(hashMode, false);

  renderAll();
  showToast(t("readyToastTitle"), t("readyToastMessage"));

  if (state.mode === "ai" && state.chess.turn() === state.aiColor) {
    scheduleAIMove();
  }
}

function persistSettings() {
  saveSettings({
    theme: state.theme,
    mode: state.mode,
    difficulty: state.difficulty,
    language: state.language,
    flipped: state.flipped,
    timerEnabled: state.timerEnabled,
    clockSeconds: state.settings.clockSeconds,
  });
}

function updateAfterStateChange() {
  state.statusText = buildStatusMessage(state.chess, state.mode, state.aiBusy, state.language);
  renderAll();
  persistSettings();
}

function changeMode(mode, syncHash = true) {
  const safe = ["local", "ai", "training"].includes(mode) ? mode : "local";
  syncStatePatch({ mode: safe, aiColor: safe === "ai" ? "b" : "b", aiBusy: false });
  state.settings.mode = safe;
  if (syncHash) setModeHash(safe);
  if (safe !== "ai") stopTimer();
  updateAfterStateChange();
}

function changeDifficulty(key) {
  const diff = normalizeDifficultyKey(key);
  syncStatePatch({ difficulty: diff });
  state.settings.difficulty = diff;
  updateAfterStateChange();
}

function changeLanguage(language) {
  const safe = language === "en" ? "en" : "id";
  syncStatePatch({ language: safe });
  state.settings.language = safe;
  updateAfterStateChange();
}

function toggleTheme(nextTheme) {
  state.theme = nextTheme;
  state.settings.theme = nextTheme;
  applyTheme(nextTheme);
  persistSettings();
}

function toggleTimer() {
  const enabled = !state.timerEnabled;
  state.settings.timerEnabled = enabled;
  setTimerEnabled(enabled);
  persistSettings();
}

function flipBoard() {
  state.flipped = !state.flipped;
  state.settings.flipped = state.flipped;
  updateAfterStateChange();
}

function restartGame() {
  state.chess = new window.Chess();
  resetTransientState();
  resetClocks(state.settings.clockSeconds);
  if (state.timerEnabled) setTimerEnabled(true);
  updateAfterStateChange();
  showToast(t("restartedToastTitle"), t("restartedToastMessage"));
}

function undoMove() {
  if (!state.chess) return;

  const steps = state.mode === "ai" ? 2 : 1;
  for (let i = 0; i < steps; i += 1) {
    const undone = state.chess.undo();
    if (!undone) break;
  }

  state.selectedSquare = null;
  state.legalMoves = [];
  state.gameOver = false;
  state.aiBusy = false;
  updateAfterStateChange();
  showToast(t("undoToastTitle"), t("undoToastMessage"));
}

function showHint() {
  if (state.gameOver || state.aiBusy) return;
  const move = getAIMove(state.chess, state.difficulty, state.chess.turn());
  if (!move) return;
  showToast(t("hintToastTitle"), `${move.from} -> ${move.to}`);
  state.hintSquare = move.to;
  state.legalMoves = getLegalMovesForSquare(state.chess, move.from);
  state.selectedSquare = move.from;
  renderAll();
}

function handleSquareClick(square) {
  if (!state.chess || state.gameOver || state.aiBusy) return;

  const piece = pieceAt(square);

  if (!state.selectedSquare) {
    if (!piece) return;
    if (piece.color !== state.chess.turn()) {
      showToast(
        t("wrongPieceTitle"),
        t("wrongPieceMessage", { turn: state.chess.turn() === "w" ? t("white") : t("black") })
      );
      return;
    }

    state.selectedSquare = square;
    state.legalMoves = getLegalMovesForSquare(state.chess, square);
    renderAll();
    return;
  }

  if (state.selectedSquare === square) {
    state.selectedSquare = null;
    state.legalMoves = [];
    renderAll();
    return;
  }

  if (piece && piece.color === state.chess.turn()) {
    state.selectedSquare = square;
    state.legalMoves = getLegalMovesForSquare(state.chess, square);
    renderAll();
    return;
  }

  const payload = buildMoveObject(state.chess, state.selectedSquare, square);
  if (!payload) {
    showToast(t("illegalMoveTitle"), t("illegalMoveDestination"));
    return;
  }

  const move = state.chess.move(payload);
  if (!move) {
    showToast(t("illegalMoveTitle"), t("illegalMoveRejected"));
    return;
  }

  state.lastMove = { from: move.from, to: move.to };
  state.selectedSquare = null;
  state.legalMoves = [];
  state.gameOver = isGameOver(state.chess);
  state.statusText = buildStatusMessage(state.chess, state.mode, state.aiBusy, state.language);
  switchTimerOnMove();
  updateAfterStateChange();

  if (state.gameOver) {
    showToast(t("gameOverTitle"), state.statusText);
    return;
  }

  if (state.mode === "ai" && state.chess.turn() === state.aiColor) {
    scheduleAIMove();
  }
}

function scheduleAIMove() {
  if (state.aiBusy || state.gameOver) return;
  state.aiBusy = true;
  renderAll();

  window.setTimeout(() => {
    const move = getAIMove(state.chess, state.difficulty, state.aiColor);
    if (move) {
      const applied = state.chess.move(move);
      if (applied) {
        state.lastMove = { from: applied.from, to: applied.to };
      }
    }
    state.aiBusy = false;
    state.gameOver = isGameOver(state.chess);
    state.selectedSquare = null;
    state.legalMoves = [];
    state.statusText = buildStatusMessage(state.chess, state.mode, state.aiBusy, state.language);
    updateAfterStateChange();

    if (state.gameOver) {
      showToast(t("gameOverTitle"), state.statusText);
    }
  }, 350);
}

function pieceAt(square) {
  const board = state.chess.board();
  const fileIndex = "abcdefgh".indexOf(square[0]);
  const rankIndex = 8 - Number(square[1]);
  return board?.[rankIndex]?.[fileIndex] ?? null;
}
