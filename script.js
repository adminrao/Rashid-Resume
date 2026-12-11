(function () {
  "use strict";

  var root = document.documentElement;

  // Theme toggle (persists in localStorage)
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  // Scroll progress bar
  var bar = document.getElementById("progress");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal sections on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Highlight the nav link of the section in view
  var links = document.querySelectorAll(".nav a");
  var sections = Array.prototype.map.call(links, function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  if ("IntersectionObserver" in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) navIo.observe(s); });
  }

  // Expand / collapse job cards
  document.querySelectorAll(".job-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var job = btn.closest(".job");
      var open = job.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Filter jobs by skill tag
  var filters = document.querySelectorAll(".filter");
  var jobs = document.querySelectorAll(".job");
  filters.forEach(function (f) {
    f.addEventListener("click", function () {
      var tag = f.getAttribute("data-filter");
      filters.forEach(function (x) { x.classList.toggle("active", x === f); });
      jobs.forEach(function (j) {
        var match = tag === "all" || j.getAttribute("data-tags").split(" ").indexOf(tag) !== -1;
        j.classList.toggle("dim", !match);
      });
    });
  });

  // Animated counters in the hero
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var start = null;
    el.textContent = "0";
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1000, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  // Copy email with toast
  var toast = document.getElementById("toast");
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, 1800);
  }
  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function () { showToast("Email copied"); });
      } else {
        showToast(email);
      }
    });
  }

  // Before printing: expand all jobs and clear filters
  window.addEventListener("beforeprint", function () {
    jobs.forEach(function (j) { j.classList.add("open"); j.classList.remove("dim"); });
  });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
