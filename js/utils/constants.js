export const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
export const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

export const PIECE_UNICODE = {
  w: {
    k: "♔",
    q: "♕",
    r: "♖",
    b: "♗",
    n: "♘",
    p: "♙",
  },
  b: {
    k: "♚",
    q: "♛",
    r: "♜",
    b: "♝",
    n: "♞",
    p: "♟",
  },
};

export const MODE_LABELS = {
  local: "Local",
  ai: "VS AI",
  training: "Training",
};

export const DIFFICULTY_LABELS = {
  easy: "Easy",
  normal: "Normal",
  medium: "Medium",
  hard: "Hard",
  veryhard: "Very Hard",
  insane: "Insane",
  impossible: "Impossible",
};

export const DIFFICULTY_PRESETS = {
  easy: { depth: 0, randomness: 0.80, stockfishDepth: 1 },
  normal: { depth: 1, randomness: 0.55, stockfishDepth: 2 },
  medium: { depth: 2, randomness: 0.30, stockfishDepth: 3 },
  hard: { depth: 3, randomness: 0.14, stockfishDepth: 4 },
  veryhard: { depth: 4, randomness: 0.06, stockfishDepth: 5 },
  insane: { depth: 5, randomness: 0.01, stockfishDepth: 6 },
  impossible: { depth: 5, randomness: 0.00, stockfishDepth: 6 },
};

export const STORAGE_KEYS = {
  settings: "web-chess-settings",
};

export const DEFAULT_SETTINGS = {
  theme: "dark",
  language: "id",
  mode: "local",
  difficulty: "medium",
  flipped: false,
  timerEnabled: false,
  clockSeconds: 5 * 60,
};

export const PIECE_VALUE = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};
