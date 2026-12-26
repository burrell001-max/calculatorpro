/* Verifies localization coverage.
   1. every data-i18n key used in the built HTML exists in i18n/en.js
   2. (when present) every language dictionary has exactly the English key set
   3. calc dictionaries have the same keys as i18n/calc-en.js
   4. blog packs exist for every article slug and have non-trivial bodies
   5. every language directory holds a real page per English page, with the
      translation baked into the markup, its own canonical URL and the same
      hreflang block as the English page (noindexed languages are omitted)
   Run: node tools/check-i18n.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");
const LANGS = ["es", "fr", "de", "pt", "ar"];
let errors = 0;
const fail = (msg) => { console.log("FAIL " + msg); errors++; };

function loadDict(file, varName) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, "utf8"), sandbox);
  return sandbox.window[varName];
}

const en = loadDict(path.join(ROOT, "i18n", "en.js"), "I18N");
if (!en) { fail("i18n/en.js does not define window.I18N"); process.exit(1); }
const enKeys = Object.keys(en.ui || {});
console.log(`en: ${enKeys.length} UI strings, ${Object.keys(en.meta || {}).length} meta entries`);

/* 1. markup coverage */
/* 404.html is one generated file that answers a missing address in every
   language, chosen in the browser from the requested path, so it has no
   per-language twin to compare with. Google Search Console verification files
   also end in .html but hold only a plain-text token, not a public page. */
const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html") && f !== "404.html" && !/^google[0-9a-f]+\.html$/i.test(f));
const used = new Set();
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, f), "utf8");
  const re = /data-i18n(?:-html|-ph|-aria|-title)?="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) used.add(m[1]);
}
const missing = [...used].filter((k) => !(k in en.ui));
if (missing.length) fail(`markup keys missing from en.js: ${missing.join(", ")}`);
else console.log(`markup: ${used.size} keys, all present`);

const htmlMeta = new Set();
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, f), "utf8");
  const m = html.match(/<body data-page="([^"]+)"(?: data-article="([^"]+)")?/);
  if (m) htmlMeta.add(m[2] ? `${m[1]}:${m[2]}` : m[1]);
}
const missingMeta = [...htmlMeta].filter((k) => !(k in en.meta));
if (missingMeta.length) fail(`page metadata missing for: ${missingMeta.join(", ")}`);
else console.log(`meta: ${htmlMeta.size} page ids covered`);

/* 2 + 3. language dictionaries */
const calcEnPath = path.join(ROOT, "i18n", "calc-en.js");
const calcEn = fs.existsSync(calcEnPath) ? loadDict(calcEnPath, "CP_CALC") : null;
if (calcEn) console.log(`calc-en: ${Object.keys(calcEn).length} strings`);

/* Calculator strings shown in markup carry the English source as their value;
   the build bakes them from i18n/calc-<lang>.js. */
const calcUsed = new Set();
for (const f of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, f), "utf8");
  const cre = /data-calc="([^"]+)"/g;
  let cm;
  while ((cm = cre.exec(html))) calcUsed.add(cm[1]);
}
const calcMissing = [...calcUsed].filter((k) => !calcEn || !(k in calcEn));
if (calcMissing.length) fail(`data-calc keys missing from calc-en.js: ${calcMissing.join(", ")}`);
else if (calcUsed.size) console.log(`markup: ${calcUsed.size} calculator strings, all present`);

for (const lang of LANGS) {
  const uiFile = path.join(ROOT, "i18n", lang + ".js");
  if (!fs.existsSync(uiFile)) { fail(`missing i18n/${lang}.js`); continue; }
  const d = loadDict(uiFile, "I18N");
  if (!d || !d.ui) { fail(`i18n/${lang}.js has no window.I18N.ui`); continue; }
  const keys = new Set(Object.keys(d.ui));
  const miss = enKeys.filter((k) => !keys.has(k) || !String(d.ui[k] || "").trim());
  const extra = [...keys].filter((k) => !(k in en.ui));
  if (miss.length) fail(`${lang}: ${miss.length} UI strings missing/empty (e.g. ${miss.slice(0, 5).join(" | ")})`);
  if (extra.length) fail(`${lang}: ${extra.length} unknown keys (e.g. ${extra.slice(0, 5).join(" | ")})`);
  const metaMiss = Object.keys(en.meta).filter((k) => !d.meta || !d.meta[k] || !d.meta[k].title || !d.meta[k].desc);
  if (metaMiss.length) fail(`${lang}: meta missing for ${metaMiss.length} pages (e.g. ${metaMiss.slice(0, 4).join(", ")})`);

  const calcFile = path.join(ROOT, "i18n", "calc-" + lang + ".js");
  if (calcEn) {
    if (!fs.existsSync(calcFile)) fail(`missing i18n/calc-${lang}.js`);
    else {
      const c = loadDict(calcFile, "CP_CALC");
      const ck = new Set(Object.keys(c || {}));
      const cmiss = Object.keys(calcEn).filter((k) => !ck.has(k) || !String(c[k] || "").trim());
      if (cmiss.length) fail(`${lang}: ${cmiss.length}/${Object.keys(calcEn).length} calc strings missing`);
      if (!cmiss.length) console.log(`${lang}: calc OK (${ck.size})`);
    }
  }

  const blogFile = path.join(ROOT, "i18n", "blog-" + lang + ".js");
  if (!fs.existsSync(blogFile)) fail(`missing i18n/blog-${lang}.js`);
  else {
    const packs = loadDict(blogFile, "CP_BLOG");
    const slugs = fs.readdirSync(path.join(ROOT, "content", "blog")).map((f) => f.replace(/\.mjs$/, ""));
    const short = slugs.filter((s) => !packs || !packs[s] || !packs[s].body || packs[s].body.length < 1200);
    if (short.length) fail(`${lang}: blog packs missing/short for ${short.join(", ")}`);
    else console.log(`${lang}: blog OK (${slugs.length} articles)`);
  }
  if (!errors) console.log(`${lang}: UI + meta OK (${keys.size})`);
}

