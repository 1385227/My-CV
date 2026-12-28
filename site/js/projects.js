/* ردیف پروژه‌ها: کشیدن با ماوس و دکمه‌های قبلی و بعدی */
(function () {
  const track = document.getElementById("projects-track");
  const prev = document.getElementById("project-prev");
  const next = document.getElementById("project-next");
  const cards = [...track.children];
  const behavior = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  // در صفحه راست‌به‌چپ، scrollLeft از صفر شروع و منفی می‌شود
  const step = () => cards[0].offsetLeft - cards[1].offsetLeft;
  const limit = () => track.scrollWidth - track.clientWidth;

  function goTo(index) {
    track.scrollTo({ left: -Math.min(limit(), Math.max(0, index * step())), behavior: behavior() });
  }
  function updateButtons() {
    const position = Math.abs(track.scrollLeft);
    prev.disabled = position < 4;
    next.disabled = position > limit() - 4;
  }

  prev.addEventListener("click", () => goTo(Math.ceil(Math.abs(track.scrollLeft) / step() - 0.05) - 1));
  next.addEventListener("click", () => goTo(Math.floor(Math.abs(track.scrollLeft) / step() + 0.05) + 1));
  track.addEventListener("scroll", updateButtons, { passive: true });
  addEventListener("resize", updateButtons);
  updateButtons();

  let drag = null;
  let moved = false;
  track.addEventListener("pointerdown", (e) => {
    moved = false;
    if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, left: track.scrollLeft };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const distance = e.clientX - drag.x;
    if (!moved && Math.abs(distance) < 6) return;
    moved = true;
    track.classList.add("is-dragging");
    track.scrollLeft = drag.left - distance;
  });
  const stop = () => {
    if (drag && moved) goTo(Math.round(Math.abs(track.scrollLeft) / step()));
    drag = null;
    track.classList.remove("is-dragging");
  };
  addEventListener("pointerup", stop);
  addEventListener("pointercancel", stop);
  track.addEventListener("dragstart", (e) => e.preventDefault());
  // رها کردن ماوس بعد از کشیدن، نباید لینک کارت را باز کند
  track.addEventListener("click", (e) => moved && e.preventDefault(), true);
})();
