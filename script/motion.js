(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var glow = document.querySelector(".cursor-glow");

  var selectors = [
    ".hero-badge",
    ".hero-title",
    ".hero-sub",
    ".hero-actions",
    ".hero-meta",
    ".manifesto-inner",
    ".section-head",
    ".skills-col",
    ".col-block-title",
    ".exp-item",
    ".cert-card",
    ".work-card",
    ".featured",
    ".contact-form",
    ".contact-aside",
    ".x-card",
    ".footer-grid > div",
    ".footer-bottom"
  ];

  var revealEls = [];

  selectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, index) {
      el.classList.add("reveal");
      el.style.setProperty("--d", (index % 6) * 80 + "ms");
      revealEls.push(el);
    });
  });

  function settle(el) {
    el.classList.add("is-settled");
  }

  function show(el) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.classList.add("is-in");
        if (reduce.matches) {
          settle(el);
          return;
        }
        var done = function (event) {
          if (event && event.propertyName && event.propertyName !== "opacity" && event.propertyName !== "transform") return;
          settle(el);
          el.removeEventListener("transitionend", done);
        };
        el.addEventListener("transitionend", done);
        setTimeout(function () { settle(el); }, 2000);
      });
    });
  }

  if (reduce.matches || !("IntersectionObserver" in window)) {
    revealEls.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        show(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  window.addEventListener("load", function () {
    setTimeout(function () {
      if (!document.querySelector(".reveal.is-in")) {
        document.documentElement.classList.add("motion-off");
      }
    }, 2000);
  });

  if (glow && fine.matches && !reduce.matches) {
    var x = window.innerWidth / 2;
    var y = window.innerHeight / 3;
    var tx = x;
    var ty = y;
    var raf = 0;

    function tick() {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      glow.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      tx = event.clientX;
      ty = event.clientY;
      glow.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      glow.classList.remove("is-on");
    });
  }
})();
