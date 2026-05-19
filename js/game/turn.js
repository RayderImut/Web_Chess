export function turnColor(chess) {
  return chess.turn();
}

export function turnLabel(chess) {
  return chess.turn() === "w" ? "White" : "Black";
}