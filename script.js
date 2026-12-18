// بهبودهای کوچک تجربه کاربری؛ لینک عضویت در تلگرام در تمام بخش‌ها در دسترس است.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href="https://t.me/Hooshball"]').forEach((link) => {
    link.addEventListener("click", () => {
      link.setAttribute("aria-label", "ورود به کانال تلگرام هوش‌بال");
    });
  });
});
