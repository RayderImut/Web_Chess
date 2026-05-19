export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function byId(id) {
  return document.getElementById(id);
}

export function clear(el) {
  if (el) el.innerHTML = "";
}

export function setText(el, text) {
  if (el) el.textContent = text;
}

export function toggleClass(el, className, force) {
  if (el) el.classList.toggle(className, force);
}