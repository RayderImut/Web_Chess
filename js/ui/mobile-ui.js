export function initMobileUI() {
  const setBoardSize = () => {
    const size = Math.min(window.innerWidth * 0.94, 620);
    document.documentElement.style.setProperty("--board-size", `${size}px`);
  };

  setBoardSize();
  window.addEventListener("resize", setBoardSize, { passive: true });
}