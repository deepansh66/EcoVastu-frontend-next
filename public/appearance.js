/* Site appearance: explicit light/dark modes with system fallback, persisted locally. */
(() => {
  const root = document.documentElement;
  const key = 'ecovastu-preview-theme';
  const choices = ['system', 'light', 'dark'];
  let preference = 'system';
  try {
    const saved = localStorage.getItem(key);
    if (choices.includes(saved)) preference = saved;
  } catch {}
  const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function apply() {
    const effective = preference === 'system' ? (media?.matches ? 'dark' : 'light') : preference;
    root.dataset.theme = effective;
    root.dataset.themePreference = preference;
    // Explicit author-defined scheme helps browsers avoid applying an automatic second inversion.
    root.style.colorScheme = effective;
    if (window.CSS?.supports?.('color-scheme', 'only ' + effective)) root.style.colorScheme = 'only ' + effective;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = effective === 'dark' ? 'dark' : 'only light';
    const tint = document.querySelector('meta[name="theme-color"]');
    if (tint) tint.content = effective === 'dark' ? '#1d2a22' : '#f8f5ed';
    for (const b of document.querySelectorAll('[data-appearance]')) {
      b.setAttribute('aria-pressed', String(b.dataset.appearance === preference));
    }
  }
  function select(value) {
    if (!choices.includes(value)) return;
    preference = value;
    try { localStorage.setItem(key, value); } catch {}
    apply();
  }
  apply();
  if (media?.addEventListener) media.addEventListener('change', () => { if (preference === 'system') apply(); });
  else if (media?.addListener) media.addListener(() => { if (preference === 'system') apply(); });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelectorAll('[data-appearance]').forEach(b => {
      b.addEventListener('click', () => select(b.dataset.appearance));
    });
  });
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    preference = choices.includes(event.newValue) ? event.newValue : 'system';
    apply();
  });
})();
