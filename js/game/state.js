import { DEFAULT_SETTINGS } from "../utils/constants.js";

export const state = {
  chess: null,
  settings: { ...DEFAULT_SETTINGS },
  mode: DEFAULT_SETTINGS.mode,
  difficulty: DEFAULT_SETTINGS.difficulty,
  language: DEFAULT_SETTINGS.language,
  flipped: DEFAULT_SETTINGS.flipped,
  theme: DEFAULT_SETTINGS.theme,
  selectedSquare: null,
  legalMoves: [],
  lastMove: null,
  gameOver: false,
  statusText: "Ready",
  aiBusy: false,
  aiColor: "b",
  clocks: {
    w: DEFAULT_SETTINGS.clockSeconds,
    b: DEFAULT_SETTINGS.clockSeconds,
  },
  timerEnabled: DEFAULT_SETTINGS.timerEnabled,
  timerHandle: null,
  lastTickAt: null,
  history: [],
  hintSquare: null,
  dom: {},
};

export function attachChess(chess) {
  state.chess = chess;
}

export function applySettings(settings) {
  state.settings = { ...state.settings, ...settings };
  state.mode = state.settings.mode;
  state.difficulty = state.settings.difficulty;
  state.language = state.settings.language === "en" ? "en" : "id";
  state.flipped = state.settings.flipped;
  state.theme = state.settings.theme;
  state.timerEnabled = state.settings.timerEnabled;
  state.clocks = {
    w: state.settings.clockSeconds,
    b: state.settings.clockSeconds,
  };
}

export function syncStatePatch(patch) {
  Object.assign(state, patch);
}

export function resetTransientState() {
  state.selectedSquare = null;
  state.legalMoves = [];
  state.lastMove = null;
  state.gameOver = false;
  state.statusText = "Ready";
  state.aiBusy = false;
  state.hintSquare = null;
  state.history = [];
}

export function setDomRefs(dom) {
  state.dom = dom;
}
