import { getPieceAt, isPromotionMove } from "../utils/helpers.js";

export function getLegalMovesForSquare(chess, square) {
  if (!square) return [];
  return chess.moves({ square, verbose: true }) ?? [];
}

export function canMoveTo(chess, from, to) {
  const legalMoves = getLegalMovesForSquare(chess, from);
  return legalMoves.find((move) => move.to === to) ?? null;
}

export function buildMoveObject(chess, from, to) {
  const piece = getPieceAt(chess, from);
  const move = canMoveTo(chess, from, to);
  if (!move) return null;

  const payload = { from, to };
  if (isPromotionMove(piece, to)) payload.promotion = "q";
  return payload;
}