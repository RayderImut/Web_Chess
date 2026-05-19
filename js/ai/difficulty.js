import { DIFFICULTY_PRESETS, DIFFICULTY_LABELS } from "../utils/constants.js";

export function getDifficultyPreset(key) {
  return DIFFICULTY_PRESETS[key] ?? DIFFICULTY_PRESETS.medium;
}

export function getDifficultyLabel(key) {
  return DIFFICULTY_LABELS[key] ?? "Medium";
}

export function normalizeDifficultyKey(key) {
  const allowed = ["easy", "normal", "medium", "hard", "veryhard", "insane", "impossible"];
  return allowed.includes(key) ? key : "medium";
}