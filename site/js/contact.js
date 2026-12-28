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
    say("");
    if (e.target.getAttribute("aria-invalid") === "true") check(e.target.name);
  });

  const button = form.querySelector('button[type="submit"]');
  let sending = false;

  function say(text, type) {
    status.className = `form-status wide${type ? ` is-${type}` : ""}`;
    status.textContent = text;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const wrong = Object.keys(rules).filter((name) => !check(name));
    if (wrong.length) {
      say("");
      field[wrong[0]].focus();
      return;
    }
    if (sending) return;

    const sender = `${value("first")} ${value("last")}`;
    sending = true;
    button.disabled = true;
    button.textContent = "در حال ارسال…";
    say("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: window.SITE.web3formsKey,
          subject: `پیام تازه از ${sender}`,
          from_name: sender,
          name: sender,
          email: value("email"),
          message: value("message"),
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message || "failed");

      form.reset();
      preview();
      say("پیام شما با موفقیت ارسال شد. ممنون که نوشتید؛ به‌زودی پاسخ می‌دهم.", "success");
    } catch (error) {
      const link = document.createElement("a");
      link.href = `mailto:${window.SITE.email}`;
      link.textContent = "اینجا را بزنید";
      say("پیام ارسال نشد. لطفاً یک بار دیگر تلاش کنید یا ", "error");
      status.append(link, ".");
    } finally {
      sending = false;
      button.disabled = false;
      button.textContent = "ارسال پیام";
    }
  });

  preview();
})();
