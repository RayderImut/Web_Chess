import { byId } from "../utils/dom.js";

export function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme === "light" ? "light" : "dark");
}

export function bindThemeSwitcher(getState, onToggle) {
  const btn = byId("themeToggleBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const next = getState().theme === "dark" ? "light" : "dark";
    onToggle(next);
  });
}