// The inline script in <head> has already set data-theme, but only when a saved value exists.
// When unset, follow the CSS prefers-color-scheme.
const toggleTheme = () => {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("mp-theme", next); } catch (e) {}
};

const themeToggleBtn = document.querySelector(".theme-toggle");
if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);
window.mpToggleTheme = toggleTheme;
