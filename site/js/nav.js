/* منوی بالا، بخش فعال و منوی تمام‌صفحه موبایل */
(function () {
  const root = document.documentElement;
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("mobile-menu");
  const main = document.querySelector("main");

  menu.innerHTML = nav.querySelector(".nav-links").innerHTML + nav.querySelector(".nav-hire").outerHTML.replace(" nav-hire", "");
  const links = [...document.querySelectorAll(".nav-links a, .mobile-menu a:not(.btn)")];
  const sections = [...document.querySelectorAll("main section[id]")];

  function update() {
    const line = innerHeight * 0.4;
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 4;
    let active = sections[0];
    sections.forEach((s) => {
      if (s.getBoundingClientRect().top <= line) active = s;
    });
    if (atEnd) active = sections[sections.length - 1];
    links.forEach((a) => {
      if (a.hash === `#${active.id}`) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    nav.classList.toggle("is-solid", sections[0].getBoundingClientRect().bottom <= nav.offsetHeight + 1);
  }

  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    menu.inert = !open;
    main.inert = open;
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
  }
  const isOpen = () => root.classList.contains("menu-open");

  toggle.addEventListener("click", () => setMenu(!isOpen()));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  nav.querySelector(".nav-logo").addEventListener("click", () => setMenu(false));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => e.matches && setMenu(false));

  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
