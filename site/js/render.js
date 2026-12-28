/* نوشتن محتوای config.js در صفحه و ظاهر شدن نرم بخش‌ها */
(function () {
  const data = window.SITE;
  const values = { ...data, fullName: `${data.firstName} ${data.lastName}` };
  const $ = (id) => document.getElementById(id);

  const toFa = (value) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const esc = (value) =>
    String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const number = (index) => toFa(String(index + 1).padStart(2, "0"));
  const glow = '<div class="glow"><i></i><i></i></div>';
  window.toFa = toFa;

  document.title = `${values.fullName} | ${data.job}`;
  document.querySelectorAll("[data-text]").forEach((el) => (el.textContent = values[el.dataset.text]));
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = data.email;
    el.href = `mailto:${data.email}`;
  });

  $("hero-titles").innerHTML = data.titles
    .map((t) => `<p class="hero-title">${t.lines.map((l) => `<span><span>${esc(l)}</span></span>`).join("")}</p>`)
    .join("");
  $("hero-texts").innerHTML = data.titles.map((t) => `<p class="hero-text">${esc(t.text)}</p>`).join("");

  $("facts").innerHTML = data.facts.map((f) => `<li data-reveal>${esc(f)}</li>`).join("");

  // هر ردیف دو نیمه کاملاً یکسان دارد تا حلقه بدون پرش تکرار شود
  const half = Math.ceil(data.skills.length / 2);
  $("marquees").innerHTML = [data.skills.slice(0, half), data.skills.slice(half)]
    .map((row) => {
      const list = [0, 1, 2]
        .map((n) => row.map((s) => `<li${n ? ' class="copy" aria-hidden="true"' : ""}>${esc(s)}</li>`).join(""))
        .join("");
      return `<div class="marquee"><div class="marquee-track"><ul>${list}</ul><ul aria-hidden="true">${list}</ul></div></div>`;
    })
    .join("");

  $("steps").innerHTML = data.roadmap
    .map(
      (s, i) => `<li data-reveal>${glow}<div class="step">
        <small>// مرحله ${number(i)}</small><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
      </div></li>`
    )
    .join("");

  $("projects-track").innerHTML = data.projects
    .map((p, i) => {
      const target = p.link ? `href="${esc(p.link)}" target="_blank" rel="noopener"` : 'href="#contact"';
      return `<article class="project" data-reveal>${glow}<div class="project-card">
        <p class="project-top"><b>${number(i)}</b><span>${esc(p.category)}</span></p>
        <h3>${esc(p.name)}</h3><p class="project-text">${esc(p.text)}</p>
        <ul class="tags">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <a class="project-link" ${target} aria-label="کد ${esc(p.name)}">کد ←</a>
      </div></article>`;
    })
    .join("");

  // کارت‌های پروژه با هم فعال می‌شوند، حتی آن‌ها که بیرون از دید افقی هستند
  const track = $("projects-track");
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const items = target === track ? track.querySelectorAll("[data-reveal]") : [target];
        items.forEach((el) => {
          el.style.setProperty("--i", order++);
          el.classList.add("is-in");
        });
      });
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  observer.observe(track);
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (!track.contains(el)) observer.observe(el);
  });
})();
