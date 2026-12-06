/* Verifies localization coverage.
   1. every data-i18n key used in the built HTML exists in i18n/en.js
   2. (when present) every language dictionary has exactly the English key set
   3. calc dictionaries have the same keys as i18n/calc-en.js
   4. blog packs exist for every article slug and have non-trivial bodies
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
const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"));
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

console.log(errors ? `\n${errors} problem(s) found` : "\nAll localization checks passed");
process.exit(errors ? 1 : 0);
