// 保存値がある場合のみ <head> のインラインスクリプトが data-theme を付与済み。
// 未設定時は CSS の prefers-color-scheme に従う。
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
