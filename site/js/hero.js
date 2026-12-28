/* بارگذاری فریم‌ها و چرخش سر با اسکرول */
(function () {
  const { frameCount, maxLoadingTime } = window.SITE;
  const root = document.documentElement;
  const hero = document.getElementById("home");
  const stage = document.getElementById("hero-stage");
  const canvas = document.getElementById("hero-canvas");
  const ctx = canvas.getContext("2d");
  const titles = [...document.querySelectorAll(".hero-title")];
  const texts = [...document.querySelectorAll(".hero-text")];
  const portrait = matchMedia("(max-aspect-ratio: 1/1)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // جای سر داخل هر مجموعه فریم، به نسبت اندازه تصویر
  const SETS = {
    desktop: { width: 1600, height: 1054, headRight: 0.72 },
    mobile: { width: 720, height: 916, faceEnd: 0.77 },
  };
  const cache = {};
  let set, frames;
  let current = 0;
  let drawn = null;
  let raf = 0;

  /* ---------- فریم‌ها ---------- */
  // اول فریم‌های دور از هم، تا اگر اینترنت کند بود حرکت از همان ابتدا کامل باشد
  function loadOrder() {
    const order = new Set([0]);
    for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < frameCount; i += step) order.add(i);
    return [...order];
  }

  function load(name, onProgress) {
    if (cache[name]) return cache[name];
    const list = (cache[name] = new Array(frameCount).fill(null));
    let done = 0;
    loadOrder().forEach((i) => {
      const img = new Image();
      const finish = () => onProgress && onProgress(++done / frameCount);
      img.onload = () => {
        list[i] = img;
        finish();
        requestDraw();
      };
      img.onerror = finish;
      // در نسخه تک‌فایل، تصویرها به‌صورت داده داخل صفحه هستند
      const inline = window.FRAMES && window.FRAMES[name] && window.FRAMES[name][i];
      img.src = inline || `assets/frames/${name}/frame-${String(i + 1).padStart(3, "0")}.webp`;
    });
    return list;
  }

  function nearest(index) {
    for (let d = 0; d < frameCount; d++) {
      if (frames[index - d]) return frames[index - d];
      if (frames[index + d]) return frames[index + d];
    }
    return null;
  }

  /* ---------- اندازه و جای تصویر ---------- */
  function layout() {
    const name = portrait.matches ? "mobile" : "desktop";
    set = SETS[name];
    frames = load(name);
    const vw = stage.clientWidth;
    const vh = stage.clientHeight;
    const ratio = set.width / set.height;
    let width, top;
    if (portrait.matches) {
      width = Math.min(vw, vh * 0.58 * ratio);
      top = 8;
      stage.style.setProperty("--face-end", `${Math.round(top + (width / ratio) * set.faceEnd)}px`);
    } else {
      width = Math.min(vw * 0.88, vh * 0.97 * ratio);
      top = vh - width / ratio;
      const gutter = Math.min(64, Math.max(20, vw * 0.04)) + 14;
      const headEdge = vw / 2 + width * (set.headRight - 0.5);
      stage.style.setProperty("--side", `${Math.round(Math.min(vw - headEdge - gutter, 640))}px`);
    }
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.min(set.width, Math.round(width * dpr));
    canvas.height = Math.round(canvas.width / ratio);
    canvas.style.cssText = `width:${width}px;height:${width / ratio}px;top:${top}px;left:${(vw - width) / 2}px`;
    drawn = null;
    requestDraw();
  }

  /* ---------- نقاشی و عنوان‌ها ---------- */
  function progress() {
    const distance = hero.offsetHeight - stage.offsetHeight;
    return Math.min(1, Math.max(0, (scrollY - hero.offsetTop) / distance));
  }

  function showTitle(p) {
    const active = Math.min(titles.length - 1, Math.floor(p * titles.length));
    [titles, texts].forEach((list) =>
      list.forEach((el, i) => {
        el.classList.toggle("is-past", i < active);
        el.classList.toggle("is-next", i > active);
        el.setAttribute("aria-hidden", i !== active);
      })
    );
  }

  function tick() {
    raf = 0;
    const p = progress();
    showTitle(p);
    const target = reduced.matches ? 0 : p * (frameCount - 1);
    const gap = target - current;
    current = Math.abs(gap) < 0.05 ? target : current + gap * 0.16;
    const img = nearest(Math.round(current));
    if (img && img !== drawn) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      drawn = img;
    }
    if (current !== target) requestDraw();
  }
  function requestDraw() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  /* ---------- صفحه بارگذاری ---------- */
  function runLoader() {
    const loader = document.getElementById("loader");
    const percent = document.getElementById("loader-percent");
    const bar = document.getElementById("loader-bar");
    const started = performance.now();
    let real = 0;
    let shown = 0;
    let left = false;

    const leave = () => {
      if (left) return;
      left = true;
      root.classList.remove("is-loading");
      loader.classList.add("is-leaving");
      setTimeout(() => loader.remove(), reduced.matches ? 0 : 950);
    };
    const paint = () => {
      if (left) return;
      // در ثانیه آخر، عدد حتی با اینترنت کند هم به ۱۰۰ می‌رسد
      const late = (performance.now() - started - (maxLoadingTime - 1100)) / 800;
      const goal = late > 0 ? 1 : real;
      shown = Math.min(goal, shown + Math.max(0.004, (goal - shown) * 0.09));
      percent.textContent = window.toFa(Math.round(shown * 100));
      bar.style.transform = `scaleX(${shown})`;
      if (shown >= 1) setTimeout(leave, 180);
      else requestAnimationFrame(paint);
    };
    setTimeout(leave, maxLoadingTime);
    requestAnimationFrame(paint);
    load(portrait.matches ? "mobile" : "desktop", (value) => (real = value));
  }

  runLoader();
  layout();
  addEventListener("scroll", requestDraw, { passive: true });
  addEventListener("resize", layout);
  reduced.addEventListener("change", requestDraw);
})();
