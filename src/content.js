(function () {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const overlay = document.createElement('div');
  overlay.id = 'theme-flash-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100vw;
    height: 100vh;
    background-color: ${prefersDark ? '#000000' : '#ffffff'};
    z-index: 2147483647;
    margin: 0;
    padding: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  `;

  document.documentElement?.appendChild(overlay);

  function removeOverlay() {
    if (overlay.parentNode) {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    }
  }

  window.addEventListener('load', removeOverlay);
  document.addEventListener('DOMContentLoaded', removeOverlay);
})();
