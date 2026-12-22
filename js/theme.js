const t = document.getElementById("theme"), root = document.documentElement;
const mq = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
const sync = () => t.setAttribute("aria-checked", String(isDark()));
sync();
mq.addEventListener("change", sync);
t.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  sync();
});
