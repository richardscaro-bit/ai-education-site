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

/* Old in-page links on the hub go to the activity's own page or to the list of activities by level */
(function () {
  if (document.body.classList.contains('activity-page')) { return; }
  var pages = {
 "a-cmu-who": "classroom-who-does-chatgpt-think-you-are.html",
 "a-cmu-earn-a": "classroom-how-do-i-earn-an-a-on-this-assignment.html",
 "a-aipp-align": "classroom-align-on-the-line-making-ethical-lines-visible.html",
 "a-aipp-annbib": "classroom-build-an-annotated-bibliography-with-ai.html",
 "a-actfl-interchange": "classroom-ai-interchange-conversation-practice.html",
 "a-math-critique": "classroom-critique-an-ai-generated-mathematical-argument.html",
 "a-nsta-observe": "classroom-notice-and-wonder-with-ai-generated-science.html",
 "a-nsta-concept": "classroom-critique-an-ai-concept-map.html",
 "a-cmu-debug": "classroom-find-and-fix-errors-in-ai-generated-code.html",
 "a-aipp-history": "classroom-immersive-history-a-first-person-narrative.html",
 "a-art-vocab": "classroom-reverse-engineer-an-image-to-build-visual.html",
 "a-sydney-bmc": "classroom-map-competitors-onto-a-business-model-canvas.html",
 "a-tcd-nursing": "classroom-critique-an-ai-drafted-nursing-care-plan.html",
 "a-cmu-flash": "classroom-flash-brief-an-ai-only-brief.html",
 "a-nsw-feedback": "classroom-get-feedback-on-writing-against-the-lesson.html",
 "a-nsw-eald": "classroom-explain-a-word-or-phrase-then-quiz-or-translate.html",
 "a-hk-avatar": "classroom-interview-an-ai-avatar-of-a-child-in-the-past.html",
 "a-javed-geo": "classroom-draft-a-three-tier-year-8-geography-task.html",
 "a-apa-contrib": "classroom-write-an-ai-contribution-statement-for-a-paper.html",
 "a-usc-protocol": "classroom-decide-how-students-may-use-ai-on-an-assignment.html",
 "a-carter-aissign": "classroom-aissignment-explore-a-topic-chain-prompts.html"
};
  var sections = {
 "#any-subject": "#by-level",
 "#writing-languages": "#by-level",
 "#math-science-computing": "#by-level",
 "#history-art-business-health": "#by-level",
 "#k12-and-languages": "#by-level",
 "#writing-disclosure-decisions": "#by-level",
 "#at-a-glance": "#by-level"
};
  function go() {
    var h = window.location.hash;
    if (!h) { return; }
    var id = h.slice(1);
    if (pages[id]) { window.location.replace(pages[id]); return; }
    if (sections[h]) {
      var el = document.getElementById(sections[h].slice(1));
      if (el) { if (window.history && window.history.replaceState) { window.history.replaceState(null, '', sections[h]); } el.scrollIntoView(); }
    }
  }
  go();
  window.addEventListener('hashchange', go);
})();
