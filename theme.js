// Restore the saved theme before styles load, then connect the icon buttons.
(() => {
  const themeKey = "portfolio-theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === "dark";
    const label = dark ? "Switch to light theme" : "Switch to dark theme";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#141917" : "#ffffff");
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", String(dark));
    });
  }

  let savedTheme;
  try { savedTheme = localStorage.getItem(themeKey); } catch { /* Storage may be unavailable. */ }
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  function connectButtons() {
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.hidden = false;
      button.addEventListener("click", () => {
        const theme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(theme);
        try { localStorage.setItem(themeKey, theme); } catch { /* Switching still works without storage. */ }
      });
    });
    applyTheme(root.dataset.theme);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", connectButtons);
  else connectButtons();

  window.addEventListener("storage", (event) => {
    if (event.key === themeKey) applyTheme(event.newValue === "dark" ? "dark" : "light");
  });
})();
