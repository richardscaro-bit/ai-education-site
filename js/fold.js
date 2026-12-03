/* Section folding helper for long pages. Native details and summary do the folding.
   This script adds: Expand all and Collapse all buttons when a page has more than one
   folded section, opening a section when a link, search result or address hash points
   at it or at a card inside it, an item count in each summary, and opening every
   section while printing. Without this script the sections still open and close by click. */
(function () {
  var sections = Array.prototype.slice.call(document.querySelectorAll("details.category"));
  if (!sections.length) { return; }

  function openAncestors(el) {
    var opened = false;
    for (var n = el; n; n = n.parentElement) {
      if (n.tagName === "DETAILS" && !n.open) { n.open = true; opened = true; }
    }
    return opened;
  }

  function targetFromHash() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    return id ? document.getElementById(id) : null;
  }

  function revealTarget(el) {
    if (!el) { return; }
    var opened = openAncestors(el);
    if (opened || el.tagName === "DETAILS") {
      el.scrollIntoView();
      var summary = el.tagName === "DETAILS" ? el.querySelector("summary") : null;
      if (summary) { summary.focus({ preventScroll: true }); }
    }
  }

  /* item counts */
  sections.forEach(function (d) {
    var n = d.querySelectorAll("article.card").length;
    var summary = d.querySelector("summary");
    if (n && summary) {
      var span = document.createElement("span");
      span.className = "fold-count";
      span.textContent = n + (n === 1 ? " item" : " items");
      summary.appendChild(span);
    }
  });

  /* buttons: recommended for For educators (several sections). Not added when only References is folded. */
  var nav = document.querySelector('nav[aria-label="On this page"]');
  var status = document.createElement("p");
  status.className = "sr-status";
  status.setAttribute("role", "status");
  if (nav) {
    if (sections.length > 1) {
      var bar = document.createElement("div");
      bar.className = "fold-controls";
      function make(label, open, message) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = label;
        b.addEventListener("click", function () {
          sections.forEach(function (d) { d.open = open; });
          status.textContent = message;
        });
        return b;
      }
      bar.appendChild(make("Expand all", true, "All sections expanded."));
      bar.appendChild(make("Collapse all", false, "All sections collapsed."));
      bar.appendChild(status);
      nav.appendChild(bar);
    }

    /* clicking a jump link opens its section even when the hash is unchanged */
    nav.addEventListener("click", function (event) {
      var a = event.target.closest ? event.target.closest("a[href^='#']") : null;
      if (!a) { return; }
      var t = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
      if (t) { openAncestors(t); }
    });
  }

  window.addEventListener("hashchange", function () { revealTarget(targetFromHash()); });
  revealTarget(targetFromHash());

  /* printing: open everything, then restore */
  var before = null;
  window.addEventListener("beforeprint", function () {
    before = sections.map(function (d) { return d.open; });
    sections.forEach(function (d) { d.open = true; });
  });
  window.addEventListener("afterprint", function () {
    if (before) { sections.forEach(function (d, i) { d.open = before[i]; }); before = null; }
  });
})();

/* Compact jump bar: turns the "On this page" link list into one "Jump to a section" menu beside the fold buttons. The links stay in the page for screen readers without JavaScript. */
(function () {
  var nav = document.querySelector('nav[aria-label="On this page"]');
  if (!nav) { return; }
  var p = nav.querySelector("p");
  var links = p ? Array.prototype.slice.call(p.querySelectorAll('a[href^="#"]')) : [];
  if (links.length < 2) { return; }
  var row = document.createElement("div");
  row.className = "jump-row";
  var label = document.createElement("label");
  label.className = "jump-label";
  label.setAttribute("for", "jump-select");
  label.textContent = "Jump to";
  var sel = document.createElement("select");
  sel.id = "jump-select";
  var first = document.createElement("option");
  first.value = ""; first.textContent = "Choose a section (" + links.length + ")";
  sel.appendChild(first);
  links.forEach(function (a) {
    var o = document.createElement("option");
    o.value = a.getAttribute("href"); o.textContent = a.textContent;
    sel.appendChild(o);
  });
  sel.addEventListener("change", function () {
    if (!sel.value) { return; }
    var t = document.getElementById(decodeURIComponent(sel.value.slice(1)));
    if (location.hash === sel.value && t) {
      var n = t; while (n) { if (n.tagName === "DETAILS") { n.open = true; } n = n.parentElement; }
      t.scrollIntoView();
    } else { location.hash = sel.value; }
    sel.value = "";
  });
  row.appendChild(label);
  row.appendChild(sel);
  var bar = nav.querySelector(".fold-controls");
  if (bar) { row.appendChild(bar); }
  p.hidden = true;
  nav.classList.add("jump-ready");
  nav.appendChild(row);
})();
