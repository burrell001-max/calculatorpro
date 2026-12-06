/* CalculatorPro — language bootstrap.
   Runs synchronously in <head>: chooses the language, sets <html lang/dir>,
   and loads that language's UI dictionary before the page paints so no
   English text flashes on translated pages.
   Optional attribute on the tag: data-extra="calc" | "blog" loads the
   page-specific dictionary (i18n/calc-xx.js, i18n/blog-xx.js) as well. */
(function () {
  "use strict";
  var SUPPORTED = ["en", "es", "fr", "de", "pt", "ar"];
  var RTL = ["ar"];
  var KEY = "cp_lang";

  function fromQuery() {
    try {
      var v = new URLSearchParams(location.search).get("lang");
      if (v && SUPPORTED.indexOf(v) > -1) return v.toLowerCase();
    } catch (e) {}
    return null;
  }
  function stored() {
    try {
      var v = localStorage.getItem(KEY);
      if (v && SUPPORTED.indexOf(v) > -1) return v;
    } catch (e) {}
    return null;
  }
  function browser() {
    var n = String((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(n) > -1 ? n : "en";
  }

  var q = fromQuery();
  var lang = q || stored() || browser();
  if (q) {
    try { localStorage.setItem(KEY, q); } catch (e) {}
  }

  var html = document.documentElement;
  html.setAttribute("lang", lang);
  html.setAttribute("dir", RTL.indexOf(lang) > -1 ? "rtl" : "ltr");
  html.setAttribute("data-lang", lang);
  window.__cpLang = lang;
  window.__cpRtl = RTL.indexOf(lang) > -1;

  if (lang !== "en") {
    html.className = (html.className ? html.className + " " : "") + "i18n-pending";
    document.write('<script src="i18n/' + lang + '.js"><\/script>');
    var me = document.currentScript;
    var extra = me && me.getAttribute("data-extra");
    if (extra) {
      document.write('<script src="i18n/' + extra + "-" + lang + '.js"><\/script>');
    }
  }
})();
