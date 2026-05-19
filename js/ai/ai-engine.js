import { pickFallbackMove } from "./ai-fallback.js";
import { normalizeDifficultyKey, getDifficultyLabel, getDifficultyPreset } from "./difficulty.js";
import { state } from "../game/state.js";

export function getAIMove(chess, difficultyKey = "medium", aiColor = "b") {
  const normalized = normalizeDifficultyKey(difficultyKey);
  return pickFallbackMove(chess, normalized, aiColor);
}

export function describeDifficulty(key) {
  return getDifficultyLabel(key);
}

export function getAIPreset(key) {
  return getDifficultyPreset(key);
}