/* ============================================================
   EuroVina — premium site interactions
   - Sticky header scroll state
   - Mobile nav toggle
   - Scroll-reveal (site-wide .sr elements)
   - Animated stat counters
   - Marquee track duplication
   - Sticky page-nav active section
   - Form → WhatsApp handoff
   - Back-to-top button
   - Footer year
   ============================================================ */
(function () {
  "use strict";

  /* ── 1. Header scroll state ── */
  var header = document.getElementById("siteHeader");
  if (header) {
    function onScroll() { header.classList.toggle("scrolled", window.scrollY > 40); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ── 2. Mobile nav ── */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      menuBtn.textContent = mainNav.classList.contains("open") ? "✕" : "☰";
    });
    // close on nav link click
    mainNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuBtn.textContent = "☰";
      });
    });
  }

  /* ── 3. Scroll-reveal (.sr) ── */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".sr"));
  if ("IntersectionObserver" in window && revealEls.length) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        rio.unobserve(e.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -48px 0px" });
    revealEls.forEach(function (el) { rio.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ── 4. Animated counters ── */
  document.querySelectorAll(".num[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var started = false;
    var io2 = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || started) return;
      started = true;
      var t0 = null;
      function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 1400, 1);
        var v = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * v).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io2.observe(el);
  });

  /* Hero inline counters (typed differently, no data-count) */
  function animateTo(el, target, suffix, duration) {
    if (!el) return;
    var t0 = null;
    function tick(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / (duration || 1400), 1);
      var v = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * v).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var cnt1 = document.getElementById("cnt1");
  var cnt2 = document.getElementById("cnt2");
  var cnt3 = document.getElementById("cnt3");
  setTimeout(function () {
    animateTo(cnt1, 2400, "+", 1600);
    animateTo(cnt2, 18, "", 1200);
    animateTo(cnt3, 96, "%", 1400);
  }, 800);

  /* ── 5. Marquee duplication ── */
  document.querySelectorAll("[data-marquee]").forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  /* ── 6. Sticky page-nav active section ── */
  var pageNav = document.querySelector(".page-nav");
  if (pageNav && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(pageNav.querySelectorAll("a[href^='#']"));
    var secs = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("active"); });
        var active = links.filter(function (a) { return a.getAttribute("href") === "#" + e.target.id; })[0];
        if (active) active.classList.add("active");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    secs.forEach(function (s) { sio.observe(s); });
  }

  /* ── 7. Forms → WhatsApp ── */
  var WA = "https://wa.me/97140001234"; // ← REPLACE with real EuroVina WhatsApp number before launch
  document.querySelectorAll("form[data-wa]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var lines = ["Hi EuroVina, I would like to start an application."];
      fd.forEach(function (v, k) { if (v && v.toString().trim()) lines.push(k + ": " + v); });
      window.open(WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  });

  /* ── 8. Back-to-top ── */
  var btn = document.createElement("button");
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = "↑";
  document.body.appendChild(btn);
  btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  window.addEventListener("scroll", function () { btn.classList.toggle("show", window.scrollY > 700); }, { passive: true });

  /* ── 9. Footer year ── */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

})();
