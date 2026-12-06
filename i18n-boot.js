/* CalculatorPro — language bootstrap.
   Runs synchronously in <head>. Every page is built with its own language
   already in the HTML, and tools/build.mjs writes that language into
   <html lang=".." dir="..">, so the page language comes from the markup, not
   from a browser preference.

   A ?lang= parameter is still honoured for links shared before the
   per-language pages existed: the matching pack is loaded and i18n.js
   re-translates the page in place. That mode is the only one that needs the
   i18n-pending "no flash" class, because a baked page is already translated.

   The pack URL is taken from this script's own src, so it resolves to i18n/
   at the site root and to ../i18n/ on a language page.
   Optional attribute: data-extra="calc" | "blog" loads the page-specific
   dictionary (i18n/calc-xx.js, i18n/blog-xx.js) as well.
   data-dicts="name:hash,..." carries the build's content hash for each pack,
   so a changed translation gets a new URL instead of a stale cached one. */
(function () {
  "use strict";
  var SUPPORTED = ["en", "es", "fr", "de", "pt", "ar"];
  var RTL = ["ar"];

  function fromQuery() {
    try {
      var v = new URLSearchParams(location.search).get("lang");
      if (v && SUPPORTED.indexOf(v.toLowerCase()) > -1) return v.toLowerCase();
    } catch (e) {}
    return null;
  }

  var me = document.currentScript;
  var html = document.documentElement;
  var baked = html.getAttribute("lang") || "en";
  if (SUPPORTED.indexOf(baked) < 0) baked = "en";

  /* English has no pack of its own: only the English pages are built with
     English baked in, so "?lang=en" on a translated page is ignored rather
     than turning the page into English without the text to do it with. */
  var q = fromQuery();
  if (q === "en" && baked !== "en") q = null;
  var lang = q || baked;

  html.setAttribute("lang", lang);
  html.setAttribute("dir", RTL.indexOf(lang) > -1 ? "rtl" : "ltr");
  html.setAttribute("data-lang", lang);
  window.__cpLang = lang;
  window.__cpRtl = RTL.indexOf(lang) > -1;

  if (lang === "en") return;

  var extra = me && me.getAttribute("data-extra");
  var src = (me && me.getAttribute("src")) || "";
  var base = src.slice(0, src.lastIndexOf("/") + 1);
  var vers = {};
  var list = (me && me.getAttribute("data-dicts")) || "";
  list.split(",").forEach(function (p) {
    var i = p.indexOf(":");
    if (i > 0) vers[p.slice(0, i)] = p.slice(i + 1);
  });
  function pack(name) {
    return base + "i18n/" + name + ".js" + (vers[name] ? "?v=" + vers[name] : "");
  }

  if (lang !== baked) {
    html.className = (html.className ? html.className + " " : "") + "i18n-pending";
  }
  document.write('<script src="' + pack(lang) + '"><\/script>');
  if (extra) {
    document.write('<script src="' + pack(extra + "-" + lang) + '"><\/script>');
  }
})();
