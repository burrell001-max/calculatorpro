/* CalculatorPro static site builder.
   Run: node tools/build.mjs
   Reads content/pages/*.mjs and content/blog/*.mjs and writes the HTML pages,
   sitemap.xml, sitemap.html and robots.txt at the repository root.

   Every page is rendered once per language: English at the repository root and
   the other five in a language directory (de/privacy.html, ar/index.html, ...).
   The translated text is baked into the HTML from the i18n dictionaries, so a
   crawler or a browser with JavaScript off reads the translation, not the
   English fallback. English pages keep their data-i18n attributes as a harmless
   fallback; the language pages carry the same attributes with the translated
   text already inside them.

   Page module contract:
   {
     file:      "page.html",
     page:      "index",                 // data-page, key in i18n dictionaries (meta)
     title, desc,                        // English <title> and meta description
     h1,                                 // optional H1 (blog pages pass their own)
     crumbs:    [["Home","index.html"], ["Financial", null]],
     nav:       "fin"|"fit"|"math"|"oth"|"none",
     group:     "fin",                   // sidebar group id
     dict:      "calc"|"blog",           // extra i18n dictionary to preload
     body:      HTML string,
     script:    inline JS string (optional),
     jsonld:    [objects] or (lang) => [objects] (optional),
     ads:       {leaderboard:true, sidebar:true},
     noSidebar: true to skip the aside,
     article:   "slug" (blog posts),
     print:     true to show the print link
   } */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";
import { groups, LANGS, LANG_LABEL, OG_LOCALE } from "../content/calculators.mjs";
import { CALCULATORS, CALC_BY_KEY, CALC_SLUGS } from "../content/calc-pages.mjs";
import { DE_EXTRA } from "../content/calc-de-extras.mjs";
import { EN_EXTRA } from "../content/calc-en-extras.mjs";
import { PAGE_SOURCES, REVIEWED } from "../content/sources.mjs";
import { blogIndexMeta, sitemapMeta } from "../content/meta.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE = "https://calculatorpro.blog/";
const TODAY = "2026-12-26";
const INDEXNOW_KEY = "c4a1f7b93e2d48b6a05c9f31d7e62b84";
const AUTHOR = "Kent Williams";
const AUTHOR_URL = SITE + "about.html";

/* Cache busters for the shared assets. GitHub Pages caches them for about ten
   minutes, so browsers kept the old header after a deploy. Hashing the file
   contents into the URL means a change gets a new URL, while an unchanged file
   keeps the same one and stays cached. */
const hashAsset = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, file))).digest("hex").slice(0, 10);
const CSS_VER = "style.css?v=" + hashAsset("style.css");
const BOOT_VER = "i18n-boot.js?v=" + hashAsset("i18n-boot.js");
const I18N_VER = "i18n.js?v=" + hashAsset("i18n.js");

/* Language packs are picked at runtime (i18n-boot.js), so their versions travel
   on the boot script tag as a name:hash list instead of in a stylesheet/script URL. */
const DICT_DIR = path.join(ROOT, "i18n");
const DICT_VER = {};
for (const f of fs.readdirSync(DICT_DIR)) {
  if (!f.endsWith(".js")) continue;
  DICT_VER[f.slice(0, -3)] =
    crypto.createHash("sha256").update(fs.readFileSync(path.join(DICT_DIR, f))).digest("hex").slice(0, 10);
}

/* The dictionaries double as the build's translation source. They are browser
   scripts (window.I18N = {...}), so they are evaluated in a tiny sandbox
   instead of being imported. */
function loadGlobal(file, name) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox);
  return sandbox.window[name];
}
const DICT = {};
const BLOG_PACK = {};
for (const l of LANGS) {
  DICT[l] = loadGlobal("i18n/" + l + ".js", "I18N");
  BLOG_PACK[l] = fs.existsSync(path.join(DICT_DIR, "blog-" + l + ".js"))
    ? loadGlobal("i18n/blog-" + l + ".js", "CP_BLOG")
    : {};
}

/* Calculator strings (i18n/calc-<lang>.js) are the single source for text the
   page scripts pass to T() and for markup marked with data-calc. */
const CALC = {};
for (const l of LANGS) CALC[l] = loadGlobal("i18n/calc-" + l + ".js", "CP_CALC");

/* A calculator's name and description are the English source strings from
   calc.mjs, translated by the same calc dictionary the page script uses. */
const calcName = (c, lang) => (lang === "en" ? c.name : (CALC[lang] && CALC[lang][c.name]) || c.name);
const calcDesc = (c, lang) => (lang === "en" ? c.desc : (CALC[lang] && CALC[lang][c.desc]) || c.desc);

/* Only the packs this page can request: <lang>.js for each non-English language,
   plus <extra>-<lang>.js when the page passes a data-extra dictionary. */
function dictVers(extra) {
  const out = [];
  for (const l of LANGS) {
    if (l === "en") continue;
    if (DICT_VER[l]) out.push(l + ":" + DICT_VER[l]);
    if (extra && DICT_VER[extra + "-" + l]) out.push(extra + "-" + l + ":" + DICT_VER[extra + "-" + l]);
  }
  return out.join(",");
}

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const abs = (file) => SITE + file;
const isExternal = (href) => /^https?:/.test(href);

/* Each language is its own set of real pages: English at the site root, the
   other five one directory down. Pages inside a language directory link to
   each other with plain relative hrefs, which stay in that directory; only the
   shared assets (stylesheet, header boot, translation engine) step up to the
   root with "../". */
const RTL = ["ar"];
const langFile = (file, lang) => (lang === "en" ? file : lang + "/" + file);
const up = (lang) => (lang === "en" ? "" : "../");
const relTo = (fromLang, toLang, file) => up(fromLang) + langFile(file, toLang);

const uiText = (lang, key) => {
  const v = DICT[lang] && DICT[lang].ui ? DICT[lang].ui[key] : null;
  if (v != null && v !== "") return v;
  return (DICT.en.ui && DICT.en.ui[key]) || "";
};

