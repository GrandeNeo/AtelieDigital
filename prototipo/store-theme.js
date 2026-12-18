(() => {
  function mix(hex, target, amount) {
    const values = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
    return `#${values.map((value) => Math.round(value * (1 - amount) + target * amount).toString(16).padStart(2, "0")).join("")}`;
  }

  function fromColor(color) {
    return {
      isDefault: false,
      paper: mix(color, 255, .94), paperGlow: `${mix(color, 255, .75)}55`,
      surface: mix(color, 255, .98), line: mix(color, 255, .84),
      accent: mix(color, 0, .55), accentDark: mix(color, 0, .68),
      accentSoft: mix(color, 255, .95), accentBorder: mix(color, 255, .72),
      heroStart: mix(color, 0, .65), heroEnd: mix(color, 0, .35),
      eyebrow: mix(color, 255, .85), subtitle: mix(color, 255, .93)
    };
  }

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

  window.AtelieStoreTheme = Object.freeze({ apply: applyStoreTheme, fromColor });
})();
