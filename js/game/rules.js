import { PIECE_VALUE } from "../utils/constants.js";
import { TRANSLATIONS } from "../utils/i18n.js";

function localText(language, key) {
  const safe = language === "en" ? "en" : "id";
  return TRANSLATIONS[safe][key] ?? TRANSLATIONS.en[key] ?? key;
}

function fillTemplate(text, replacements = {}) {
  return Object.entries(replacements).reduce(
    (next, [key, value]) => next.replaceAll(`{${key}}`, value),
    text
  );
}

export function getCurrentTurn(chess, language = "id") {
  return chess.turn() === "w" ? localText(language, "white") : localText(language, "black");
}

export function isGameOver(chess) {
  return Boolean(
    chess.isGameOver?.() ||
    chess.isCheckmate?.() ||
    chess.isStalemate?.() ||
    chess.isDraw?.()
  );
}

export function getKingSquare(chess, color) {
  const board = chess.board();
  for (let rank = 0; rank < 8; rank += 1) {
    for (let file = 0; file < 8; file += 1) {
      const piece = board[rank][file];
      if (piece && piece.type === "k" && piece.color === color) {
        const fileChar = "abcdefgh"[file];
        const rankChar = String(8 - rank);
        return `${fileChar}${rankChar}`;
      }
    }
  }
  return null;
}

export function getGameStatus(chess, language = "id") {
  if (chess.isCheckmate?.()) return localText(language, "checkmate");
  if (chess.isStalemate?.()) return localText(language, "stalemate");
  if (chess.isDraw?.()) return localText(language, "draw");
  if (chess.isCheck?.()) return localText(language, "check");
  return localText(language, "playing");
}

export function buildStatusMessage(chess, mode, aiBusy = false, language = "id") {
  const turn = getCurrentTurn(chess, language);
  if (aiBusy) return localText(language, "aiThinking");
  if (chess.isCheckmate?.()) return fillTemplate(localText(language, "checkmated"), { turn });
  if (chess.isStalemate?.()) return localText(language, "stalemateStatus");
  if (chess.isDraw?.()) return localText(language, "drawStatus");
  if (chess.isCheck?.()) return fillTemplate(localText(language, "checkStatus"), { turn });
  return fillTemplate(localText(language, "toMove"), { turn });
}

export function evaluateMaterial(chess, aiColor) {
  const board = chess.board();
  let score = 0;

  for (const row of board) {
    for (const piece of row) {
      if (!piece) continue;
      const value = PIECE_VALUE[piece.type] ?? 0;
      score += piece.color === aiColor ? value : -value;
    }
  }

  return score;
}