/* Translated title, description, date or article body for a guide. English has
   its own source text in the content module; the other languages come from
   i18n/blog-<lang>.js so all of it is baked in at build time. */
const postText = (post, lang, field) => {
  const pack = BLOG_PACK[lang] && BLOG_PACK[lang][post.slug];
  if (lang !== "en" && pack && pack[field]) return pack[field];
  if (field === "title") return post.title;
  if (field === "desc") return post.desc;
  if (field === "body") return post.body;
  return post.dateLabel || post.date;
};

/* English label -> dictionary key, used for the few text fragments that are
   written without a data-i18n attribute in the page modules (breadcrumbs). */
const EN_TO_KEY = {};
for (const k of Object.keys(DICT.en.ui)) {
  if (!(k in EN_TO_KEY)) EN_TO_KEY[DICT.en.ui[k]] = k;
}

/* Translation key for each page's <h1>. Blog posts get their headline from the
   article language pack instead, so they are not listed here. */
const H1_KEYS = {
  index: "tool.mortgage",
  "extra-payment": "tool.extra",
  "rent-vs-buy": "tool.rentbuy",
  dti: "tool.dti",
  affordability: "tool.afford",
  bmi: "tool.bmi",
  tip: "tool.tip",
  contact: "h1.contact",
  about: "h1.about",
  privacy: "h1.privacy",
  cookies: "h1.cookies",
  terms: "h1.terms",
  fitness: "h1.fitness",
  math: "h1.math",
  other: "h1.other",
  blog: "h1.blog",
  sitemap: "h1.sitemap"
};

function alternates(page) {
  const file = page.file;
  const home = file === "index.html";
  const rows = LANGS.filter((l) => !(page.noindexLangs || []).includes(l)).map((l) =>
    `    <link rel="alternate" hreflang="${l}" href="${home && l === "en" ? SITE : abs(langFile(file, l))}">`);
  rows.push(`    <link rel="alternate" hreflang="x-default" href="${home ? SITE : abs(file)}">`);
  return rows.join("\n");
}

function pageMeta(page, lang) {
  if (page.calcKey) {
    const c = CALC_BY_KEY[page.calcKey];
    return { title: calcName(c, lang) + " | CalculatorPro", desc: calcDesc(c, lang) };
  }
  const d = DICT[lang] && DICT[lang].meta;
  const id = page.article ? page.page + ":" + page.article : page.page;
  const m = d && d[id];
  return {
    title: (lang !== "en" && m && m.title) || page.title,
    desc: (lang !== "en" && m && m.desc) || page.desc
  };
}

function toolsMenu() {
  return groups.map((g) => {
    const items = g.items.map((it) => {
      const ext = isExternal(it.href) ? ' rel="noopener"' : "";
      return `          <a role="menuitem" href="${it.href}" data-i18n="${it.key}">${esc(it.label)}</a>`;
    }).join("\n");
    return `        <div class="ddgroup" role="none">\n          <div class="grp" data-i18n="${g.labelKey}">${esc(g.label)}</div>\n${items}\n        </div>`;
  }).join("\n");
}

function header(active, lang, file) {
  const cat = (id, href, key, label) =>
    `          <a href="${href}"${active === id ? ' class="on" aria-current="page"' : ""} data-i18n="${key}">${esc(label)}</a>`;
  return `<header class="top">
  <div class="w">
    <a class="logo" href="index.html">Calculator<span>Pro</span></a>
    <button class="navtog" id="navtog" type="button" aria-expanded="false" aria-controls="primary-nav" data-i18n="nav.menu">Menu</button>
    <div class="navwrap" id="primary-nav">
      <nav class="cats" aria-label="Calculator categories">
${cat("fin", "index.html", "nav.financial", "FINANCIAL")}
${cat("fit", "fitness-and-health.html", "nav.fitness", "FITNESS & HEALTH")}
${cat("math", "math-calculator.html", "nav.math", "MATH")}
${cat("oth", "other-calculator.html", "nav.other", "OTHER")}
      </nav>
      <div class="navutil">
        <a class="navlink" href="contact.html" data-i18n="nav.contact">Contact</a>
        <div class="dd">
          <button class="ddbtn" id="toolsbtn" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="toolsmenu"><span data-i18n="nav.tools">Tools</span> <span aria-hidden="true">▾</span></button>
          <div class="ddmenu" id="toolsmenu" role="menu" aria-label="All calculators">
${toolsMenu()}
          </div>
        </div>
        <a class="navlink" href="blog.html" data-i18n="nav.guides">Guides</a>
        <div class="lang">
          <button class="langbtn" id="langbtn" type="button" aria-expanded="false" aria-haspopup="listbox" aria-controls="langmenu" aria-label="${esc(uiText(lang, "nav.language"))}"><span aria-hidden="true">&#127760;</span> <span id="langlabel">${esc(LANG_LABEL[lang])}</span> <span aria-hidden="true">▾</span></button>
          <ul class="langmenu" id="langmenu" role="listbox" aria-label="${esc(uiText(lang, "nav.language"))}">
${LANGS.map((l) => `            <li role="none"><a role="option" aria-selected="${l === lang}"${l === lang ? ' class="cur"' : ""} hreflang="${l}" lang="${l}"${RTL.indexOf(l) > -1 ? ' dir="rtl"' : ""} href="${relTo(lang, l, file)}">${esc(LANG_LABEL[l])}</a></li>`).join("\n")}
          </ul>
        </div>
      </div>
    </div>
  </div>
</header>`;
}

function sidebar(groupId, lang) {
  const g = groups.filter((x) => x.id === groupId)[0] || groups[0];
  const links = g.items.slice(0, 12).map((it) =>
    `        <a href="${it.href}" data-i18n="${it.key}">${esc(it.label)}</a>`).join("\n");
  return `<aside class="side">
      <h3 data-i18n="${g.labelKey}">${esc(g.label)}</h3>
      <div class="sidelist">
${links}
      </div>
    </aside>`;
}

