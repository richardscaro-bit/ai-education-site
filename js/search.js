/* Client-side search for the site. Uses the static index in search-index.js. No network requests. */
(function () {
  var input = document.getElementById("site-search-input");
  var out = document.getElementById("site-search-results");
  var index = window.SITE_SEARCH_INDEX || [];
  if (!input || !out) { return; }
  var here = (location.pathname.split("/").pop() || "home.html");
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fold(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019]/g, "'"); }
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function wordRe(t) { return new RegExp("(^|[^a-z0-9])" + reEsc(t)); }
  var prepared = index.map(function (e) {
    return { e: e, page: fold(e.page), heading: fold(e.heading || ""), text: fold(e.text || "") };
  });
  function snippet(text, terms) {
    var low = fold(text), i = -1;
    for (var k = 0; k < terms.length && i < 0; k++) { var m = low.match(wordRe(terms[k])); if (m) { i = m.index + m[1].length; } }
    if (i < 0) { i = 0; }
    var start = Math.max(0, i - 60), end = Math.min(text.length, i + 140);
    var s = esc((start > 0 ? "... " : "") + text.slice(start, end) + (end < text.length ? " ..." : ""));
    terms.forEach(function (t) {
      s = s.replace(new RegExp("(^|[^A-Za-z0-9])(" + reEsc(esc(t)) + ")", "gi"), "$1<mark>$2</mark>");
    });
    return s;
  }
  function run() {
    var q = fold(input.value.trim());
    if (q.length < 2) { out.innerHTML = ""; return; }
    var terms = q.split(/\s+/).filter(Boolean);
    var res = [], seen = {};
    prepared.forEach(function (p) {
      var score = 0;
      for (var j = 0; j < terms.length; j++) {
        var re = wordRe(terms[j]), s = 0;
        if (re.test(p.heading)) { s += 10; }
        if (re.test(p.page)) { s += 6; }
        if (re.test(p.text)) { s += 2; }
        if (!s) { return; }
        score += s;
      }
      if (p.heading.indexOf(q) !== -1) { score += 15; }
      else if (p.text.indexOf(q) !== -1) { score += 4; }
      if (p.e.page === "Home") { score -= 3; }
      var key = p.heading || p.e.url;
      if (seen[key] !== undefined) {
        if (res[seen[key]].score >= score) { return; }
        res[seen[key]] = { e: p.e, score: score }; return;
      }
      seen[key] = res.length; res.push({ e: p.e, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    var html = "<p class=\"search-count\">" + (res.length ? res.length + (res.length === 1 ? " result" : " results") : "No results. Try a different word.") + "</p>";
    if (res.length) {
      html += "<ol class=\"search-list\">";
      res.slice(0, 40).forEach(function (r) {
        var e = r.e;
        html += "<li><a href=\"" + esc(e.url) + "\"><span class=\"search-page\">" + esc(e.page) + "</span>" + (e.heading ? ": " + esc(e.heading) : "") + "</a>" +
                "<span class=\"search-snippet\">" + snippet(e.text || "", terms) + "</span></li>";
      });
      html += "</ol>";
    }
    out.innerHTML = html;
  }
  input.addEventListener("input", run);
  input.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") { var a = out.querySelector("a"); if (a) { ev.preventDefault(); a.click(); } }
    else if (ev.key === "Escape") { input.value = ""; out.innerHTML = ""; }
  });
  out.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a");
    if (a && a.getAttribute("href").split("#")[0] === here) { setTimeout(function () { out.innerHTML = ""; }, 0); }
  });
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest || !ev.target.closest(".site-search")) { out.innerHTML = ""; }
  });
  input.addEventListener("focus", function () { if (input.value.trim().length >= 2) { run(); } });
})();
