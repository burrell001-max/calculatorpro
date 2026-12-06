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

  /* Absolute URL of the site root. This script is loaded as "i18n.js" at the
     root and "../i18n.js" on a language page, and its own src is the only
     reliable way to find the root from either depth. */
  var SELF = (function () {
    try { return document.currentScript && document.currentScript.src; } catch (e) { return null; }
  })();
  var SITE_ROOT = (function () {
    try {
      var u = new URL(SELF || location.href);
      return u.origin + u.pathname.slice(0, u.pathname.lastIndexOf("/") + 1);
    } catch (e) { return location.origin + "/"; }
  })();
  var SITE_PATH = SITE_ROOT.replace(/^https?:\/\/[^/]+/, "");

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

  /* ---------- URLs ----------
     Every language has its own real pages: English at the site root, the other
     five one directory down (/de/privacy.html). langUrl maps the page you are
     on to the same page in another language, so the canonical tag, og:url and
     the language menu all point at a real address instead of a ?lang= variant
     and a query string never reaches a canonical. */
  function langUrl(lang) {
    var rel = location.pathname;
    if (SITE_PATH && rel.indexOf(SITE_PATH) === 0) rel = rel.slice(SITE_PATH.length);
    rel = rel.replace(/^\/+/, "").replace(/^(es|fr|de|pt|ar)\//, "");
    return SITE_ROOT + (lang === "en" ? "" : lang + "/") + rel;
  }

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
    /* Calculator strings carry the English source as their value and are read
       from CP_CALC, the same dictionary the page script uses. */
    nodes = document.querySelectorAll("[data-calc]");
    for (var e = 0; e < nodes.length; e++) {
      var src = nodes[e].getAttribute("data-calc"), shown = T(src);
      if (shown !== src) nodes[e].textContent = shown;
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
      all[i].classList.remove("pinned");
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
      /* Hover can open the menu before the click arrives. A click on a menu that
         hover opened therefore pins it open instead of toggling it shut; the
         next click closes it. Leaving with the pointer only closes an unpinned
         menu, and devices without hover get a plain click toggle. */
      var setOpen = function (open, pinned) {
        wrap.classList.toggle("open", !!open);
        wrap.classList.toggle("pinned", !!(open && pinned));
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      };
      var isOpen = function () { return wrap.classList.contains("open"); };
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        if (!isOpen()) { setOpen(true, true); closeAll(wrap); return; }
        if (wrap.classList.contains("pinned") || e.detail === 0) { setOpen(false, false); return; }
        setOpen(true, true);
        closeAll(wrap);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { setOpen(false, false); btn.focus(); }
      });
      if (window.matchMedia && window.matchMedia("(hover:hover) and (min-width:901px)").matches) {
        wrap.addEventListener("mouseenter", function () {
          if (isOpen()) return;
          setOpen(true, false);
          closeAll(wrap);
        });
        wrap.addEventListener("mouseleave", function () {
          if (!wrap.classList.contains("pinned")) setOpen(false, false);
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
  }

  /* ---------- locale-aware numbers ----------
     Numbers are read and written in the page language's convention:
     "400.000" is 400000 in Spanish, "1.200,50" is 1200.5 in German, and
     "1,200.50" stays 1200.5 in English. Arabic uses Latin digits so typed and
     shown values match the input fields. */
  var NUM_LOCALE = { en: "en-US", es: "es-ES", fr: "fr-FR", de: "de-DE", pt: "pt-BR", ar: "ar-EG-u-nu-latn" };
  /* Separators are listed rather than read back from Intl: es-ES leaves
     four-digit numbers ungrouped (1234,5), so probing with 1234.5 returns no
     thousands separator at all. 1234567,5 would work, but a fixed table is
     simpler to reason about and to test. */
  var NUM_SEPARATORS = {
    en: { group: ",", dec: "." },
    es: { group: ".", dec: "," },
    fr: { group: "\u202f", dec: "," },
    de: { group: ".", dec: "," },
    pt: { group: ".", dec: "," },
    ar: { group: ",", dec: "." }
  };
  function numberLocale() { return NUM_LOCALE[LANG] || NUM_LOCALE.en; }
  function separators() { return NUM_SEPARATORS[LANG] || NUM_SEPARATORS.en; }
  function asciiDigits(s) {
    return String(s)
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06f0-\u06f9]/g, function (d) { return String(d.charCodeAt(0) - 0x06f0); })
      .replace(/\u066b/g, ".")
      .replace(/\u066c/g, ",");
  }
  function parseNumber(raw) {
    if (typeof raw === "number") return raw;
    var s = asciiDigits(raw == null ? "" : raw).replace(/[^0-9.,\-]/g, "");
    if (!s) return NaN;
    var sign = s.charAt(0) === "-" ? -1 : 1;
    s = s.split("-").join("");
    if (!s) return NaN;
    var sep = separators(), group = sep.group, dec = sep.dec;
    var dots = (s.match(/\./g) || []).length, commas = (s.match(/,/g) || []).length;
    if (dots && commas) {
      var decimalChar = s.lastIndexOf(".") > s.lastIndexOf(",") ? "." : ",";
      var groupChar = decimalChar === "." ? "," : ".";
      s = s.split(groupChar).join("");
      if (decimalChar === ",") s = s.split(",").join(".");
    } else if (dots || commas) {
      var c = dots ? "." : ",", count = dots || commas, parts = s.split(c), tail = parts[parts.length - 1];
      var isGroup = count > 1 || (c === group && c !== dec && tail.length === 3);
      if (isGroup) s = parts.join("");
      else if (c === ",") s = parts.join(".");
    }
    var n = parseFloat(s);
    return isFinite(n) ? sign * n : NaN;
  }
  function formatNumber(n, opts) {
    var v = isFinite(n) ? n : 0;
    try { return new Intl.NumberFormat(numberLocale(), opts || {}).format(v); }
    catch (e) { return String(v); }
  }
  function formatMoney(n, digits) {
    var d = digits === 0 ? 0 : 2, v = isFinite(n) ? n : 0;
    try {
      return new Intl.NumberFormat(numberLocale(), { style: "currency", currency: "USD", minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
    } catch (e) {
      return (v < 0 ? "-" : "") + "$" + Math.abs(v).toFixed(d);
    }
  }
  function formatPercent(n, digits) {
    var d = typeof digits === "number" ? digits : 1;
    return formatNumber(n, { minimumFractionDigits: d, maximumFractionDigits: d }) + "%";
  }

  /* ---------- screen-reader announcements ----------
     Every calculator recalculates on each input event, so a live region on the
     result itself reads out each half-typed number. announce() leaves the
     visible result instant and gives assistive technology only the finished
     sentence: it waits for the visitor to stop typing (700 ms), or answers
     after 150 ms when a button was pressed. One hidden status region per page
     carries the text, so a sequence of keystrokes is never read out. */
  var liveEl = null, liveTimer = 0;
  function liveRegion() {
    if (liveEl && liveEl.parentNode) return liveEl;
    liveEl = document.createElement("div");
    liveEl.id = "cp-live";
    liveEl.className = "sr-only";
    liveEl.setAttribute("role", "status");
    liveEl.setAttribute("aria-live", "polite");
    liveEl.setAttribute("aria-atomic", "true");
    document.body.appendChild(liveEl);
    return liveEl;
  }
  function announce(text, now) {
    var s = text == null ? "" : String(text), el = liveRegion();
    if (liveTimer) window.clearTimeout(liveTimer);
    liveTimer = window.setTimeout(function () {
      liveTimer = 0;
      if (s === el.textContent) {
        if (!now) return; /* the sentence did not change, so stay quiet */
        el.textContent = ""; /* a pressed button still gets an answer */
        window.setTimeout(function () { el.textContent = s; }, 80);
        return;
      }
      el.textContent = s;
    }, now ? 150 : 700);
  }

  /* ---------- calculator state in the address bar ----------
     A calculator can be linked with its inputs filled in, e.g.
     loan-calculator.html?amount=400000&rate=6.5&term=30. fill() reads the query
     once at load; sync() rewrites it as the visitor edits, leaving fields that
     still hold their default out of the URL. Numbers go into the URL as plain
     dot decimals, so 6,5 typed on a German keyboard travels as 6.5 and opens
     as 6.5 anywhere; parseNumber() accepts either form in every language. */
  var ORIG = {}, paramTimer = 0, paramLast = "";

  function queryMap() {
    var out = {}, s = "";
    try { s = (location && location.search) || ""; } catch (e) { return out; }
    if (!s || s.charAt(0) !== "?") return out;
    s.slice(1).split("&").forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf("="), k = i < 0 ? kv : kv.slice(0, i), v = i < 0 ? "" : kv.slice(i + 1);
      try { k = decodeURIComponent(k.replace(/\+/g, " ")); v = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e) { return; }
      if (k && !Object.prototype.hasOwnProperty.call(out, k)) out[k] = v;
    });
    return out;
  }

  /* A single number in any of the site's input styles, as dot decimal; null for
     anything else (a list, an expression, a currency code, a date). */
  function plainNumber(v) {
    var t = String(v == null ? "" : v).replace(/[\s\u00a0'\u2019]/g, "");
    if (!/^-?[0-9]+([.,][0-9]+)?$/.test(t)) return null;
    var n = parseNumber(t);
    return isFinite(n) ? String(n) : null;
  }

  function paramValue(el) {
    if (el.type === "checkbox") return el.checked ? "1" : "0";
    var p = plainNumber(el.value);
    return p !== null ? p : String(el.value == null ? "" : el.value);
  }

  /* pairs are [query name, element id]; the element defaults are remembered
     here so sync() can tell a scenario from an untouched form. */
  function fillParams(pairs) {
    var q = queryMap(), seen = {}, touched = [];
    pairs.forEach(function (p) {
      var el = document.getElementById(p[1]);
      if (!el) return;
      if (!Object.prototype.hasOwnProperty.call(ORIG, p[1])) {
        ORIG[p[1]] = el.type === "checkbox" ? (el.checked ? "1" : "0") : String(el.value);
      }
      if (!Object.prototype.hasOwnProperty.call(q, p[0]) || seen[p[0]]) return;
      seen[p[0]] = 1;
      var v = String(q[p[0]]).slice(0, 200);
      if (v === "") return;
      var was = el.type === "checkbox" ? (el.checked ? "1" : "0") : String(el.value);
      if (el.type === "checkbox") {
        el.checked = !(v === "0" || v === "false");
      } else if (el.tagName === "SELECT") {
        var want = plainNumber(v);
        for (var i = 0; i < el.options.length; i++) {
          var ov = String(el.options[i].value), own = plainNumber(ov);
          if (ov === v || (want !== null && own !== null && want === own)) { el.value = ov; break; }
        }
      } else {
        el.value = v;
      }
      var now = el.type === "checkbox" ? (el.checked ? "1" : "0") : String(el.value);
      if (now !== was) touched.push(el);
    });
    /* Pages that show or hide a block from a checkbox or select hear about the
       filled values the same way they hear about a click. */
    touched.forEach(function (el) {
      try { el.dispatchEvent(new Event("change", { bubbles: true })); } catch (e) {}
    });
  }

  function syncParams(pairs) {
    if (paramTimer) window.clearTimeout(paramTimer);
    paramTimer = window.setTimeout(function () {
      paramTimer = 0;
      var q = queryMap(), names = {}, keep = [], next = [];
      pairs.forEach(function (p) { names[p[0]] = 1; });
      Object.keys(q).forEach(function (k) {
        if (!names[k]) keep.push(k + "=" + encodeURIComponent(q[k])); /* ?c= , utm_* */
      });
      pairs.forEach(function (p) {
        var el = document.getElementById(p[1]);
        if (!el || !Object.prototype.hasOwnProperty.call(ORIG, p[1])) return;
        var v = paramValue(el);
        if (v === "" || v === ORIG[p[1]]) return;
        next.push(p[0] + "=" + encodeURIComponent(v));
      });
      var search = keep.concat(next).join("&"), url;
      try { url = location.pathname + (search ? "?" + search : "") + location.hash; } catch (e) { return; }
      if (url === paramLast) return;
      paramLast = url;
      try { if (history && history.replaceState) history.replaceState(null, "", url); } catch (e) {}
    }, 350);
  }

  /* ---------- public API ---------- */
  window.CP = {
    lang: LANG,
    t: t,
    T: T,
    has: has,
    langUrl: langUrl,
    locale: numberLocale,
    parseNumber: parseNumber,
    formatNumber: formatNumber,
    formatMoney: formatMoney,
    formatPercent: formatPercent,
    announce: announce,
    url: { fill: fillParams, sync: syncParams },
    apply: function () { applyText(); applyArticle(); applyMeta(); }
  };

  /* Put the empty region in place at load: a live region created together with
     its text can be ignored, one filled later is announced. */
  if (document.body) liveRegion();

  applyText();
  applyArticle();
  applyMeta();
  buildLangMenu();
  wireHeader();
  var root = document.documentElement;
  root.classList.remove("i18n-pending");
  root.classList.add("i18n-ready");
})();
