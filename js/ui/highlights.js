import { getKingSquare } from "../game/rules.js";

export function getHighlightedSquares(chess, selectedSquare, legalMoves) {
  const selected = selectedSquare ? [selectedSquare] : [];
  const moves = legalMoves.map((m) => m.to);
  const captures = legalMoves.filter((m) => Boolean(m.captured)).map((m) => m.to);
  const kingSquare = chess.isCheck?.() ? getKingSquare(chess, chess.turn()) : null;

  return {
    selected,
    moves,
    captures,
    kingSquare,
    lastMoveFrom: null,
    lastMoveTo: null,
  };
}