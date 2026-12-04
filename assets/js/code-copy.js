const copyText = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } finally { document.body.removeChild(ta); }
};

document.querySelectorAll(".code-block").forEach((block) => {
  const btn = block.querySelector(".code-copy");
  const code = block.querySelector("pre code");
  if (!btn || !code) return;
  let timer = null;
  btn.addEventListener("click", async () => {
    try {
      await copyText(code.textContent);
      btn.setAttribute("aria-label", btn.dataset.labelDone);
      btn.classList.add("copied");
    } catch (e) {
      return;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.setAttribute("aria-label", btn.dataset.labelCopy);
      btn.classList.remove("copied");
    }, 1500);
  });
});

document.querySelectorAll(".code-block").forEach((block) => {
  const pre = block.querySelector("pre");
  const fold = block.querySelector(".code-fold");
  if (!pre || !fold) return;
  const measure = () => {
    if (fold.getAttribute("aria-expanded") === "true") return;
    block.classList.add("is-folded");
    const over = pre.scrollHeight > pre.clientHeight + 1;
    block.classList.toggle("is-folded", over);
    fold.hidden = !over;
  };
  fold.addEventListener("click", () => {
    const open = fold.getAttribute("aria-expanded") !== "true";
    fold.setAttribute("aria-expanded", String(open));
    block.classList.toggle("is-folded", !open);
    fold.textContent = open ? fold.dataset.labelCollapse : fold.dataset.labelExpand;
    if (!open && block.getBoundingClientRect().top < 0) block.scrollIntoView({ block: "start" });
  });
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
});
