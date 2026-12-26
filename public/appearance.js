/* EcoVastu Spaces uses a permanent light/cream presentation. */
(() => {
  const root = document.documentElement;
  function applyLight() {
    root.dataset.theme = 'light';
    root.style.colorScheme = 'light';
    if (window.CSS?.supports?.('color-scheme', 'only light')) {
      root.style.colorScheme = 'only light';
    }
    const scheme = document.querySelector('meta[name="color-scheme"]');
    if (scheme) scheme.content = 'only light';
    const tint = document.querySelector('meta[name="theme-color"]');
    if (tint) tint.content = '#f8f5ed';
  }
  // Old preferences and the OS theme no longer change the site's palette.
  applyLight();
  document.addEventListener('DOMContentLoaded', applyLight, { once: true });
})();