function crumbs(list) {
  if (!list || !list.length) return "";
  const parts = list.map((c, i) => {
    const last = i === list.length - 1;
    if (last || !c[1]) return `<span aria-current="page">${esc(c[0])}</span>`;
    return `<a href="${c[1]}">${esc(c[0])}</a>`;
  });
  return `<nav class="crumb" aria-label="Breadcrumb">${parts.join(" / ")}</nav>`;
}

/* English explanation block and FAQ for a calculator page, keyed by file stem. */
const enExtraFor = (page) => EN_EXTRA[page.file.replace(/\.html$/, "")] || null;

/* Breadcrumb labels are written as plain English in the page modules, so they
   are translated here: known labels through the dictionary, a guide's own
   headline through its language pack. */
function localizeCrumbs(list, lang, post) {
  if (!list || lang === "en") return list;
  return list.map((c) => {
    if (post && c[0] === post.title) return [postText(post, lang, "title"), c[1]];
    const key = EN_TO_KEY[c[0]];
    return [key ? uiText(lang, key) : c[0], c[1]];
  });
}

function ldGraph(page, lang, meta, crumbList) {
  const url = page.file === "index.html" && lang === "en" ? SITE : abs(langFile(page.file, lang));
  const graph = [];
  const webPage = {
    "@type": "WebPage",
    "@id": url + "#webpage",
    url: url,
    name: meta.title,
    description: meta.desc,
    inLanguage: lang,
    isPartOf: { "@id": SITE + "#website" }
  };
  /* A reviewed YMYL page says when it was last checked. */
  if (PAGE_SOURCES[page.file]) webPage.dateModified = REVIEWED;
  /* Every calculator page names its author. */
  if (isCalculatorPage(page)) webPage.author = { "@type": "Person", name: AUTHOR, url: AUTHOR_URL };
  graph.push(webPage);
  if (page.file === "index.html") {
    graph.push({
      "@type": "WebSite",
      "@id": SITE + "#website",
      url: url,
      name: "CalculatorPro",
      description: meta.desc,
      inLanguage: lang
    });
  }
  if (crumbList && crumbList.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: crumbList.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c[0],
        item: c[1] ? abs(langFile(c[1], lang)) : url
      }))
    });
  }
  const extra = page.jsonld ? (typeof page.jsonld === "function" ? page.jsonld(lang) : page.jsonld) : [];
  extra.forEach((n) => graph.push(n));
  /* English calculator pages carry a visible FAQ; publish the same questions
     as FAQPage structured data so the markup and the rich result agree. */
  const faq = lang === "en" && enExtraFor(page) ? enExtraFor(page).faq : null;
  if (faq && faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": url + "#faq",
      mainEntity: faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

/* Every data-i18n element in the markup is a text-only element whose English
   fallback sits between its tags (tools/check-i18n.mjs verifies this stays
   true), so the translation is a straight text replacement. Elements whose key
   has no translation are left alone and counted, and the build fails if any are
   left, so a page can never ship with a half-baked translation. */
const I18N_EL = /<([a-zA-Z][a-zA-Z0-9]*)([^>]*\sdata-i18n="([^"]+)"[^>]*)>([^<]*)<\/\1>/g;

function bakeText(html, lang) {
  let baked = 0;
  const skipped = [];
  const out = html.replace(I18N_EL, (m, tag, attrs, key, text) => {
    const v = DICT[lang] && DICT[lang].ui ? DICT[lang].ui[key] : null;
    if (v == null || v === "") {
      skipped.push(key);
      return m;
    }
    baked++;
    return `<${tag}${attrs}>${esc(v)}</${tag}>`;
  });
  return { html: out, baked: baked, skipped: skipped };
}

/* Calculator strings are the ones a page script passes to T(), with the
   English source string as the key ("Underweight"). Markup that shows one
   carries it as data-calc, so the build bakes the translation from the same
   i18n/calc-<lang>.js dictionary and the wording lives in one place. */
const CALC_EL = /<([a-zA-Z][a-zA-Z0-9]*)([^>]*\sdata-calc="([^"]+)"[^>]*)>([^<]*)<\/\1>/g;

function bakeCalc(html, lang) {
  let baked = 0;
  const skipped = [];
  const out = html.replace(CALC_EL, (m, tag, attrs, key) => {
    const map = CALC[lang];
    const v = map && Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null;
    if (v == null || v === "") {
      skipped.push(key);
      return m;
    }
    baked++;
    return `<${tag}${attrs}>${esc(v)}</${tag}>`;
  });
  return { html: out, baked: baked, skipped: skipped };
}

/* ---------------- content bodies that change per language ---------------- */
function ctaBlock() {
  return `<div class="callout">
        <strong data-i18n="blog.tryTools">Put the numbers to work:</strong>
        <a href="index.html" data-i18n="blog.ctaMortgage">Mortgage calculator</a> &middot;
        <a href="extra-payment-calculator.html" data-i18n="blog.ctaExtra">Extra payment calculator</a> &middot;
        <a href="rent-vs-buy-calculator.html" data-i18n="blog.ctaRent">Rent vs. buy calculator</a> &middot;
        <a href="dti-calculator.html" data-i18n="blog.ctaDti">Debt-to-income calculator</a> &middot;
        <a href="home-affordability-calculator.html" data-i18n="blog.ctaAfford">Home affordability calculator</a>
      </div>`;
}

/* Guides that are not about mortgages link to their own tools. The labels are
   the tool names from the dictionaries, so every language gets them baked in;
   posts without a `tools` list keep the mortgage callout. */
function toolsCallout(post, lang) {
  if (!post.tools || !post.tools.length) return ctaBlock();
  const links = post.tools.map(([key, href]) =>
    `<a href="${href}" data-i18n="${key}">${esc(uiText(lang, key))}</a>`).join(" &middot;\n        ");
  return `<div class="callout">
        <strong data-i18n="blog.tryTools">Put the numbers to work:</strong>
        ${links}
      </div>`;
}

