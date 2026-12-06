/* CalculatorPro static site builder.
   Run: node tools/build.mjs
   Reads content/pages/*.mjs and content/blog/*.mjs and writes the HTML pages,
   sitemap.xml, sitemap.html and robots.txt at the repository root.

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
     jsonld:    [objects] (optional),
     ads:       {leaderboard:true, sidebar:true},
     noSidebar: true to skip the aside,
     article:   "slug" (blog posts),
     print:     true to show the print link
   } */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { groups, LANGS, LANG_LABEL, OG_LOCALE } from "../content/calculators.mjs";
import { blogIndexMeta, sitemapMeta } from "../content/meta.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE = "https://burrell001-max.github.io/calculatorpro/";
const TODAY = "2026-12-05";
const INDEXNOW_KEY = "c4a1f7b93e2d48b6a05c9f31d7e62b84";
const AUTHOR = "CalculatorPro Editorial Team";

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
  terms: "h1.terms",
  fitness: "h1.fitness",
  math: "h1.math",
  other: "h1.other",
  blog: "h1.blog",
  sitemap: "h1.sitemap"
};

function alternates(file) {
  const rows = LANGS.map((l) => {
    const href = l === "en" ? abs(file) : abs(file) + "?lang=" + l;
    return `    <link rel="alternate" hreflang="${l}" href="${href}">`;
  });
  rows.push(`    <link rel="alternate" hreflang="x-default" href="${abs(file)}">`);
  return rows.join("\n");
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

function header(active) {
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
        <div class="dd">
          <button class="ddbtn" id="toolsbtn" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="toolsmenu"><span data-i18n="nav.tools">Tools</span> <span aria-hidden="true">▾</span></button>
          <div class="ddmenu" id="toolsmenu" role="menu" aria-label="All calculators">
${toolsMenu()}
          </div>
        </div>
        <a class="navlink" href="blog.html" data-i18n="nav.guides">Guides</a>
        <a class="navlink" href="contact.html" data-i18n="nav.contact">Contact</a>
        <div class="lang">
          <button class="langbtn" id="langbtn" type="button" aria-expanded="false" aria-haspopup="listbox" aria-controls="langmenu" aria-label="Language"><span aria-hidden="true">&#127760;</span> <span id="langlabel">English</span> <span aria-hidden="true">▾</span></button>
          <ul class="langmenu" id="langmenu" role="listbox" aria-label="Language">
${LANGS.map((l) => `            <li role="none"><a role="option" aria-selected="${l === "en"}" hreflang="${l}" lang="${l}" href="${l === "en" ? "?lang=en" : "?lang=" + l}">${LANG_LABEL[l]}</a></li>`).join("\n")}
          </ul>
        </div>
      </div>
    </div>
  </div>
</header>`;
}

function sidebar(groupId, withAd) {
  const g = groups.filter((x) => x.id === groupId)[0] || groups[0];
  const links = g.items.slice(0, 12).map((it) =>
    `        <a href="${it.href}" data-i18n="${it.key}">${esc(it.label)}</a>`).join("\n");
  const ad = withAd
    ? `    <div class="ad" aria-label="Advertisement">
      <!-- AdSense: paste the ad unit here. The 300x250 box is reserved so layout does not shift. -->
      <div class="ad-slot ad-rectangle"><span data-i18n="ad.label">Advertisement</span></div>
    </div>`
    : "";
  return `<aside class="side">
      <h3 data-i18n="${g.labelKey}">${esc(g.label)}</h3>
      <div class="sidelist">
${links}
      </div>
${ad}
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

function leaderboard() {
  return `<div class="ad" aria-label="Advertisement">
      <!-- AdSense: paste the responsive/728x90 ad unit inside this fixed-height slot. -->
      <div class="ad-slot ad-leaderboard"><span data-i18n="ad.label">Advertisement</span></div>
    </div>`;
}

function ldGraph(page) {
  const graph = [];
  graph.push({
    "@type": "WebPage",
    "@id": abs(page.file) + "#webpage",
    url: abs(page.file),
    name: page.title,
    description: page.desc,
    inLanguage: "en",
    isPartOf: { "@id": SITE + "#website" }
  });
  if (page.file === "index.html") {
    graph.push({
      "@type": "WebSite",
      "@id": SITE + "#website",
      url: SITE,
      name: "CalculatorPro",
      description: "Free online calculators for mortgages, loans, health, math and everyday tasks.",
      inLanguage: "en"
    });
  }
  if (page.crumbs && page.crumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": abs(page.file) + "#breadcrumb",
      itemListElement: page.crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c[0],
        item: c[1] ? abs(c[1]) : abs(page.file)
      }))
    });
  }
  (page.jsonld || []).forEach((n) => graph.push(n));
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function render(page) {
  const active = page.nav || "none";
  const ads = page.ads || {};
  const bodyTop = page.body || "";
  const side = page.noSidebar ? "" : `<div class="cols">
    <main id="main">
${ads.leaderboard ? leaderboard() : ""}
${bodyTop}
    </main>
${sidebar(page.group || "fin", ads.sidebar !== false)}
  </div>`;
  const inner = page.noLayout
    ? bodyTop
    : page.noSidebar
    ? `<div class="cols"><main id="main">
${ads.leaderboard ? leaderboard() : ""}
${bodyTop}
    </main></div>`
    : side;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
    <link rel="canonical" id="canonical" href="${abs(page.file)}">
${alternates(page.file)}
    <meta property="og:type" content="${page.article ? "article" : "website"}">
    <meta property="og:site_name" content="CalculatorPro">
    <meta property="og:title" content="${esc(page.title)}">
    <meta property="og:description" content="${esc(page.desc)}">
    <meta property="og:url" id="ogurl" content="${abs(page.file)}">
    <meta property="og:locale" content="${OG_LOCALE.en}">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${esc(page.title)}">
    <meta name="twitter:description" content="${esc(page.desc)}">
    <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%23003366'/%3E%3Ctext x='32' y='44' font-family='Arial' font-size='34' font-weight='bold' fill='%2366cc33' text-anchor='middle'%3EC%3C/text%3E%3C/svg%3E">
    <link rel="stylesheet" href="${CSS_VER}">
${page.headExtra || ""}
    <script src="${BOOT_VER}"${page.dict ? ` data-extra="${page.dict}"` : ""} data-dicts="${dictVers(page.dict)}"></script>
    <script id="ld" type="application/ld+json">
${ldGraph(page)}
    </script>
</head>
<body data-page="${page.page}"${page.article ? ` data-article="${page.article}"` : ""}>
${header(active)}
<div class="w">
${page.page === "index" ? "" : crumbs(page.crumbs)}
${page.h1 ? `  <div class="hd"><h1${page.article ? ' id="article-title"' : ""}${!page.article && H1_KEYS[page.page] ? ` data-i18n="${H1_KEYS[page.page]}"` : ""}>${page.h1}</h1>${page.print ? '<a href="#" onclick="print();return false" data-i18n="common.print">Print</a>' : ""}</div>` : ""}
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
    <a href="terms.html" data-i18n="footer.terms">Terms of Use</a>
    <a href="sitemap.html" data-i18n="footer.sitemap">Sitemap</a>
  </div>
  <div class="fmeta" data-i18n="footer.copyright">&copy; 2026 CalculatorPro. Estimates only &mdash; not financial advice.</div>
</footer>
<script src="${I18N_VER}" defer></script>
${page.script ? `<script>\n${page.script}\n</script>` : ""}
<!-- GoatCounter: cookieless pageview counts, no personal data stored.
     count.js sends location.pathname + location.search by default, so ?lang=de
     would count as its own page. Language is a display setting, not a page, so
     the query string is dropped before the count is sent. -->
<script>window.goatcounter = { path: function (p) { return p.split("?")[0].split("#")[0] } };</script>
<script data-goatcounter="https://yesno.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
`;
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

posts.sort((a, b) => (a.date < b.date ? 1 : -1));

/* ---------------- blog index + posts ---------------- */
function relatedBlock(slug) {
  const others = posts.filter((p) => p.slug !== slug).slice(0, 4);
  return `<div class="rel">
        <h2 data-i18n="blog.related">Related guides</h2>
        <ul>
${others.map((p) => `          <li><a href="blog-${p.slug}.html">${esc(p.title)}</a></li>`).join("\n")}
        </ul>
      </div>`;
}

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

const blogPages = posts.map((p) => ({
  file: `blog-${p.slug}.html`,
  page: "blog-post",
  article: p.slug,
  dict: "blog",
  title: `${p.title} | CalculatorPro`,
  desc: p.desc,
  h1: esc(p.title),
  crumbs: [["Home", "index.html"], ["Guides", "blog.html"], [p.title, null]],
  nav: "none",
  group: "fin",
  ads: { leaderboard: false, sidebar: true },
  body: `<p class="meta"><span data-i18n="blog.by">By</span> ${esc(p.author || AUTHOR)} &middot; <time datetime="${p.date}" data-article-date>${esc(p.dateLabel || p.date)}</time></p>
      <article class="article" id="article-body">
${p.body}
      </article>
      ${ctaBlock()}
      ${relatedBlock(p.slug)}`,
  jsonld: [{
    "@type": "Article",
    "@id": `${abs("blog-" + p.slug + ".html")}#article`,
    headline: p.title,
    description: p.desc,
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: "en",
    author: { "@type": "Organization", name: p.author || AUTHOR },
    publisher: { "@type": "Organization", name: "CalculatorPro", url: SITE },
    mainEntityOfPage: { "@id": abs("blog-" + p.slug + ".html") + "#webpage" },
    articleSection: p.section || "Mortgage guides"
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
  body: `<p data-i18n="blog.lead">Ten short, practical guides to the numbers behind a home purchase. Each one links to the calculator that does the arithmetic for you.</p>
      <div class="posts">
${posts.map((p) => `        <div class="post">
          <h2><a href="blog-${p.slug}.html">${esc(p.title)}</a></h2>
          <p class="meta"><time datetime="${p.date}">${esc(p.dateLabel || p.date)}</time></p>
          <p>${esc(p.desc)}</p>
          <a href="blog-${p.slug}.html" data-i18n="blog.readMore">Read the guide</a>
        </div>`).join("\n")}
      </div>`,
  jsonld: [{
    "@type": "CollectionPage",
    "@id": abs("blog.html") + "#collection",
    name: "Mortgage and money guides",
    description: "Practical guides on mortgage payments and home buying numbers.",
    inLanguage: "en",
    hasPart: posts.map((p) => ({ "@type": "Article", headline: p.title, url: abs("blog-" + p.slug + ".html") }))
  }]
};

