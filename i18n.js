/* CalculatorPro — translation engine, language switcher and header behaviour.
   Loaded with defer on every page. The language dictionary for the current
   language was already loaded synchronously in <head> (i18n-boot.js), so the
   page is translated before it becomes visible. */
(function () {
  "use strict";

  var SUPPORTED = [
    ["en", "English", "ltr"],
    ["es", "Español", "ltr"],
    ["fr", "Français", "ltr"],
    ["de", "Deutsch", "ltr"],
    ["pt", "Português", "ltr"],
    ["ar", "العربية", "rtl"]
  ];
  var OG_LOCALE = { en: "en_US", es: "es_ES", fr: "fr_FR", de: "de_DE", pt: "pt_BR", ar: "ar_AR" };
  var LANG = window.__cpLang || "en";
  var D = window.I18N || null;

  function dictLookup(k) {
    if (D && D.ui && Object.prototype.hasOwnProperty.call(D.ui, k)) return D.ui[k];
    return null;
  }
  function t(k, fallback) {
    var v = dictLookup(k);
    return (v === null || v === undefined || v === "") ? (fallback != null ? fallback : k) : v;
  }
  function T(s, args) {
    if (!s) return s;
    var map = window.CP_CALC || null;
    var tpl = (map && Object.prototype.hasOwnProperty.call(map, s)) ? map[s] : s;
    if (args && args.length) {
      tpl = tpl.replace(/\{(\d)\}/g, function (m, i) {
        return args[+i] != null ? args[+i] : m;
      });
    }
    return tpl;
  }
  function has(key) { return dictLookup(key) !== null; }

  /* ---------- URLs ---------- */
  function langUrl(lang) {
    var u = new URL(location.href);
    u.searchParams.delete("lang");
    u.hash = "";
    if (lang !== "en") u.searchParams.set("lang", lang);
    return u.toString();
  }
  function absUrl(file) { return new URL(file, location.href).toString(); }

  /* ---------- meta ---------- */
  function setMeta(attr, name, value) {
    var el = document.querySelector('meta[' + attr + '="' + name + '"]');
    if (el) el.setAttribute("content", value);
  }
  function patchLd(node, meta) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { node.forEach(function (n) { patchLd(n, meta); }); return; }
    if (node["@graph"]) patchLd(node["@graph"], meta);
    if ("inLanguage" in node) node.inLanguage = LANG;
    if (meta && meta.ldTitle && (node["@type"] === "WebPage" || node["@type"] === "Article" || node["@type"] === "WebApplication" || node["@type"] === "SoftwareApplication")) {
      if (node.name) node.name = meta.ldTitle;
      if (node.headline) node.headline = meta.title;
      if (node.description) node.description = meta.desc;
    }
  }
  function applyMeta() {
    var id = document.body.getAttribute("data-page");
    var art = document.body.getAttribute("data-article");
    var m = D && D.meta && (D.meta[art ? id + ":" + art : id] || D.meta[id]);
    if (!m) return;
    if (m.title) {
      document.title = m.title;
      setMeta("property", "og:title", m.title);
      setMeta("name", "twitter:title", m.title);
    }
    if (m.desc) {
      setMeta("name", "description", m.desc);
      setMeta("property", "og:description", m.desc);
      setMeta("name", "twitter:description", m.desc);
    }
    setMeta("property", "og:locale", OG_LOCALE[LANG] || "en_US");
    var canonUrl = langUrl(LANG);
    var canon = document.getElementById("canonical");
    if (canon) canon.setAttribute("href", canonUrl);
    var ogurl = document.getElementById("ogurl");
    if (ogurl) ogurl.setAttribute("content", canonUrl);
    var ld = document.getElementById("ld");
    if (ld) {
      try {
        var obj = JSON.parse(ld.textContent);
        patchLd(obj, m);
        ld.textContent = JSON.stringify(obj);
      } catch (e) {}
    }
  }

  /* ---------- text ---------- */
  function applyText() {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], k = el.getAttribute("data-i18n"), v = dictLookup(k);
      if (v !== null) el.textContent = v;
    }
    nodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < nodes.length; j++) {
      var el2 = nodes[j], k2 = el2.getAttribute("data-i18n-html"), v2 = dictLookup(k2);
      if (v2 !== null) el2.innerHTML = v2;
    }
    nodes = document.querySelectorAll("[data-i18n-ph]");
    for (var a = 0; a < nodes.length; a++) {
      var v3 = dictLookup(nodes[a].getAttribute("data-i18n-ph"));
      if (v3 !== null) nodes[a].setAttribute("placeholder", v3);
    }
    nodes = document.querySelectorAll("[data-i18n-aria]");
    for (var b = 0; b < nodes.length; b++) {
      var v4 = dictLookup(nodes[b].getAttribute("data-i18n-aria"));
      if (v4 !== null) nodes[b].setAttribute("aria-label", v4);
    }
    nodes = document.querySelectorAll("[data-i18n-title]");
    for (var c = 0; c < nodes.length; c++) {
      var v5 = dictLookup(nodes[c].getAttribute("data-i18n-title"));
      if (v5 !== null) nodes[c].setAttribute("title", v5);
    }
  }

  /* ---------- article bodies (loaded per article page) ---------- */
  function applyArticle() {
    var slug = document.body.getAttribute("data-article");
    if (!slug || !window.CP_BLOG) return;
    var pack = window.CP_BLOG[slug];
    if (!pack) return;
    var body = document.getElementById("article-body");
    if (body && pack.body) body.innerHTML = pack.body;
    if (pack.title) {
      var h1 = document.getElementById("article-title");
      if (h1) h1.textContent = pack.title;
      document.title = pack.title + " | CalculatorPro";
      setMeta("property", "og:title", pack.title);
      setMeta("name", "twitter:title", pack.title);
    }
    if (pack.desc) {
      setMeta("name", "description", pack.desc);
      setMeta("property", "og:description", pack.desc);
      setMeta("name", "twitter:description", pack.desc);
    }
    if (pack.date) {
      var dt = document.querySelector("[data-article-date]");
      if (dt) dt.textContent = pack.date;
    }
  }

  /* ---------- header ---------- */
  function closeAll(except) {
    var all = document.querySelectorAll(".dd.open, .lang.open");
    for (var i = 0; i < all.length; i++) {
      if (all[i] === except) continue;
      all[i].classList.remove("open");
      var b = all[i].querySelector("[aria-expanded]");
      if (b) b.setAttribute("aria-expanded", "false");
    }
  }
  function wireHeader() {
    var toggler = document.getElementById("navtog"), nav = document.getElementById("primary-nav");
    if (toggler && nav) {
      toggler.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggler.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll(".dd, .lang"), function (wrap) {
      var btn = wrap.querySelector("button");
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var open = wrap.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) closeAll(wrap);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { wrap.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
      });
      if (window.matchMedia && window.matchMedia("(hover:hover) and (min-width:901px)").matches) {
        wrap.addEventListener("mouseenter", function () {
          wrap.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        });
        wrap.addEventListener("mouseleave", function () {
          wrap.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        });
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".dd, .lang")) closeAll(null);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll(null);
    });
    // highlight the current tool inside the dropdown
    var here = location.pathname.split("/").pop() || "index.html";
    Array.prototype.forEach.call(document.querySelectorAll(".ddmenu a"), function (a) {
      var href = (a.getAttribute("href") || "").split("?")[0];
      if (href && href === here) a.classList.add("ok");
    });
  }
  function buildLangMenu() {
    var menu = document.getElementById("langmenu");
    var label = document.getElementById("langlabel");
    if (label) label.textContent = (SUPPORTED.filter(function (s) { return s[0] === LANG; })[0] || SUPPORTED[0])[1];
    if (!menu) return;
    var html = "";
    for (var i = 0; i < SUPPORTED.length; i++) {
      var s = SUPPORTED[i];
      html += '<li role="none"><a role="option" aria-selected="' + (s[0] === LANG) + '" hreflang="' + s[0] + '" lang="' + s[0] + '"' +
        (s[0] === LANG ? ' class="cur"' : "") + ' href="' + langUrl(s[0]) + '">' + s[1] + '</a></li>';
    }
    menu.innerHTML = html;
    Array.prototype.forEach.call(menu.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () {
        try { localStorage.setItem("cp_lang", a.getAttribute("hreflang")); } catch (e) {}
      });
    });
  }

  /* ---------- public API ---------- */
  window.CP = {
    lang: LANG,
    t: t,
    T: T,
    has: has,
    langUrl: langUrl,
    apply: function () { applyText(); applyArticle(); applyMeta(); }
  };

  applyText();
  applyArticle();
  applyMeta();
  buildLangMenu();
  wireHeader();
  var root = document.documentElement;
  root.classList.remove("i18n-pending");
  root.classList.add("i18n-ready");
})();