function relatedBlock(slug, lang) {
  const others = posts.filter((p) => p.slug !== slug).slice(0, 4);
  return `<div class="rel">
        <h2 data-i18n="blog.related">Related guides</h2>
        <ul>
${others.map((p) => `          <li><a href="blog-${p.slug}.html">${esc(postText(p, lang, "title"))}</a></li>`).join("\n")}
        </ul>
      </div>`;
}

function articleBody(post, lang) {
  return `<p class="meta"><span data-i18n="blog.by">By</span> ${esc(post.author || AUTHOR)} &middot; <time datetime="${post.date}" data-article-date>${esc(postText(post, lang, "date"))}</time></p>
      <article class="article" id="article-body">
${postText(post, lang, "body")}
      </article>
      ${toolsCallout(post, lang)}
      ${relatedBlock(post.slug, lang)}`;
}

function blogIndexBody(lang) {
  return `<p data-i18n="blog.lead">${esc(uiText(lang, "blog.lead"))}</p>
      <div class="posts">
${posts.map((p) => `        <div class="post">
          <h2><a href="blog-${p.slug}.html">${esc(postText(p, lang, "title"))}</a></h2>
          <p class="meta"><time datetime="${p.date}">${esc(postText(p, lang, "date"))}</time></p>
          <p>${esc(postText(p, lang, "desc"))}</p>
          <a href="blog-${p.slug}.html" data-i18n="blog.readMore">Read the guide</a>
        </div>`).join("\n")}
      </div>`;
}

function sitemapBody(lang) {
  const section = (title, links) => `<h2>${esc(title)}</h2>\n<ul>\n${links.map((l) => `  <li><a href="${l[1]}">${esc(l[0])}</a></li>`).join("\n")}\n</ul>`;
  const calcLinks = groups.filter((g) => g.id !== "guides").flatMap((g) => g.items.map((it) => [uiText(lang, it.key), it.href]));
  return `<div class="txt">
      <p data-i18n="sitemap.lead">${esc(uiText(lang, "sitemap.lead"))}</p>
      ${section(uiText(lang, "sitemap.h2Home"), [[uiText(lang, "common.home"), "index.html"], [uiText(lang, "grp.financial"), "index.html"], [uiText(lang, "h1.fitness"), "fitness-and-health.html"], [uiText(lang, "h1.math"), "math-calculator.html"], [uiText(lang, "h1.other"), "other-calculator.html"]])}
      ${section(uiText(lang, "sitemap.h2Calcs"), calcLinks)}
      ${section(uiText(lang, "h1.blog"), [[uiText(lang, "tool.blog"), "blog.html"]].concat(posts.map((p) => [postText(p, lang, "title"), `blog-${p.slug}.html`])))}
      ${section(uiText(lang, "sitemap.h2Info"), [[uiText(lang, "h1.about"), "about.html"], [uiText(lang, "h1.contact"), "contact.html"], [uiText(lang, "h1.privacy"), "privacy.html"], [uiText(lang, "h1.cookies"), "cookies.html"], [uiText(lang, "h1.terms"), "terms.html"]])}
    </div>`;
}

/* Pages that contain a calculator (the 34 dedicated calc pages, the five
   mortgage tools, BMI and the tip calculator). The calc.html hub is not a
   calculator page of its own and is already noindex. */
const CALC_PAGE_FILES = new Set([
  "index.html", "extra-payment-calculator.html", "rent-vs-buy-calculator.html",
  "dti-calculator.html", "home-affordability-calculator.html", "bmi.html", "tip.html"
]);
const isCalculatorPage = (page) => !!page.calcKey || (page.page !== "calc" && CALC_PAGE_FILES.has(page.file));
const bylineHtml = () => `<p class="byline"><span data-i18n="blog.by">By</span> <a href="about.html" rel="author">${esc(AUTHOR)}</a></p>`;

/* How the calculator works, its formula, assumptions, a worked example, the
   official sources behind its rules, and the date the page was last checked.
   The method sentence and labels are translated through the normal data-i18n
   bake; source titles stay in their published language. The detailed formula,
   assumptions and example are English copy and appear on the English pages;
   translations that lack them are marked noindex. */
function sourcesBlock(file, lang) {
  const entry = PAGE_SOURCES[file];
  if (!entry) return "";
  const list = entry.sources && entry.sources.length
    ? `\n      <h3 data-i18n="src.sources">${esc(uiText(lang, "src.sources"))}</h3>\n      <ul>\n${entry.sources.map((s) =>
        `        <li><a href="${s.href}" rel="noopener">${esc(s.label)}</a></li>`).join("\n")}\n      </ul>`
    : "";
  let detail = "";
  if (lang === "en") {
    if (entry.formula) detail += `\n      <h3>Formula</h3>\n      <p>${esc(entry.formula)}</p>`;
    if (entry.assumptions && entry.assumptions.length) {
      detail += `\n      <h3>Assumptions</h3>\n      <ul>\n${entry.assumptions.map((s) => `        <li>${esc(s)}</li>`).join("\n")}\n      </ul>`;
    }
    if (entry.example) detail += `\n      <h3>Worked example</h3>\n      <p>${esc(entry.example)}</p>`;
  }
  return `<div class="srcbox">
      <h2 data-i18n="src.h2">${esc(uiText(lang, "src.h2"))}</h2>
      <p data-i18n="${entry.method}">${esc(uiText(lang, entry.method))}</p>${detail}${list}
      <p class="srcmeta"><span data-i18n="src.reviewed">${esc(uiText(lang, "src.reviewed"))}</span> <time datetime="${REVIEWED}">${REVIEWED}</time></p>
    </div>`;
}

