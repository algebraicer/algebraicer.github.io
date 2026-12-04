const sidebarToggleBtn = document.querySelector(".sidebar-toggle");
const mainContent = document.querySelector("main");
const sidebarOverlay = document.querySelector(".content-overlay");

const updateSidebarAriaExpanded = () => {
  const isOpen = document.body.classList.contains("sidebar-hover") ||
                 document.body.classList.contains("sidebar-pinned");
  if (sidebarToggleBtn) sidebarToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
};

const clearSidebarHover = () => {
  document.body.classList.remove("sidebar-hover");
  updateSidebarAriaExpanded();
};

const setSidebarPinned = (pinned) => {
  document.body.classList.toggle("sidebar-pinned", pinned);
  try { localStorage.setItem("mp-sidebar", pinned ? "pinned" : "closed"); } catch (e) {}
  updateSidebarAriaExpanded();
};

const toggleSidebarClick = () => {
  if (document.body.classList.contains("sidebar-pinned")) {
    setSidebarPinned(false);
  } else {
    clearSidebarHover();
    setSidebarPinned(true);
  }
};

if (sidebarToggleBtn) {
  const showSidebarHoverIfNotPinned = () => {
    if (!document.body.classList.contains("sidebar-pinned")) {
      document.body.classList.add("sidebar-hover");
      updateSidebarAriaExpanded();
    }
  };
  sidebarToggleBtn.addEventListener("mouseenter", showSidebarHoverIfNotPinned);
  sidebarToggleBtn.addEventListener("focus", showSidebarHoverIfNotPinned);
  sidebarToggleBtn.addEventListener("click", toggleSidebarClick);
}

// ホバーによる一時表示は、メインコンテンツ上にマウスが移ったら閉じる
if (mainContent) mainContent.addEventListener("mouseenter", clearSidebarHover);
if (sidebarOverlay) {
  sidebarOverlay.addEventListener("mouseenter", clearSidebarHover);
  sidebarOverlay.addEventListener("click", () => setSidebarPinned(false));
}

// モバイル幅では、固定表示中にサイドバー内リンクを押したら自動で閉じる
document.querySelectorAll(".sidebar a").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 768px)").matches) setSidebarPinned(false);
  });
});

// 初期状態の復元。<head> のインラインスクリプトが付けた
// html.mp-sidebar-pinned-init を本来の body.sidebar-pinned に引き継ぐ。
let storedSidebarState = null;
try { storedSidebarState = localStorage.getItem("mp-sidebar"); } catch (e) {}
if (storedSidebarState === "pinned") document.body.classList.add("sidebar-pinned");
document.documentElement.classList.remove("mp-sidebar-pinned-init");
updateSidebarAriaExpanded();

window.mpToggleSidebar = toggleSidebarClick;
