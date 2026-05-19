import { resetTransientState, attachChess, state } from "./state.js";
import { resetClocks } from "./timer.js";

export function resetGameInstance(ChessCtor) {
  attachChess(new ChessCtor());
  resetTransientState();
  resetClocks(state.settings.clockSeconds);
}

export function resetWithExistingChess(chess) {
  if (typeof chess.reset === "function") chess.reset();
  resetTransientState();
  resetClocks(state.settings.clockSeconds);
}