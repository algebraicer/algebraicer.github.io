const langSwitcher = document.querySelector(".lang-switcher");
const langToggleBtn = document.querySelector(".lang-toggle");
let langMenuPinned = false;

if (langSwitcher && langToggleBtn) {
  const setLangMenuOpen = (isOpen) => {
    langSwitcher.classList.toggle("open", isOpen);
    langToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  };
  const closeLangMenu = () => {
    langMenuPinned = false;
    setLangMenuOpen(false);
  };

  langSwitcher.addEventListener("mouseenter", () => {
    if (!langMenuPinned) setLangMenuOpen(true);
  });
  langSwitcher.addEventListener("mouseleave", () => {
    if (!langMenuPinned) setLangMenuOpen(false);
  });
  langToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    langMenuPinned = !langMenuPinned;
    setLangMenuOpen(langMenuPinned);
  });
  document.addEventListener("click", (e) => {
    if (!langSwitcher.contains(e.target)) closeLangMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLangMenu();
  });
}
