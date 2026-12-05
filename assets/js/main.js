// Small, dependency-free script. No inline JS anywhere, so a strict
// Content-Security-Policy (script-src 'self') can be enforced.
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Theme switch: Auto (follow device) -> Light -> Dark -> Auto
  var root = document.documentElement;
  var themeBtn = document.querySelector(".theme-toggle");
  var LABELS = { auto: "Auto", light: "Light", dark: "Dark" };
  var DESCR = { auto: "follows your device", light: "light", dark: "dark" };
  function currentMode() {
    var t = root.getAttribute("data-theme");
    return t === "light" || t === "dark" ? t : "auto";
  }
  function applyMode(mode) {
    if (mode === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", mode);
    try {
      if (mode === "auto") localStorage.removeItem("theme"); else localStorage.setItem("theme", mode);
    } catch (e) { /* storage blocked: choice lasts for this visit only */ }
    if (themeBtn) {
      themeBtn.setAttribute("data-mode", mode);
      themeBtn.querySelector(".label").textContent = LABELS[mode];
      themeBtn.setAttribute("aria-label", "Theme: " + DESCR[mode] + ". Click to change.");
    }
  }
  if (themeBtn) {
    applyMode(currentMode());
    themeBtn.addEventListener("click", function () {
      var next = { auto: "light", light: "dark", dark: "auto" }[currentMode()];
      applyMode(next);
    });
  }

  // Typing effect (text set with textContent only, never innerHTML)
  var el = document.querySelector(".typing-text");
  if (el && !reduceMotion) {
    var phrases;
    try { phrases = JSON.parse(el.getAttribute("data-phrases")); } catch (e) { phrases = null; }
    if (Array.isArray(phrases) && phrases.length) {
      var i = 0, pos = phrases[0].length, deleting = true;
      var tick = function () {
        var word = phrases[i];
        if (deleting) {
          pos--;
          if (pos <= 0) { deleting = false; i = (i + 1) % phrases.length; }
        } else {
          pos++;
          if (pos >= phrases[i].length) { deleting = true; el.textContent = phrases[i]; return setTimeout(tick, 1800); }
        }
        el.textContent = phrases[i].slice(0, Math.max(pos, 0));
        setTimeout(tick, deleting ? 35 : 65);
      };
      setTimeout(tick, 2200);
    }
  }

  // Reveal-on-scroll
  var targets = document.querySelectorAll(".section .card, .section h2, .hero-card");
  if ("IntersectionObserver" in window && !reduceMotion) {
    targets.forEach(function (t) { t.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  }
})();
