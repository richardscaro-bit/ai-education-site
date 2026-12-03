/* Section sub-nav menus. The first line marks JavaScript as on so the CSS can hide the panels.
   Mouse: hover opens, leaving closes, a click pins it open. Touch: tap the button to open or close.
   Keyboard: Enter or Space on the button opens or closes, Escape closes, Tab moves into the list. */
(function () {
  document.documentElement.classList.add("sj");

  function init() {
    var navs = document.querySelectorAll("nav.topic-links-menu");
    var all = [];
    Array.prototype.forEach.call(navs, function (nav) {
      var btn = nav.querySelector(".subnav-menu-btn");
      var panel = nav.querySelector(".subnav-panel");
      if (!btn || !panel) return;
      var pinned = false;
      var api = { nav: nav, close: function () { setOpen(false); } };
      all.push(api);

      function isOpen() { return nav.classList.contains("is-open"); }
      function setOpen(open) {
        if (open) all.forEach(function (o) { if (o !== api) o.close(); });
        nav.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (!open) pinned = false;
      }

      nav.addEventListener("pointerenter", function (e) {
        if (e.pointerType === "mouse") setOpen(true);
      });
      nav.addEventListener("pointerleave", function (e) {
        if (e.pointerType === "mouse" && !pinned) setOpen(false);
      });
      btn.addEventListener("click", function () {
        if (isOpen() && (pinned || !window.matchMedia("(hover: hover)").matches)) setOpen(false);
        else if (isOpen()) pinned = true;
        else { setOpen(true); pinned = true; }
      });
      nav.addEventListener("focusout", function (e) {
        if (e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
      });
      panel.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("a")) setOpen(false);
      });
      nav.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && isOpen()) {
          var inside = nav.contains(document.activeElement);
          setOpen(false);
          if (inside) btn.focus();
        }
      });
    });
    document.addEventListener("pointerdown", function (e) {
      all.forEach(function (o) { if (!o.nav.contains(e.target)) o.close(); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
