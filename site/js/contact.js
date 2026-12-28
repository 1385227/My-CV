/* فرم تماس: پیش‌نمایش زنده، خطاهای فارسی و باز کردن برنامه ایمیل */
(function () {
  const form = document.getElementById("form");
  const status = document.getElementById("form-status");
  const field = form.elements;
  const value = (name) => field[name].value.trim();

  const rules = {
    first: () => (value("first") ? "" : "لطفاً نام خود را بنویسید."),
    last: () => (value("last") ? "" : "لطفاً نام خانوادگی خود را بنویسید."),
    email: () => {
      if (!value("email")) return "لطفاً ایمیل خود را بنویسید.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value("email")) ? "" : "ایمیل درست نیست؛ یک بار دیگر بررسی کنید.";
    },
    message: () => (value("message") ? "" : "لطفاً پیام خود را بنویسید."),
    consent: () => (field.consent.checked ? "" : "برای ارسال پیام، این گزینه را تأیید کنید."),
  };

  function check(name) {
    const text = rules[name]();
    document.getElementById(`e-${name}`).textContent = text;
    field[name].setAttribute("aria-invalid", Boolean(text));
    return !text;
  }

  function preview() {
    const rows = {
      sender: [`${value("first")} ${value("last")}`.trim(), "نام شما"],
      email: [value("email"), "ایمیل شما"],
      message: [value("message"), "متن پیام شما"],
    };
    Object.entries(rows).forEach(([key, [text, empty]]) => {
      const el = document.getElementById(`code-${key}`);
      el.textContent = `"${text || empty}"`;
      el.classList.toggle("is-empty", !text);
    });
  }

  form.addEventListener("input", (e) => {
    preview();
    status.textContent = "";
    if (e.target.getAttribute("aria-invalid") === "true") check(e.target.name);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const wrong = Object.keys(rules).filter((name) => !check(name));
    if (wrong.length) {
      status.textContent = "";
      field[wrong[0]].focus();
      return;
    }
    const sender = `${value("first")} ${value("last")}`;
    const subject = `پیام تازه از ${sender}`;
    const body = `${value("message")}\n\n${sender}\n${value("email")}`.replace(/\r?\n/g, "\r\n");
    const url = `mailto:${window.SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const link = document.createElement("a");
    link.href = url;
    link.textContent = "اینجا را بزنید";
    status.replaceChildren("پیام شما در برنامه ایمیل آماده است. اگر باز نشد، ", link, ".");
    location.href = url;
  });

  preview();
})();