/* ---------------- sitemap page ---------------- */
function sitemapBody() {
  const section = (title, links) => `<h2>${esc(title)}</h2>\n<ul>\n${links.map((l) => `  <li><a href="${l[1]}">${esc(l[0])}</a></li>`).join("\n")}\n</ul>`;
  const calcLinks = groups.filter((g) => g.id !== "guides").flatMap((g) => g.items.map((it) => [it.label, it.href]));
  return `<div class="txt">
      <p data-i18n="sitemap.lead">Every public page on CalculatorPro, in one place.</p>
      ${section("Home and categories", [["Home", "index.html"], ["Financial calculators", "index.html"], ["Fitness and health calculators", "fitness-and-health.html"], ["Math calculators", "math-calculator.html"], ["Other calculators", "other-calculator.html"]])}
      ${section("Calculators", calcLinks)}
      ${section("Guides", [["All guides", "blog.html"]].concat(posts.map((p) => [p.title, `blog-${p.slug}.html`])))}
      ${section("Information", [["About us", "about.html"], ["Contact", "contact.html"], ["Privacy policy", "privacy.html"], ["Terms of use", "terms.html"]])}
    </div>`;
}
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
  body: sitemapBody()
};

/* ---------------- write ---------------- */
const all = [...pages, ...blogPages, sitemapPage, blogIndex];
all.sort((a, b) => a.file.localeCompare(b.file));

for (const page of all) {
  fs.writeFileSync(path.join(ROOT, page.file), render(page), "utf8");
}

const xmlUrls = all.map((p) => {
  const alt = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${l === "en" ? abs(p.file) : abs(p.file) + "?lang=" + l}"/>`).join("\n");
  return `  <url>
    <loc>${abs(p.file)}</loc>
    <lastmod>${TODAY}</lastmod>
${alt}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.file)}"/>
  </url>`;
}).join("\n");

fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${xmlUrls}
</urlset>
`, "utf8");

fs.writeFileSync(path.join(ROOT, "robots.txt"),
  `# CalculatorPro — all crawlers welcome, including CSS and JS assets.
User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml

# IndexNow key file: ${INDEXNOW_KEY}.txt (see SEO-SETUP.md)
`, "utf8");

fs.writeFileSync(path.join(ROOT, INDEXNOW_KEY + ".txt"), INDEXNOW_KEY, "utf8");

console.log(`Built ${all.length} pages (${posts.length} guides), sitemap.xml, robots.txt, ${INDEXNOW_KEY}.txt`);