/* 5. per-language pages: text baked in, canonical on its own path, hreflang
   block complete. Compares every data-i18n element with the dictionary value
   the build should have written into it. */
const escHtml = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const enPages = htmlFiles.slice().sort().join(",");
for (const lang of LANGS) {
  const dir = path.join(ROOT, lang);
  if (!fs.existsSync(dir)) { fail(`no ${lang}/ directory`); continue; }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));
  if (files.slice().sort().join(",") !== enPages) fail(`${lang}/ does not hold the same pages as the root`);
  const dict = loadDict(path.join(ROOT, "i18n", lang + ".js"), "I18N");
  const calcDict = fs.existsSync(path.join(ROOT, "i18n", "calc-" + lang + ".js"))
    ? loadDict(path.join(ROOT, "i18n", "calc-" + lang + ".js"), "CP_CALC")
    : null;
  let checked = 0, wrong = 0, tags = 0, calcChecked = 0, calcWrong = 0;
  for (const f of files) {
    const html = fs.readFileSync(path.join(dir, f), "utf8");
    const langAttr = (html.match(/<html lang="([^"]+)"/) || [])[1];
    if (langAttr !== lang) fail(`${lang}/${f}: <html lang="${langAttr}">`);
    const canon = (html.match(/<link rel="canonical" id="canonical" href="([^"]+)"/) || [])[1] || "";
    if (!canon.endsWith("/" + lang + "/" + f)) fail(`${lang}/${f}: canonical is ${canon}`);
    const alts = (html.match(/rel="alternate" hreflang=/g) || []).length;
    const enHtml = fs.readFileSync(path.join(ROOT, f), "utf8");
    const wantAlts = (enHtml.match(/rel="alternate" hreflang=/g) || []).length;
    if (alts !== wantAlts) fail(`${lang}/${f}: ${alts} hreflang links, expected ${wantAlts}`);
    tags += (html.match(/data-i18n="/g) || []).length;
    const re = /<([a-zA-Z][a-zA-Z0-9]*)([^>]*\sdata-i18n="([^"]+)"[^>]*)>([^<]*)<\/\1>/g;
    let m;
    while ((m = re.exec(html))) {
      checked++;
      const want = dict.ui[m[3]];
      if (want == null) continue;
      if (m[4] !== escHtml(want)) {
        wrong++;
        if (wrong <= 3) fail(`${lang}/${f} ${m[3]} shows "${m[4].slice(0, 48)}"`);
      }
    }
    /* data-calc elements are baked from i18n/calc-<lang>.js, the dictionary
       the page script uses for its results and table. */
    const cre2 = /<([a-zA-Z][a-zA-Z0-9]*)([^>]*\sdata-calc="([^"]+)"[^>]*)>([^<]*)<\/\1>/g;
    let cm2;
    while ((cm2 = cre2.exec(html))) {
      calcChecked++;
      const calcWant = calcDict && calcDict[cm2[3]];
      if (calcWant == null) continue;
      if (cm2[4] !== escHtml(calcWant)) {
        calcWrong++;
        if (calcWrong <= 3) fail(`${lang}/${f} data-calc ${cm2[3]} shows "${cm2[4].slice(0, 48)}"`);
      }
    }
  }
  if (checked !== tags) fail(`${lang}: ${tags - checked} data-i18n element(s) not matched by the bake check`);
  console.log(`${lang}: ${files.length} pages, ${checked} baked strings ${wrong ? `(${wrong} wrong)` : "(all match the dictionary)"}, ${calcChecked} calculator strings ${calcWrong ? `(${calcWrong} wrong)` : "(all match calc)"}`);
}

console.log(errors ? `\n${errors} problem(s) found` : "\nAll localization checks passed");
process.exit(errors ? 1 : 0);
