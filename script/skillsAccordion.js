(function () {
  var cols = Array.prototype.slice.call(document.querySelectorAll(".skills-grid .skills-col"));
  if (!cols.length) return;

  var mq = window.matchMedia("(max-width: 640px)");

  function setOpen(col, open) {
    col.classList.toggle("is-open", open);
    var btn = col.querySelector(".skills-col-title");
    if (!btn) return;
    btn.setAttribute("aria-expanded", mq.matches ? String(open) : "true");
    btn.tabIndex = mq.matches ? 0 : -1;
  }

  cols.forEach(function (col) {
    var btn = col.querySelector(".skills-col-title");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!mq.matches) return;
      var willOpen = !col.classList.contains("is-open");
      cols.forEach(function (other) {
        setOpen(other, false);
      });
      if (willOpen) setOpen(col, true);
    });
  });

  function sync() {
    cols.forEach(function (col) {
      setOpen(col, col.classList.contains("is-open"));
    });
  }

  if (mq.addEventListener) mq.addEventListener("change", sync);
  else mq.addListener(sync);
  window.addEventListener("resize", sync);

  sync();
})();
