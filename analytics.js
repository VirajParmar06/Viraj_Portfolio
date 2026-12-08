// Visit counting with Vercel Web Analytics. No cookies, no personal data.
// The free plan counts page views only, so each thing worth counting is reported as its own page:
//   /play/stage-1, /play/stage-2, /play/duel, /play/drill-grid, /play/drill-peek   a mode was started from the menu
//   /profile, /email-click                                                        the profile was opened, the email link was clicked
//   /stage-1-finished, /stage-2-finished                                           a stage was played to the end
//   /no-3d, /phone                                                                 the visitor got the profile because the game could not run
(function () {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var sent = {};
  window.track = function (key) {
    if (sent[key]) return; // once per visit is enough
    sent[key] = 1;
    try { window.va('pageview', { path: '/' + key }); } catch (e) {}
  };
  var MODE = { story: 'play/stage-1', lab: 'play/stage-2', duel: 'play/duel', grid: 'play/drill-grid', peek: 'play/drill-peek' };
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-mode], #glanceOpen, a.mail') : null;
    if (!t) return;
    if (t.id === 'glanceOpen') window.track('profile');
    else if (t.classList.contains('mail')) window.track('email-click');
    else if (MODE[t.getAttribute('data-mode')]) window.track(MODE[t.getAttribute('data-mode')]);
  }, true);
})();