function bodyFor(page, lang) {
  if (page._post) return articleBody(page._post, lang);
  if (page.page === "blog") return blogIndexBody(lang);
  if (page.page === "sitemap") return sitemapBody(lang);
  let body = page.body;
  if (lang === "de") {
    const extra = page.calcKey ? DE_EXTRA[page.calcKey] : (page.page === "calc" ? DE_EXTRA._hub : null);
    if (extra) body = body.replace("</main>", extra + "\n  </main>");
  }
  if (lang === "en") {
    const extra = enExtraFor(page);
    if (extra) {
      const parts = [];
      if (extra.html) parts.push(extra.html);
      if (extra.faq && extra.faq.length) {
        const items = extra.faq.map(([q, a]) => `  <dt>${q}</dt>\n  <dd>${a}</dd>`).join("\n");
        parts.push(`<h2>Frequently asked questions</h2>\n<dl class="faq">\n${items}\n</dl>`);
      }
      const block = `<div class="txt">\n${parts.join("\n")}\n</div>`;
      /* Engine pages close their own <main>; the page modules (index, bmi, tip)
         get a <main> wrapper from render(), so their blocks go at the end. */
      const at = body.lastIndexOf("</main>");
      body = at > -1 ? body.slice(0, at) + block + "\n  " + body.slice(at) : body + "\n      " + block;
    }
  }
  return body + sourcesBlock(page.file, lang);
}

