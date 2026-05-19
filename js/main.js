import { bootstrapApp } from "./app/init.js";

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", bootstrapApp, { once: true });
} else {
  bootstrapApp();
}
