import { FILES } from "./constants.js";

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function squareToIndex(square) {
  const file = FILES.indexOf(square[0]);
  const rank = 8 - Number(square[1]);
  return { file, rank };
}

export function getPieceAt(chess, square) {
  const { file, rank } = squareToIndex(square);
  const board = chess.board();
  return board?.[rank]?.[file] ?? null;
}

export function isPromotionMove(piece, toSquare) {
  if (!piece || piece.type !== "p") return false;
  return (piece.color === "w" && toSquare[1] === "8") || (piece.color === "b" && toSquare[1] === "1");
}

export function createElement(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "className") el.className = value;
    else if (key === "text") el.textContent = value;
    else if (key.startsWith("data-")) el.setAttribute(key, value);
    else if (key in el) el[key] = value;
    else el.setAttribute(key, value);
  }
  for (const child of children) {
    if (typeof child === "string") {
      el.insertAdjacentHTML("beforeend", child);
    } else if (child) {
      el.appendChild(child);
    }
  }
  return el;
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function cloneFen(chess) {
  return chess.fen();
}