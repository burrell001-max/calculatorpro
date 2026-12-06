/* Submit a push's changed pages to IndexNow (used by .github/workflows/indexnow.yml).

   Run: node tools/indexnow.mjs             (submits; waits for new pages to be live)
        node tools/indexnow.mjs --dry-run   (prints what would be sent, no network)

   IndexNow is the live notification channel: Google and Bing retired their
   sitemap ping endpoints (2023 and 2022), and IndexNow is what Bing, Yandex,
   Naver, Seznam and Yep consume. Google does not take part, so it still
   discovers new pages through the sitemaps and links. The sitemaps are the
   source of truth for this script, so the
   URL list here is read from sitemap-en.xml … sitemap-ar.xml: a changed HTML
   file is submitted only if it appears in one of them (which also keeps
   noindexed pages out). A push that touches no indexable page submits nothing.

   The key comes from the key file at the repository root, so rotating
   INDEXNOW_KEY in tools/build.mjs and rebuilding is all a rotation needs.

   Environment (set by the workflow):
     SITE_URL              site root, default https://burrell001-max.github.io/calculatorpro/
     GITHUB_EVENT_BEFORE   commit before the push; empty or all zeros means
                           "submit every sitemap URL" (first push, manual run)
     GITHUB_SHA            commit to publish, default HEAD
     DRY_RUN=true          same as --dry-run
*/
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { LANGS } from "../content/calculators.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE = (process.env.SITE_URL || "https://burrell001-max.github.io/calculatorpro/").replace(/\/+$/, "/");
const ORIGIN = new URL(SITE).origin;
const HOST = new URL(SITE).host;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const USER_AGENT = "CalculatorPro-IndexNow/1.0 (+" + SITE + ")";
const MAX_URLS_PER_POST = 10000;
const DRY_RUN = process.argv.includes("--dry-run") || process.env.DRY_RUN === "true";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function fail(message) {
  console.error("IndexNow: " + message);
  process.exit(1);
}

function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

/* ---------------- key ---------------- */

function readKey() {
  const files = fs.readdirSync(ROOT).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (files.length !== 1) {
    fail(`expected exactly one 32-hex-digit key file at the repository root, found ${files.length || "none"}`);
  }
  const key = files[0].slice(0, -".txt".length);
  const stored = fs.readFileSync(path.join(ROOT, files[0]), "utf8").trim();
  if (stored !== key) fail(`${files[0]} does not contain the key in its file name`);
  return key;
}

/* ---------------- sitemaps ---------------- */

/* Union of every <loc> in the per-language sitemaps, so only pages the site
   actually advertises are ever submitted. */
function sitemapUrls() {
  const urls = new Set();
  for (const lang of LANGS) {
    const file = path.join(ROOT, `sitemap-${lang}.xml`);
    if (!fs.existsSync(file)) fail(`missing ${path.basename(file)}; run node tools/build.mjs first`);
    const xml = fs.readFileSync(file, "utf8");
    let count = 0;
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      urls.add(match[1].trim());
      count += 1;
    }
    console.log(`  ${path.basename(file)}: ${count} URLs`);
  }
  return urls;
}

/* ---------------- change set ---------------- */

function changedFiles() {
  const sha = process.env.GITHUB_SHA || git(["rev-parse", "HEAD"]);
  let before = process.env.GITHUB_EVENT_BEFORE || "";

  /* A manual run has no before commit; locally, fall back to HEAD^ so a dry run
     shows something useful. */
  if (!before && !process.env.CI) {
    try {
      before = git(["rev-parse", "HEAD^"]);
    } catch {
      before = "";
    }
  }
  if (!before || /^0+$/.test(before)) {
    console.log("  no usable before commit: every sitemap URL will be submitted");
    return { sha, entries: null };
  }

  try {
    const out = git(["diff", "--name-status", "--diff-filter=ACMR", before, sha]);
    const entries = out
      .split("\n")
      .filter((line) => line.trim())
      .map((line) => {
        const [status, ...paths] = line.split("\t");
        return { status: status[0], file: paths[paths.length - 1] };
      });
    console.log(`  ${before.slice(0, 7)}..${sha.slice(0, 7)}: ${entries.length} added or modified files`);
    return { sha, entries };
  } catch (err) {
    console.warn(`  git diff ${before}..${sha} failed (${String(err.stderr || err).trim().split("\n")[0]}); submitting every sitemap URL`);
    return { sha, entries: null };
  }
}

function urlForFile(file) {
  const posix = file.split(path.sep).join("/");
  if (!/\.html$/.test(posix)) return null;
  if (!new RegExp(`^(?:(?:${LANGS.join("|")})/)?[A-Za-z0-9._-]+\\.html$`).test(posix)) return null;
  const url = new URL(posix, SITE);
  return url.origin === ORIGIN ? url.href : null;
}

