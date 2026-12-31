/* Site-wide integration for the standalone XmasTheme library. */
(() => {
  const start = () => {
    if (!window.XmasTheme) return;
    const features = ["snowDots", "snowFlakes", "buttonSnow", "garland", "icicles", "snowPile"];
    let enabled = false;
    try { enabled = localStorage.getItem("cfp-snow-mode") === "on"; } catch (_) {}
    const options = Object.fromEntries(features.map((key) => [key, enabled]));
    options.ornaments = false;
    options.snowDensity = "medium";
    options.ornamentLength = "medium";
    window.XmasTheme.init(options);

    // Snow may accumulate on actual UI/content boxes, never on broad text containers.
    const snowBoxes = [
      ".VPButton",
      ".VPFeature",
      ".VPCard",
      ".VPDoc .custom-block",
      ".VPDoc table",
      ".VPDoc .vp-doc blockquote",
      '.VPDoc .vp-doc div[class*="language-"]',
      ".doc-guide-grid > a",
      ".doc-banner",
      ".release-row",
      ".sidebar-note"
    ].join(", ");
    document.querySelectorAll(snowBoxes).forEach((el) => {
      el.classList.add("xmas-snow-btn", "xmas-solid");
    });

    const setSnow = (value) => {
      enabled = value;
      try { localStorage.setItem("cfp-snow-mode", enabled ? "on" : "off"); } catch (_) {}
      document.documentElement.classList.toggle("snow-mode", enabled);
      document.querySelectorAll("[data-snow-toggle]").forEach((button) => {
        button.setAttribute("aria-pressed", String(enabled));
        button.setAttribute("aria-label", `Snowfall: ${enabled ? "On" : "Off"}. Turn ${enabled ? "off" : "on"}.`);
        button.title = `Snowfall: ${enabled ? "On" : "Off"}`;
        button.classList.toggle("is-active", enabled);
        const state = button.querySelector("[data-snow-state]");
        if (state) state.textContent = enabled ? "On" : "Off";
      });
    };
    setSnow(enabled);
    document.querySelectorAll("[data-snow-toggle]").forEach((button) => button.addEventListener("click", () => {
      const next = button.getAttribute("aria-pressed") !== "true";
      features.forEach((key) => { if (window.XmasTheme.isEnabled(key) !== next) window.XmasTheme.toggle(key); });
      window.XmasTheme.refreshButtons();
      setSnow(next);
    }));
    window.XmasTheme.refreshButtons();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
