(() => {
  function applyStoreTheme(store) {
    if (!store || !store.theme) return;
    const theme = store.theme;
    const root = document.documentElement;
    root.style.setProperty("--paper", theme.paper);
    root.style.setProperty("--paper-glow", theme.paperGlow);
    root.style.setProperty("--surface", theme.surface);
    root.style.setProperty("--line", theme.line);
    root.style.setProperty("--terracotta", theme.accent);
    root.style.setProperty("--terracotta-dark", theme.accentDark);
    root.style.setProperty("--accent-soft", theme.accentSoft);
    root.style.setProperty("--accent-border", theme.accentBorder);
    root.style.setProperty("--hero-start", theme.heroStart);
    root.style.setProperty("--hero-end", theme.heroEnd);
    root.style.setProperty("--hero-eyebrow", theme.eyebrow);
    root.style.setProperty("--hero-subtitle", theme.subtitle);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", theme.paper);
  }

  window.AtelieStoreTheme = Object.freeze({ apply: applyStoreTheme });
})();
