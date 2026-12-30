// Before the first paint, as a file of its own, because no script stands inside a page (Content-Security-Policy). It says that
// scripts run, and hides what the page's script is about to change, until that's done or 3 seconds are over
(function () {
  var html = document.documentElement;
  html.setAttribute('data-js', '');
  if (!document.currentScript || !document.currentScript.hasAttribute('data-wait')) return;
  html.classList.add('a-wait');
  setTimeout(function () { html.classList.remove('a-wait'); }, 3000);
})();