/* ---------------- render ---------------- */
function render(page, lang) {
  const active = page.nav || "none";
  const meta = pageMeta(page, lang);
  const crumbList = localizeCrumbs(page.crumbs, lang, page._post);
  let bodyTop = bodyFor(page, lang);
  /* Every calculator page carries its author near the top. */
  if (isCalculatorPage(page)) {
    const by = bylineHtml();
    if (page.noLayout) bodyTop = bodyTop.replace(/(<p id="desc"[^>]*>[^<]*<\/p>)/, `$1\n    ${by}`);
    else bodyTop = `${by}\n${bodyTop}`;
  }
  const side = page.noSidebar ? "" : `<div class="cols">
    <main id="main">
${bodyTop}
    </main>
${sidebar(page.group || "fin", lang)}
  </div>`;
  const inner = page.noLayout
    ? bodyTop
    : page.noSidebar
    ? `<div class="cols"><main id="main">
${bodyTop}
    </main></div>`
    : side;

  const h1 = page.article ? esc(postText(page._post, lang, "title")) : page.h1;
  const url = page.file === "index.html" && lang === "en" ? SITE : abs(langFile(page.file, lang));

  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${RTL.indexOf(lang) > -1 ? "rtl" : "ltr"}">
<head>
<script src="/gfc-consent.js"></script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5ZXCK26G"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.desc)}">
<meta name="google-adsense-account" content="ca-pub-5783852883880667">
    <link rel="canonical" id="canonical" href="${url}">
${alternates(page)}
    <meta property="og:type" content="${page.article ? "article" : "website"}">
    <meta property="og:site_name" content="CalculatorPro">
    <meta property="og:title" content="${esc(meta.title)}">
    <meta property="og:description" content="${esc(meta.desc)}">
    <meta property="og:url" id="ogurl" content="${url}">
    <meta property="og:locale" content="${OG_LOCALE[lang]}">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${esc(meta.title)}">
    <meta name="twitter:description" content="${esc(meta.desc)}">
    <meta name="robots" content="${page.noindex || (page.noindexLangs || []).includes(lang) ? "noindex,follow" : "index,follow,max-snippet:-1,max-image-preview:large"}">
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%23003366'/%3E%3Ctext x='32' y='44' font-family='Arial' font-size='34' font-weight='bold' fill='%2366cc33' text-anchor='middle'%3EC%3C/text%3E%3C/svg%3E">
    <link rel="stylesheet" href="${up(lang)}${CSS_VER}">
${page.headExtra || ""}
    <script src="${up(lang)}${BOOT_VER}"${page.dict ? ` data-extra="${page.dict}"` : ""} data-dicts="${dictVers(page.dict)}"></script>
    <script id="ld" type="application/ld+json">
${ldGraph(page, lang, meta, crumbList)}
    </script>
<script>window.goatcounter = { path: function (p) { return p.split("?")[0].split("#")[0] } };</script>
<script data-goatcounter="https://calculatorpro.goatcounter.com/count"
        async src="https://gc.zgo.at/count.js"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5783852883880667"
     crossorigin="anonymous"></script>
</head>
<body data-page="${page.page}"${page.article ? ` data-article="${page.article}"` : ""}>
${header(active, lang, page.file)}
<div class="w">
${page.page === "index" ? "" : crumbs(crumbList)}
${page.h1 || page.article ? `  <div class="hd"><h1${page.article ? ' id="article-title"' : ""}${!page.article && H1_KEYS[page.page] ? ` data-i18n="${H1_KEYS[page.page]}"` : ""}>${h1}</h1>${page.print ? '<a href="#" onclick="print();return false" data-i18n="common.print">Print</a>' : ""}</div>` : ""}
${inner}
</div>
<footer>
  <div class="fnav">
    <a href="index.html" data-i18n="grp.financial">Financial</a>
    <a href="fitness-and-health.html" data-i18n="grp.fitness">Fitness &amp; Health</a>
    <a href="math-calculator.html" data-i18n="grp.math">Math</a>
    <a href="other-calculator.html" data-i18n="grp.other">Other</a>
    <a href="blog.html" data-i18n="footer.blog">Guides</a>
    <a href="contact.html" data-i18n="footer.contact">Contact</a>
    <a href="about.html" data-i18n="footer.about">About</a>
    <a href="privacy.html" data-i18n="footer.privacy">Privacy Policy</a>
    <a href="cookies.html" data-i18n="footer.cookies">Cookie Policy</a>
    <a href="terms.html" data-i18n="footer.terms">Terms of Use</a>
    <a href="sitemap.html" data-i18n="footer.sitemap">Sitemap</a>
  </div>
  <div class="fmeta" data-i18n="footer.copyright">&copy; 2026 CalculatorPro. Estimates only &mdash; not financial advice.</div>
</footer>
<script src="${up(lang)}${I18N_VER}" defer></script>
${page.scriptSrc ? `<script src="${up(lang)}${page.scriptSrc}" defer></script>` : ""}
${page.script ? `<script>\n${page.script}\n</script>` : ""}
</body>
</html>
`;

  if (lang === "en") return { html: html, baked: 0, skipped: [] };
  const ui = bakeText(html, lang);
  const calc = bakeCalc(ui.html, lang);
  return { html: calc.html, baked: ui.baked + calc.baked, skipped: ui.skipped.concat(calc.skipped) };
}

/* ---------------- load content ---------------- */
async function loadDir(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".mjs")).sort()) {
    const mod = await import(pathToFileURL(path.join(dir, f)).href);
    out.push(mod.default);
  }
  return out;
}

const pages = await loadDir(path.join(ROOT, "content", "pages"));
const posts = await loadDir(path.join(ROOT, "content", "blog"));

/* Every finance and health calculator must state its method; nothing else may. */
const sourceRequired = groups
  .filter((g) => g.id === "fin" || g.id === "fit")
  .flatMap((g) => g.items.map((it) => it.href));
const sourceProblems = [];
for (const file of sourceRequired) {
  if (!PAGE_SOURCES[file]) sourceProblems.push(`${file}: no method entry in content/sources.mjs`);
}
for (const [file, entry] of Object.entries(PAGE_SOURCES)) {
  if (sourceRequired.indexOf(file) === -1) sourceProblems.push(`${file}: not a finance or health calculator page`);
  if (!(entry.method in DICT.en.ui)) sourceProblems.push(`${file}: method key ${entry.method} is missing from content/ui-common.mjs`);
}
if (sourceProblems.length) {
  console.error(`Method and sources problems, nothing was written:\n  ${sourceProblems.join("\n  ")}`);
  process.exit(1);
}

posts.sort((a, b) => (a.date < b.date ? 1 : -1));

/* ---------------- dedicated calculator pages ----------------
   Every tool that used to be reachable only as calc.html?c=<key> gets its own
   page (loan-calculator.html, ...) so it can have a unique title, description,
   H1 and canonical URL instead of sharing the hub's generic metadata. The page
   modules are built here from the calc.mjs module: same markup, same engine,
   with the calculator's identity in data-calc-key on #app. */
const calcModule = pages.filter((p) => p.file === "calc.html")[0];
if (!calcModule) {
  console.error("content/pages/calc.mjs (calc.html) is missing");
  process.exit(1);
}

/* content/calc-pages.mjs is the list of pages; calc.mjs is the source of each
   name and description. A drift between them would ship a page whose title
   disagrees with the calculator, so it fails the build instead. */
const defs = [...calcModule.script.matchAll(/\n    ([a-z]+): CAL\(T\("([^"]+)"\), T\("([^"]+)"\)/g)]
  .map((m) => ({ key: m[1], name: m[2], desc: m[3] }));
const defByKey = new Map(defs.map((d) => [d.key, d]));
const calcProblems = [];
for (const c of CALCULATORS) {
  const d = defByKey.get(c.key);
  if (!d) calcProblems.push(`${c.key}: no calculator with that key in calc.mjs`);
  else if (d.name !== c.name || d.desc !== c.desc) calcProblems.push(`${c.key}: name/description differ from calc.mjs`);
  defByKey.delete(c.key);
}
for (const key of defByKey.keys()) calcProblems.push(`${key}: calculator has no entry in content/calc-pages.mjs`);
if (calcProblems.length) {
  console.error(`Calculator page registry problems, nothing was written:\n  ${calcProblems.join("\n  ")}`);
  process.exit(1);
}

/* One cached engine file for all 40 calculator pages instead of the same
   script inline 40 times per language. The key -> page map lets old ?c= links
   point their canonical at the dedicated page. */
const engineSrc = calcModule.script.replace("/*SLUGS*/{}", "/*SLUGS*/" + JSON.stringify(CALC_SLUGS));
fs.writeFileSync(path.join(ROOT, "calc-engine.js"), engineSrc + "\n", "utf8");
const ENGINE_VER = "calc-engine.js?v=" + crypto.createHash("sha256").update(engineSrc).digest("hex").slice(0, 10);
calcModule.script = "";
calcModule.scriptSrc = ENGINE_VER;
/* The hub shell has no calculator of its own, so it should not compete with
   the dedicated pages in the index; its ?c= variants keep working for people
   following an old link. */
calcModule.noindex = true;

const APP_CATEGORY = { fin: "FinanceApplication", fit: "HealthApplication", math: "EducationalApplication", oth: "UtilitiesApplication" };
const calcPages = CALCULATORS.map((c) => {
  const file = c.slug + ".html";
  const g = groups.filter((x) => x.id === c.cat)[0];
  return {
    file,
    page: "calc",
    calcKey: c.key,
    dict: "calc",
    title: c.name + " | CalculatorPro",
    desc: c.desc,
    noLayout: true,
    nav: c.cat,
    group: c.cat,
    print: false,
    ads: {},
    crumbs: [["Home", "index.html"], [g ? g.label : "Calculators", g ? g.landing : null], [c.name, null]],
    body: calcModule.body
      .replace('<main id="app">', `<main id="app" data-calc-key="${c.key}">`)
      .replace('<h1 id="ttl" data-i18n="calc.title">Calculator</h1>', `<h1 id="ttl" data-calc="${esc(c.name)}">${esc(c.name)}</h1>`)
      .replace('<p id="desc"></p>', `<p id="desc" data-calc="${esc(c.desc)}">${esc(c.desc)}</p>`),
    scriptSrc: ENGINE_VER,
    /* The dedicated calculator pages have English and German explanation
       blocks only. Spanish, French, Portuguese and Arabic pages (and German
       pages without a German block) are incomplete translations, so they are
       noindexed and left out of the sitemap until full translations exist. */
    noindexLangs: ["es", "fr", "pt", "ar"].concat(DE_EXTRA[c.key] ? [] : ["de"]),
    jsonld: (lang) => [{
      "@type": "WebApplication",
      "@id": abs(langFile(file, lang)) + "#app",
      name: calcName(c, lang),
      url: abs(langFile(file, lang)),
      applicationCategory: APP_CATEGORY[c.cat] || "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    }]
  };
});

/* ---------------- blog index + posts ---------------- */
const blogPages = posts.map((p) => ({
  file: `blog-${p.slug}.html`,
  page: "blog-post",
  article: p.slug,
  _post: p,
  dict: "blog",
  title: `${p.title} | CalculatorPro`,
  desc: p.desc,
  crumbs: [["Home", "index.html"], ["Guides", "blog.html"], [p.title, null]],
  nav: "none",
  group: "fin",
  ads: { leaderboard: false, sidebar: true },
  jsonld: (lang) => [{
    "@type": "Article",
    "@id": abs(langFile(`blog-${p.slug}.html`, lang)) + "#article",
    headline: postText(p, lang, "title"),
    description: postText(p, lang, "desc"),
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: lang,
    author: { "@type": "Person", name: p.author || AUTHOR, url: AUTHOR_URL },
    publisher: { "@type": "Organization", name: "CalculatorPro", url: SITE },
    mainEntityOfPage: { "@id": abs(langFile(`blog-${p.slug}.html`, lang)) + "#webpage" },
    articleSection: lang === "en" ? (p.section || "Mortgage guides") : uiText(lang, p.sectionKey || "tool.blog")
  }]
}));

const blogIndex = {
  file: "blog.html",
  page: "blog",
  title: blogIndexMeta.title,
  desc: blogIndexMeta.desc,
  h1: "Guides",
  crumbs: [["Home", "index.html"], ["Guides", null]],
  nav: "none",
  group: "fin",
  ads: { leaderboard: true, sidebar: true },
  jsonld: (lang) => [{
    "@type": "CollectionPage",
    "@id": abs(langFile("blog.html", lang)) + "#collection",
    name: lang === "en" ? "Mortgage and money guides" : uiText(lang, "tool.blog"),
    description: pageMeta(blogIndex, lang).desc,
    inLanguage: lang,
    hasPart: posts.map((p) => ({
      "@type": "Article",
      headline: postText(p, lang, "title"),
      url: abs(langFile(`blog-${p.slug}.html`, lang))
    }))
  }]
};

/* ---------------- sitemap page ---------------- */
const sitemapPage = {
  file: "sitemap.html",
  page: "sitemap",
  title: sitemapMeta.title,
  desc: sitemapMeta.desc,
  h1: "Sitemap",
  crumbs: [["Home", "index.html"], ["Sitemap", null]],
  nav: "none",
  group: "guides",
  ads: { sidebar: false },
  noindex: true
};

/* ---------------- 404 ----------------
   GitHub Pages answers every missing address with this one file, at whatever
   depth and in whatever language was requested, so it cannot lean on relative
   paths or on a language directory. The styles are inline, the copy for all six
   languages ships in the file, and a small script shows the block that matches
   a /de/... address, setting lang, dir and the title to match. Links are
   absolute to SITE like every canonical on the site, then re-pointed at the
   site root at runtime so the page also works when served from another origin.
   An old calc.html?c=<key> link that ends up here is forwarded to that
   calculator's own page, keeping any scenario parameters it carries. */
const POPULAR_404 = [
  ["index.html", "tool.mortgage"],
  ["loan-calculator.html", "tool.loan"],
  ["auto-loan-calculator.html", "tool.auto"],
  ["bmi.html", "tool.bmi"],
  ["tip.html", "tool.tip"],
  ["percentage-calculator.html", "tool.percentage"]
];

function notFoundHtml() {
  const blocks = LANGS.map((lang) => {
    const dir = lang === "en" ? "" : lang + "/";
    const href = (file) => SITE + dir + file;
    /* The four calculator categories; the guides group is site furniture, not a
       category to send a lost visitor to. */
    const cats = groups
      .filter((g) => g.id !== "guides")
      .map((g) => `<li><a data-p="${dir}${g.landing}" href="${esc(href(g.landing))}">${esc(uiText(lang, g.labelKey))}</a></li>`)
      .join("\n          ");
    const tools = POPULAR_404
      .map(([file, key]) => `<li><a data-p="${dir}${file}" href="${esc(href(file))}">${esc(uiText(lang, key))}</a></li>`)
      .join("\n          ");
    const heading = esc(uiText(lang, "notfound.h1"));
    return `    <section class="card" data-lang="${lang}" data-title="${heading} | CalculatorPro"${lang === "en" ? "" : " hidden"}>
      <h1>${heading}</h1>
      <p class="lead">${esc(uiText(lang, "notfound.lead"))}</p>
      <h2>${esc(uiText(lang, "notfound.cats"))}</h2>
      <ul class="grid">
          ${cats}
      </ul>
      <h2>${esc(uiText(lang, "sitemap.h2Calcs"))}</h2>
      <ul class="grid">
          ${tools}
      </ul>
    </section>`;
  }).join("\n");

  const script = `<script>
(function () {
  var SITE = ${JSON.stringify(SITE)};
  var SLUGS = ${JSON.stringify(CALC_SLUGS)};
  var LANGS = ["es", "fr", "de", "pt", "ar"];
  var root = SITE;
  try {
    if (new URL(SITE).origin !== location.origin) root = location.origin + "/";
  } catch (e) {}
  var parts = (location.pathname || "/").split("/"), lang = "en", i;
  for (i = 0; i < parts.length; i++) {
    if (LANGS.indexOf(parts[i]) > -1) { lang = parts[i]; break; }
  }
  var keep = [];
  try {
    var q = new URLSearchParams(location.search), want = q.get("lang");
    if (want && ("en " + LANGS.join(" ")).indexOf(want) > -1) lang = want;
    var c = q.get("c");
    if (c && Object.prototype.hasOwnProperty.call(SLUGS, c)) {
      q.forEach(function (v, k) {
        if (k !== "c" && k !== "lang") keep.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
      });
      location.replace(root + (lang === "en" ? "" : lang + "/") + SLUGS[c] + (keep.length ? "?" + keep.join("&") : ""));
      return;
    }
  } catch (e) {}
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  var blocks = document.querySelectorAll("section.card");
  for (i = 0; i < blocks.length; i++) blocks[i].hidden = blocks[i].getAttribute("data-lang") !== lang;
  var shown = document.querySelector('section.card[data-lang="' + lang + '"]');
  if (shown) document.title = shown.getAttribute("data-title");
  var links = document.querySelectorAll("a[data-p]");
  for (i = 0; i < links.length; i++) links[i].setAttribute("href", root + links[i].getAttribute("data-p"));
})();
</script>`;

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<script src="/gfc-consent.js"></script>
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5ZXCK26G"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(uiText("en", "notfound.h1"))} | CalculatorPro</title>
<meta name="robots" content="noindex,follow">
<meta name="google-adsense-account" content="ca-pub-5783852883880667">
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%23003366'/%3E%3Ctext x='32' y='44' font-family='Arial' font-size='34' font-weight='bold' fill='%2366cc33' text-anchor='middle'%3EC%3C/text%3E%3C/svg%3E">
<style>
*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;font:16px/1.5 Arial,Helvetica,sans-serif;color:#111;background:#fff}
a{color:#0b6aa8}
.w{max-width:1180px;margin:0 auto;padding:0 16px}
.top{background:#003366;color:#fff}
.top .w{display:flex;align-items:center;min-height:72px}
.logo{font-size:34px;font-weight:700;color:#fff;text-decoration:none;padding:10px 0;line-height:1.1}
.logo span{color:#66cc33}
main{padding:28px 0 48px}
h1{font-size:34px;margin:0 0 10px;color:#003366;line-height:1.2}
h2{font-size:22px;margin:26px 0 10px;color:#003366}
.lead{font-size:18px;max-width:60ch;margin:0}
ul.grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
ul.grid a{display:block;padding:11px 13px;border:1px solid #cfd8e3;border-radius:4px;text-decoration:none;color:#123}
ul.grid a:hover,ul.grid a:focus-visible{background:#eef3fa;border-color:#0b6aa8}
</style>
<script>window.goatcounter = { path: function (p) { return p.split("?")[0].split("#")[0] } };</script>
<script data-goatcounter="https://calculatorpro.goatcounter.com/count"
        async src="https://gc.zgo.at/count.js"></script>
</head>
<body>
<header class="top"><div class="w"><a class="logo" data-p="index.html" href="${SITE}index.html">Calculator<span>Pro</span></a></div></header>
<main class="w">
${blocks}
</main>
${script}
</body>
</html>
`;
}

