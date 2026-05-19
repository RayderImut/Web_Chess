export function getModeFromHash() {
  const hash = location.hash.replace("#", "").trim();
  if (["local", "ai", "training"].includes(hash)) return hash;
  return null;
}

export function setModeHash(mode) {
  if (["local", "ai", "training"].includes(mode)) {
    location.hash = mode;
  }
}

export function bindHashListener(onChange) {
  window.addEventListener("hashchange", () => {
    const mode = getModeFromHash();
    if (mode) onChange(mode);
  });
}