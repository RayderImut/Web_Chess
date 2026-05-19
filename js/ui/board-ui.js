import { byId } from "../utils/dom.js";

export function bindBoardEvents(onSquareClick) {
  const board = byId("board");
  if (!board) return;

  board.addEventListener("click", (e) => {
    const square = e.target.closest?.("[data-square]")?.dataset?.square;
    if (!square) return;
    onSquareClick(square);
  });
}