/* ---------------- write ---------------- */
const all = [...pages, ...calcPages, ...blogPages, sitemapPage, blogIndex];
all.sort((a, b) => a.file.localeCompare(b.file));

let totalBaked = 0;
const missing = [];
for (const lang of LANGS) {
  for (const page of all) {
    const outFile = path.join(ROOT, langFile(page.file, lang));
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    const out = render(page, lang);
    fs.writeFileSync(outFile, out.html, "utf8");
    totalBaked += out.baked;
    out.skipped.forEach((k) => missing.push(`${lang}/${page.file} ${k}`));
  }
}

fs.writeFileSync(path.join(ROOT, "404.html"), notFoundHtml(), "utf8");

if (missing.length) {
  console.error(`Missing translations, nothing was written:\n  ${missing.slice(0, 20).join("\n  ")}`);
  process.exit(1);
}

/* One sitemap per language, each listing that language's pages with every
   language version as an alternate, plus a sitemap index that points at them all. */
const smUrl = (file, lang) => abs(langFile(file, lang));
const indexableFor = (lang) => all.filter((p) => !p.noindex && !(p.noindexLangs || []).includes(lang));
/* <priority> is only a hint, but it should still describe the page's role: the
   mortgage home page first, then the other mortgage tools, then the calculator
   pages and hubs, then the guides, then the policy pages. */
