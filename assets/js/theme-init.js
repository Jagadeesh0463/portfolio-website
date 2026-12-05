// Runs before the page paints (loaded without "defer") so a saved theme
// never flashes the wrong colours. No saved choice = follow the device.
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* storage blocked: just follow the device */ }
})();
