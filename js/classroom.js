/* Classroom resources: Copy buttons for student instructions and a Print this activity button. No dependencies. */
(function () {
  function announce(btn, msg) {
    var s = btn.parentNode.querySelector('.cp-status');
    if (s) { s.textContent = ''; setTimeout(function () { s.textContent = msg; }, 30); }
  }
  function legacyCopy(el) {
    var r = document.createRange(), sel = window.getSelection(), ok = false;
    r.selectNodeContents(el); sel.removeAllRanges(); sel.addRange(r);
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    if (!ok) { el.focus(); }
    return ok;
  }
  function done(btn, ok) {
    var old = btn.getAttribute('data-label') || 'Copy';
    btn.textContent = ok ? 'Copied' : 'Press Ctrl+C to copy';
    btn.setAttribute('data-state', ok ? 'done' : 'manual');
    announce(btn, ok ? 'Student instructions copied to the clipboard.' : 'Text is selected. Press Control C or Command C to copy.');
    setTimeout(function () { btn.textContent = old; btn.removeAttribute('data-state'); }, 2500);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.copy-btn'), function (btn) {
    btn.setAttribute('data-label', btn.textContent);
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.getAttribute('data-target'));
      if (!el) { return; }
      var text = el.innerText || el.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(btn, true); }, function () { done(btn, legacyCopy(el)); });
      } else { done(btn, legacyCopy(el)); }
    });
  });
  function clearPrint() {
    document.body.classList.remove('print-one');
    Array.prototype.forEach.call(document.querySelectorAll('.print-me'), function (a) { a.classList.remove('print-me'); });
  }
  window.addEventListener('afterprint', clearPrint);
  Array.prototype.forEach.call(document.querySelectorAll('.print-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var art = document.getElementById(btn.getAttribute('data-target'));
      if (!art) { return; }
      clearPrint();
      art.classList.add('print-me');
      document.body.classList.add('print-one');
      window.print();
    });
  });
})();

/* Older in-page links to the former subject sections now go to the first activity of that section */
(function () {
  var legacy = { '#any-subject': 'a-cmu-who', '#writing-languages': 'a-aipp-annbib', '#math-science-computing': 'a-math-critique', '#history-art-business-health': 'a-aipp-history' };
  function go() {
    var id = legacy[window.location.hash];
    if (!id) { return; }
    var el = document.getElementById(id);
    if (el) { if (window.history && window.history.replaceState) { window.history.replaceState(null, '', '#' + id); } el.scrollIntoView(); }
  }
  go();
  window.addEventListener('hashchange', go);
})();
