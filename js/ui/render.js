import { state } from "../game/state.js";
import { PIECE_UNICODE } from "../utils/constants.js";
import { byId, clear } from "../utils/dom.js";
import { getBoardMatrix, squareColor } from "../game/board.js";
import { formatHistory } from "../game/history.js";
import { getHighlightedSquares } from "./highlights.js";
import { buildStatusMessage, getCurrentTurn, getGameStatus, getKingSquare } from "../game/rules.js";
import { difficultyLabel, modeLabel as getModeLabel, t } from "../utils/i18n.js";

export function renderAll() {
  renderBoard();
  renderSidebar();
  renderHeader();
  renderClocks();
  renderStaticText();
}

export function renderHeader() {
  const modeLabel = byId("modeLabel");
  const diffLabel = byId("difficultyLabel");
  const turnLabel = byId("turnLabel");
  const statusTitle = byId("statusTitle");
  const statePill = byId("gameStatePill");

  if (modeLabel) modeLabel.textContent = getModeLabel(state.mode);
  if (diffLabel) diffLabel.textContent = difficultyLabel(state.difficulty);
  if (turnLabel) turnLabel.textContent = getCurrentTurn(state.chess, state.language);
  if (statusTitle) statusTitle.textContent = buildStatusMessage(state.chess, state.mode, state.aiBusy, state.language);
  if (statePill) statePill.textContent = getGameStatus(state.chess, state.language);

  syncChoiceButtons("[data-mode]", state.mode, "mode");
  syncChoiceButtons("[data-difficulty]", state.difficulty, "difficulty");
  syncChoiceButtons("[data-language]", state.language, "language");
}

function syncChoiceButtons(selector, activeValue, dataKey) {
  document.querySelectorAll(selector).forEach((btn) => {
    const isActive = btn.dataset[dataKey] === activeValue;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

export function renderClocks() {
  const white = byId("whiteClock");
  const black = byId("blackClock");
  if (white) white.textContent = formatTime(state.clocks.w);
  if (black) black.textContent = formatTime(state.clocks.b);
}

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function renderSidebar() {
  const historyList = byId("historyList");
  const clockHint = byId("clockHint");
  const timerBtn = byId("timerToggleBtn");

  if (historyList) {
    clear(historyList);
    const history = formatHistory(state.chess);
    for (const row of history) {
      const li = document.createElement("li");
      li.textContent = row.text;
      historyList.appendChild(li);
    }
  }

  if (clockHint) {
    clockHint.textContent = state.timerEnabled ? t("timersActive") : t("timersOff");
  }

  if (timerBtn) {
    timerBtn.textContent = state.timerEnabled ? t("timerOn") : t("timerOff");
  }
}

function renderStaticText() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.textContent = getModeLabel(btn.dataset.mode);
  });

  document.querySelectorAll("[data-difficulty]").forEach((btn) => {
    btn.textContent = difficultyLabel(btn.dataset.difficulty);
  });
}

export function renderBoard() {
  const board = byId("board");
  if (!board || !state.chess) return;

  const matrix = getBoardMatrix(state.flipped);
  const legalMoves = state.legalMoves ?? [];
  const highlight = getHighlightedSquares(state.chess, state.selectedSquare, legalMoves);
  const lastFrom = state.lastMove?.from ?? null;
  const lastTo = state.lastMove?.to ?? null;
  const kingSquare = highlight.kingSquare;

  clear(board);

  for (const row of matrix) {
    for (const square of row) {
      const piece = getPieceOnSquare(square);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = `square ${squareColor(square)}${highlight.selected.includes(square) ? " selected" : ""}${highlight.moves.includes(square) ? " legal" : ""}${highlight.captures.includes(square) ? " capture" : ""}${square === lastFrom || square === lastTo ? " last-move" : ""}${square === kingSquare ? " check" : ""}`;
      cell.dataset.square = square;
      cell.setAttribute("aria-label", square);

      const file = square[0];
      const rank = square[1];

      if ((square === "a1" || square === "h8" || square === "a8" || square === "h1")) {
        const rankLabel = document.createElement("span");
        rankLabel.className = "coord rank";
        rankLabel.textContent = rank;
        cell.appendChild(rankLabel);
      }

      if (piece) {
        const pieceSpan = document.createElement("span");
        pieceSpan.className = "piece";
        pieceSpan.textContent = PIECE_UNICODE[piece.color][piece.type];
        cell.appendChild(pieceSpan);
      }

      const fileLabel = document.createElement("span");
      fileLabel.className = "coord file";
      fileLabel.textContent = file;
      cell.appendChild(fileLabel);

      board.appendChild(cell);
    }
  }
}

function getPieceOnSquare(square) {
  const board = state.chess.board();
  const fileIndex = "abcdefgh".indexOf(square[0]);
  const rankIndex = 8 - Number(square[1]);
  return board?.[rankIndex]?.[fileIndex] ?? null;
}