/* ---------------- waiting for the deploy ---------------- */

/* GitHub Pages publishes a snapshot a minute or so after the push, so new pages
   404 until then. Submitting a URL that 404s risks it being recorded as dead, so
   wait for each new page before telling the engines about it. */
async function waitForNewPages(urls, key, keyLocation) {
  const keyReady = await waitUntil(`key file ${keyLocation}`, async () => {
    const res = await fetch(keyLocation, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    return res.ok && (await res.text()).trim() === key;
  });
  if (!keyReady) fail(`the key file at ${keyLocation} is not serving; IndexNow would reject the key`);

  for (const url of urls) {
    const ready = await waitUntil(url, async () => {
      const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
      return res.ok && (res.headers.get("content-type") || "").includes("text/html");
    });
    if (!ready) fail(`${url} is still not serving after the wait; not submitting URLs that 404`);
  }
}

async function waitUntil(label, check, tries = 30, delay = 10000) {
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    if (await check()) {
      console.log(`  ready: ${label}`);
      return true;
    }
    if (attempt < tries) await sleep(delay);
  }
  return false;
}

/* ---------------- submission ---------------- */

async function submit(chunk, key, keyLocation) {
  const body = JSON.stringify({ host: HOST, key, keyLocation, urlList: chunk });
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    let res;
    try {
      res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8", "User-Agent": USER_AGENT },
        body,
        signal: AbortSignal.timeout(30000)
      });
    } catch (err) {
      if (attempt === 4) fail(`POST failed after ${attempt} attempts: ${err.message}`);
      console.warn(`  POST failed (${err.message}), retrying`);
      await sleep(5000 * attempt);
      continue;
    }

    const text = (await res.text()).trim();
    if (res.status === 200 || res.status === 202) {
      console.log(`  submitted ${chunk.length} URLs: HTTP ${res.status}${text ? ` ${text.slice(0, 200)}` : ""}`);
      return;
    }
    if (res.status === 403) fail(`HTTP 403: the key is not valid at ${keyLocation}${text ? ` (${text.slice(0, 300)})` : ""}`);
    if (res.status === 422) fail(`HTTP 422: URLs rejected${text ? ` (${text.slice(0, 300)})` : ""}`);
    if (res.status === 429) {
      console.warn("  HTTP 429, backing off 30s");
      await sleep(30000);
      continue;
    }
    if (attempt === 4) fail(`HTTP ${res.status} from ${ENDPOINT}${text ? ` (${text.slice(0, 300)})` : ""}`);
    console.warn(`  HTTP ${res.status}, retrying`);
    await sleep(5000 * attempt);
  }
}

/* ---------------- main ---------------- */

const key = readKey();
const keyLocation = SITE + key + ".txt";
console.log(`IndexNow: ${HOST}, key ${key}${DRY_RUN ? " (dry run)" : ""}`);

const urls = sitemapUrls();
console.log(`  ${urls.size} indexable URLs in the sitemaps`);

const change = changedFiles();
let targets;
/* URLs of pages that did not exist before this push; they need the deploy to
   land before submission. */
let added = [];

if (!change.entries) {
  targets = [...urls];
} else {
  const picked = new Set();
  let outsideSitemaps = 0;
  for (const entry of change.entries) {
    const url = urlForFile(entry.file);
    if (!url) continue;
    if (!urls.has(url)) {
      outsideSitemaps += 1;
      continue;
    }
    picked.add(url);
    if (entry.status === "A") added.push(url);
  }
  if (outsideSitemaps) console.log(`  ${outsideSitemaps} changed HTML files are not in the sitemaps (skipped)`);
  targets = [...picked];
}

if (targets.length === 0) {
  console.log("IndexNow: no indexable page changed in this push, nothing to submit");
  process.exit(0);
}

console.log(`  ${targets.length} URLs to submit${added.length ? `, ${added.length} of them new` : ""}`);
if (DRY_RUN) {
  for (const url of targets.slice(0, 10)) console.log(`    ${url}`);
  if (targets.length > 10) console.log(`    … and ${targets.length - 10} more`);
  console.log("IndexNow: dry run, nothing sent");
  process.exit(0);
}

if (added.length) await waitForNewPages(added, key, keyLocation);

for (let i = 0; i < targets.length; i += MAX_URLS_PER_POST) {
  await submit(targets.slice(i, i + MAX_URLS_PER_POST), key, keyLocation);
}
console.log(`IndexNow: done, ${targets.length} URLs submitted to ${ENDPOINT}`);
