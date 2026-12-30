// GoatCounter SPA route tracking for sub00k.com.

(function () {
  // Language and section changes share the same page.
  var lastPath = location.pathname;
  function count() {
    if (location.pathname === lastPath) return;
    lastPath = location.pathname;
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: lastPath + location.search });
    }
  }
  var push = history.pushState;
  history.pushState = function () {
    push.apply(this, arguments);
    count();
  };
  var replace = history.replaceState;
  history.replaceState = function () {
    replace.apply(this, arguments);
    count();
  };
  window.addEventListener('popstate', count);
})();