const sitemapPriority = (p) => {
  if (p.file === "index.html") return "1.0";
  if (p.page === "blog") return "0.7";
  if (p.page === "blog-post") return "0.6";
  if (p.file === "privacy.html" || p.file === "terms.html") return "0.3";
  if (p.file === "sitemap.html") return "0.1";
  if (p.file === "about.html" || p.file === "contact.html") return "0.5";
  return p.page === "calc" ? "0.8" : "0.9";
};
for (const lang of LANGS) {
  const urls = indexableFor(lang).map((p) => {
    const alt = LANGS.filter((l) => !(p.noindexLangs || []).includes(l)).map((l) =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${smUrl(p.file, l)}"/>`).join("\n");
    return `  <url>
    <loc>${smUrl(p.file, lang)}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${sitemapPriority(p)}</priority>
${alt}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.file)}"/>
  </url>`;
  }).join("\n");

  fs.writeFileSync(path.join(ROOT, `sitemap-${lang}.xml`),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`, "utf8");
}

fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${LANGS.map((l) => `  <sitemap>\n    <loc>${abs("sitemap-" + l + ".xml")}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </sitemap>`).join("\n")}
</sitemapindex>
`, "utf8");

fs.writeFileSync(path.join(ROOT, "robots.txt"),
  `# CalculatorPro — all crawlers welcome, including CSS and JS assets.
User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml

# IndexNow key file: ${INDEXNOW_KEY}.txt (see SEO-SETUP.md)
`, "utf8");

fs.writeFileSync(path.join(ROOT, INDEXNOW_KEY + ".txt"), INDEXNOW_KEY, "utf8");

console.log(
  `Built ${all.length * LANGS.length} pages (${all.length} pages x ${LANGS.length} languages, ${posts.length} guides, ` +
  `${totalBaked} strings baked in), 404.html, sitemap.xml + ${LANGS.length} language sitemaps, robots.txt, ${INDEXNOW_KEY}.txt`
);
