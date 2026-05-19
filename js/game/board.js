import { FILES, RANKS } from "../utils/constants.js";

export function getBoardMatrix(flipped = false) {
  const files = flipped ? [...FILES].reverse() : [...FILES];
  const ranks = flipped ? [...RANKS].reverse() : [...RANKS];

  return ranks.map((rank) =>
    files.map((file) => `${file}${rank}`)
  );
}

export function squareColor(square) {
  const fileIndex = FILES.indexOf(square[0]);
  const rankIndex = Number(square[1]) - 1;
  return (fileIndex + rankIndex) % 2 === 0 ? "light" : "dark";
}