/* Client-side search for the local preview. Uses the static index in search-index.js. No network requests. */
(function () {
  var input = document.getElementById("site-search-input");
  var out = document.getElementById("site-search-results");
  var index = window.SITE_SEARCH_INDEX || [];
  if (!input || !out) { return; }
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function snippet(text, term) {
    var i = text.toLowerCase().indexOf(term);
    var start = Math.max(0, i - 70);
    var end = Math.min(text.length, i + term.length + 110);
    return (start > 0 ? "... " : "") + text.slice(start, end) + (end < text.length ? " ..." : "");
  }
  function run() {
    var q = input.value.trim().toLowerCase();
    if (q.length < 2) { out.innerHTML = ""; return; }
    var terms = q.split(/\s+/);
    var hits = [];
    for (var k = 0; k < index.length; k++) {
      var e = index[k];
      var hay = (e.page + " " + e.heading + " " + e.text).toLowerCase();
      var ok = true;
      for (var j = 0; j < terms.length; j++) { if (hay.indexOf(terms[j]) === -1) { ok = false; break; } }
      if (ok) { hits.push(e); }
    }
    var html = "<p class=\"search-count\">" + hits.length + (hits.length === 1 ? " result" : " results") + "</p>";
    if (hits.length) {
      html += "<ol class=\"search-list\">";
      for (var h = 0; h < Math.min(hits.length, 40); h++) {
        var r = hits[h];
        html += "<li><a href=\"" + esc(r.url) + "\">" + esc(r.page) + (r.heading ? ": " + esc(r.heading) : "") + "</a>" +
                "<span class=\"search-snippet\">" + esc(snippet(r.text, terms[0])) + "</span></li>";
      }
      html += "</ol>";
    }
    out.innerHTML = html;
  }
  input.addEventListener("input", run);
})();
