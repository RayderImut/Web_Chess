import { getDifficultyPreset } from "./difficulty.js";
import { evaluateMaterial } from "../game/rules.js";

function minimax(chess, depth, aiColor, alpha = -Infinity, beta = Infinity) {
  if (depth <= 0 || chess.isGameOver?.()) {
    return evaluateMaterial(chess, aiColor);
  }

  const moves = chess.moves({ verbose: true }) ?? [];
  if (moves.length === 0) return evaluateMaterial(chess, aiColor);

  const maximizing = chess.turn() === aiColor;
  let bestScore = maximizing ? -Infinity : Infinity;

  for (const move of moves) {
    const clone = new window.Chess(chess.fen());
    clone.move(move);
    const score = minimax(clone, depth - 1, aiColor, alpha, beta);

    if (maximizing) {
      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, bestScore);
      if (beta <= alpha) break;
    } else {
      bestScore = Math.min(bestScore, score);
      beta = Math.min(beta, bestScore);
      if (beta <= alpha) break;
    }
  }

  return bestScore;
}

export function pickFallbackMove(chess, difficultyKey = "medium", aiColor = "b") {
  const preset = getDifficultyPreset(difficultyKey);
  const moves = chess.moves({ verbose: true }) ?? [];
  if (moves.length === 0) return null;

  if (preset.depth <= 0) {
    const captureMoves = moves.filter((m) => Boolean(m.captured));
    const pool = captureMoves.length ? captureMoves : moves;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const scored = moves.map((move) => {
    const clone = new window.Chess(chess.fen());
    clone.move(move);
    const score = minimax(clone, preset.depth - 1, aiColor);
    return { move, score };
  });

  scored.sort((a, b) => (chess.turn() === aiColor ? b.score - a.score : a.score - b.score));

  const randomness = preset.randomness ?? 0;
  if (Math.random() < randomness && scored.length > 1) {
    const top = scored.slice(0, Math.min(4, scored.length));
    return top[Math.floor(Math.random() * top.length)].move;
  }

  return scored[0]?.move ?? moves[0];
}