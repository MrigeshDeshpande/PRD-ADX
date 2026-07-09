(function () {
  "use strict";

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("adx-theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  else root.setAttribute("data-theme", "light");

  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("adx-theme", next); } catch (e) {}
    });
  }

  /* ---------- mobile drawer ---------- */
  var body = document.body;
  var menuBtn = document.getElementById("menuBtn");
  var scrim = document.getElementById("scrim");
  function closeNav() { body.classList.remove("nav-open"); }
  if (menuBtn) menuBtn.addEventListener("click", function () { body.classList.toggle("nav-open"); });
  if (scrim) scrim.addEventListener("click", closeNav);

  /* ---------- scrollspy ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var map = {};
  var targets = [];
  links.forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    var el = document.getElementById(id);
    if (el) { map[id] = a; targets.push(el); }
  });

  function onScroll() {
    var pos = window.scrollY + 120;
    var current = targets[0];
    for (var i = 0; i < targets.length; i++) {
      if (targets[i].offsetTop <= pos) current = targets[i];
    }
    links.forEach(function (a) { a.classList.remove("active"); });
    if (current && map[current.id]) {
      var link = map[current.id];
      link.classList.add("active");
    }
    // progress
    var h = document.documentElement;
    var scrolled = (h.scrollTop || body.scrollTop);
    var height = h.scrollHeight - h.clientHeight;
    var pct = height > 0 ? (scrolled / height) * 100 : 0;
    var bar = document.getElementById("progress");
    if (bar) bar.style.width = pct + "%";
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* close drawer after picking a link on mobile */
  links.forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.innerWidth <= 860) closeNav();
    });
  });

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("in"); });
  }
})();
