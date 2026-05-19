export function getVerboseHistory(chess) {
  return chess.history({ verbose: true }) ?? [];
}

export function formatHistory(chess) {
  const history = getVerboseHistory(chess);
  const lines = [];

  for (let i = 0; i < history.length; i += 2) {
    const white = history[i];
    const black = history[i + 1];
    const turn = i / 2 + 1;
    const whiteMove = white ? notationOfMove(white) : "";
    const blackMove = black ? notationOfMove(black) : "";
    lines.push({
      turn,
      text: black ? `${turn}. ${whiteMove} ${blackMove}` : `${turn}. ${whiteMove}`,
    });
  }

  return lines;
}

export function notationOfMove(move) {
  if (!move) return "";
  if (move.san) return move.san;
  const parts = [move.from, move.to];
  if (move.promotion) parts.push(move.promotion);
  return parts.join("");
}