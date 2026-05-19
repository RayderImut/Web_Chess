import { byId, clear } from "../utils/dom.js";

export function initToasts() {
  const root = byId("toastRoot");
  if (root) clear(root);
}

export function showToast(title, message = "", timeout = 2200) {
  const root = byId("toastRoot");
  if (!root) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<strong>${title}</strong>${message ? `<p>${message}</p>` : ""}`;
  root.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 180ms ease";
  }, Math.max(0, timeout - 220));

  window.setTimeout(() => {
    toast.remove();
  }, timeout);
}