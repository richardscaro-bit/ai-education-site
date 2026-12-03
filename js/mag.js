/* Magazine layout helpers: Research menu, keyboard search, and the Sources box on small screens. */
(function () {
  /* Research drop-down menu in the top bar */
  var dropBtn = document.querySelector(".drop-btn");
  var drop = document.getElementById("research-menu");
  function setDrop(open) {
    if (!dropBtn) { return; }
    dropBtn.setAttribute("aria-expanded", open ? "true" : "false");
    drop.classList.toggle("open", open);
  }
  if (dropBtn && drop) {
    dropBtn.addEventListener("click", function () { setDrop(dropBtn.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav-drop")) { setDrop(false); } });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dropBtn.getAttribute("aria-expanded") === "true") { setDrop(false); dropBtn.focus(); }
    });
    drop.addEventListener("focusout", function (e) { if (!e.relatedTarget || !e.relatedTarget.closest(".nav-drop")) { setDrop(false); } });
  }

  /* Keyboard search: "/" focuses the search box, arrow keys move through results */
  var input = document.getElementById("site-search-input");
  var out = document.getElementById("site-search-results");
  if (input && out) {
    document.addEventListener("keydown", function (e) {
      var t = e.target, typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); input.focus(); input.select(); }
    });
    function links() { return Array.prototype.slice.call(out.querySelectorAll("a")); }
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { var l = links(); if (l.length) { e.preventDefault(); l[0].focus(); } }
    });
    out.addEventListener("keydown", function (e) {
      var l = links(), i = l.indexOf(document.activeElement);
      if (i < 0) { return; }
      if (e.key === "ArrowDown") { e.preventDefault(); (l[i + 1] || l[i]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (i === 0) { input.focus(); } else { l[i - 1].focus(); } }
      else if (e.key === "Escape") { e.preventDefault(); input.focus(); }
    });
  }

  /* Sources box starts closed on small screens so the article comes first */
  var box = document.querySelector("details.src-box");
  if (box && window.matchMedia && window.matchMedia("(max-width: 960px)").matches) { box.open = false; }
})();
