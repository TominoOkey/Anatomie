(() => {
  const key = "study_theme_v1";
  const root = document.documentElement;

  function applyTheme(value, persist = false) {
    const dark = value === "dark";
    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");

    const button = document.getElementById("globalThemeToggle");
    if (button) {
      button.textContent = dark ? "☀️" : "🌙";
      button.setAttribute("aria-label", dark ? "Zapnout světlý režim" : "Zapnout tmavý režim");
      button.title = dark ? "Zapnout světlý režim" : "Zapnout tmavý režim";
    }

    if (persist) {
      try { localStorage.setItem(key, dark ? "dark" : "light"); } catch {}
    }
  }

  try { applyTheme(localStorage.getItem(key) || "light"); }
  catch { applyTheme("light"); }

  function connectThemeControl() {
    const button = document.getElementById("globalThemeToggle");
    if (button) button.addEventListener("click", () => {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
    window.addEventListener("storage", event => {
      if (event.key === key) applyTheme(event.newValue || "light");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", connectThemeControl, { once: true });
  } else {
    connectThemeControl();
  }
})();
