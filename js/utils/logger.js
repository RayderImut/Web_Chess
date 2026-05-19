export const logger = {
  info: (...args) => console.info("[WebChess]", ...args),
  warn: (...args) => console.warn("[WebChess]", ...args),
  error: (...args) => console.error("[WebChess]", ...args),
};