/* CalculatorPro calculator regression test.
   Run: node tools/test-calculators.mjs
        node tools/test-calculators.mjs --update   (rewrite expected outputs)

   Covers every calculator in content/pages/calc.mjs (calc.html?c=<key>) and the
   mortgage tool pages, by executing each page's real inline script in a stub DOM
   with a frozen clock. Inputs and expected rendered results live in
   tools/fixtures/, so a change in a formula, a formatter or a page guard shows
   up as a diff instead of a silent change on the live site. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { webcrypto } from "node:crypto";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const FIXTURES = path.join(ROOT, "tools", "fixtures");
const UPDATE = process.argv.includes("--update");

/* Every tool that reads "today" must see the same day, so fixtures do not rot. */
const FROZEN_NOW = Date.UTC(2026, 11, 6, 12, 0, 0);
class TestDate extends Date {
  constructor(...args) {
    if (args.length) super(...args);
    else super(FROZEN_NOW);
  }
  static now() {
    return FROZEN_NOW;
  }
}

/* Elements whose rendered content the fixtures compare, per page. */
const RESULT_IDS = {
  "calc.html": ["out", "rs", "tb"],
  "index.html": ["mp", "rows", "sum", "am"],
  "extra-payment-calculator.html": ["out", "rs", "sched"],
  "rent-vs-buy-calculator.html": ["out", "rs", "sched"],
  "dti-calculator.html": ["out", "rs"],
  "home-affordability-calculator.html": ["out", "rs", "bands"]
};

/* The button each page recalculates from. */
const TRIGGER = {
  "calc.html": "go",
  "index.html": "calc",
  "extra-payment-calculator.html": "go",
  "rent-vs-buy-calculator.html": "go",
  "dti-calculator.html": "go",
  "home-affordability-calculator.html": "go"
};

/* Mortgage tool pages, by source module. */
const MORTGAGE = [
  "index.mjs",
  "extra-payment-calculator.mjs",
  "rent-vs-buy-calculator.mjs",
  "dti-calculator.mjs",
  "home-affordability-calculator.mjs"
];

const Tfn = (s, a) => {
  if (typeof s !== "string" || !a || !a.length) return s;
  return s.replace(/\{(\d)\}/g, (m, i) => (a[+i] != null ? a[+i] : m));
};

function makeEl(id) {
  return {
    id,
    value: "",
    checked: false,
    textContent: "",
    innerHTML: "",
    className: "",
    style: {},
    options: null,
    attrs: {},
    handlers: {},
    setAttribute(k, v) {
      this.attrs[k] = String(v);
    },
    getAttribute(k) {
      return k in this.attrs ? this.attrs[k] : null;
    },
    removeAttribute(k) {
      delete this.attrs[k];
    },
    addEventListener(type, fn) {
      (this.handlers[type] || (this.handlers[type] = [])).push(fn);
    },
    removeEventListener() {},
    appendChild() {},
    focus() {},
    reset() {},
    click() {
      const ev = { preventDefault() {}, type: "click" };
      (this.handlers.click || []).forEach((fn) => fn(ev));
      if (typeof this.onclick === "function") this.onclick(ev);
    },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    querySelector: () => null,
    querySelectorAll: () => [],
    get outerHTML() {
      return this.innerHTML;
    },
    set outerHTML(v) {
      this.innerHTML = String(v);
    }
  };
}

function makeDoc() {
  const els = new Map();
  const listeners = {};
  return {
    title: "",
    documentElement: {
      lang: "en",
      className: "",
      getAttribute: (k) => (k === "lang" ? "en" : null),
      setAttribute() {},
      classList: { add() {}, remove() {} }
    },
    body: { getAttribute: () => null, classList: { add() {}, remove() {} } },
    getElementById(id) {
      if (!els.has(id)) els.set(id, makeEl(id));
      return els.get(id);
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement: () => makeEl(""),
    addEventListener(type, fn) {
      (listeners[type] || (listeners[type] = [])).push(fn);
    },
    _els: els,
    _listeners: listeners
  };
}

/* Form fields in a page's markup, with the values a browser would start from:
   an input's value attribute, a select's first option, a checkbox's checked. */
function parseFields(markup) {
  const fields = [];
  const re = /<(input|select)\b([^>]*)>/gi;
  let m;
  while ((m = re.exec(markup))) {
    const tag = m[1].toLowerCase();
    const attrs = {};
    m[2].replace(/([a-zA-Z-]+)(?:\s*=\s*"([^"]*)")?/g, (all, k, v) => {
      attrs[k] = v === undefined ? "" : v;
      return all;
    });
    if (!attrs.id) continue;
    const field = {
      id: attrs.id,
      tag,
      type: attrs.type || (tag === "select" ? "select" : "text"),
      value: attrs.value || "",
      options: null,
      checked: attrs.checked !== undefined
    };
    if (tag === "select") {
      const rest = markup.slice(re.lastIndex);
      const end = rest.indexOf("</select>");
      const inner = end >= 0 ? rest.slice(0, end) : "";
      field.options = [];
      inner.replace(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi, (all, a, label) => {
        const v = (a.match(/value="([^"]*)"/) || [])[1];
        field.options.push(v === undefined ? label.trim() : v);
        return all;
      });
      if (!field.value && field.options.length) field.value = field.options[0];
    }
    fields.push(field);
  }
  return fields;
}

function seedMarkup(doc, markup) {
  for (const f of parseFields(markup)) {
    const el = doc.getElementById(f.id);
    if (f.tag === "select") {
      el.options = f.options;
      if (f.value) el.value = f.value;
    } else {
      el.value = f.value;
    }
    if (f.checked) el.checked = true;
  }
}

function runPage(page, search) {
  const doc = makeDoc();
  seedMarkup(doc, page.body || "");
  const ctx = vm.createContext({
    console,
    Math,
    Date: TestDate,
    JSON,
    Intl,
    Number,
    String,
    Boolean,
    Array,
    Object,
    parseFloat,
    parseInt,
    isNaN,
    isFinite,
    encodeURIComponent,
    decodeURIComponent,
    URLSearchParams,
    RegExp,
    Error,
    TypeError,
    Promise,
    setTimeout,
    crypto: webcrypto,
    /* A browser window fires load; the engine parks one listener there to retry
       its GoatCounter event once count.js has arrived. */
    window: { CP: { T: Tfn }, addEventListener() {} },
    document: doc,
    location: { search: search, pathname: "/" + page.file, href: "http://127.0.0.1/" + page.file },
    navigator: { languages: ["en"], language: "en" },
    localStorage: { getItem: () => null, setItem() {} }
  });
  vm.runInContext(page.script, ctx, { timeout: 20000 });
  for (const fn of doc._listeners.DOMContentLoaded || []) {
    /* calc.html paints its form and then runs it with empty fields; the first pass
       can throw and is replaced once the real inputs are in place. */
    try {
      fn();
    } catch (e) {
      doc._initialError = e;
    }
  }
  return doc;
}

const text = (s) => String(s).replace(/\s+/g, " ").trim();
const htmlText = (s) => String(s).replace(/>\s+</g, "><").trim();
function snapshot(doc, ids) {
  const out = {};
  for (const id of ids) {
    const el = doc.getElementById(id);
    out[id] = el.innerHTML ? htmlText(el.innerHTML) : text(el.textContent);
  }
  return out;
}

/* Inputs in a fixture override the markup defaults; booleans drive checkboxes. */
function applyInputs(doc, inputs) {
  for (const [id, v] of Object.entries(inputs || {})) {
    const el = doc.getElementById(id);
    if (typeof v === "boolean") el.checked = v;
    else el.value = String(v);
  }
}

function calcKeys() {
  const src = fs.readFileSync(path.join(ROOT, "content", "pages", "calc.mjs"), "utf8");
  const keys = new Set();
  for (const m of src.matchAll(/^ {4}([a-z]+): CAL\(/gm)) keys.add(m[1]);
  return [...keys].sort();
}

/* ------------------------------ driver data ------------------------------ */
const calcPage = (await import(pathToFileURL(path.join(ROOT, "content", "pages", "calc.mjs")).href)).default;
const pages = {};
for (const file of MORTGAGE) {
  const mod = (await import(pathToFileURL(path.join(ROOT, "content", "pages", file)).href)).default;
  pages[mod.file] = mod;
}

/* Fields a calculator renders, from the panel markup its own script produced. */
function calcFields(key) {
  const doc = runPage(calcPage, "?c=" + key);
  return parseFields(doc.getElementById("panel").innerHTML);
}

/* calc.html builds its fields from the panel markup, so seed them from there. */
function readyCalcPage(key) {
  const doc = runPage(calcPage, "?c=" + key);
  seedMarkup(doc, doc.getElementById("panel").innerHTML);
  return doc;
}

/* Deterministic vectors: defaults, zeroed numbers, tripled numbers, and each
   branch of every select. These become the fixture's input cases. */
function vectors(fields) {
  const base = Object.fromEntries(fields.map((f) => [f.id, f.value]));
  const scale = (k) =>
    Object.fromEntries(
      fields
        .filter((f) => f.type !== "select" && f.type !== "date" && f.type !== "time" && /^-?\d+(\.\d+)?$/.test(f.value))
        .map((f) => [f.id, String(Math.round(parseFloat(f.value) * k * 1e6) / 1e6)])
    );
  const list = [
    { name: "defaults", inputs: { ...base } },
    { name: "zeros", inputs: { ...base, ...scale(0) } },
    { name: "doubled", inputs: { ...base, ...scale(2) } },
    { name: "tripled", inputs: { ...base, ...scale(3) } }
  ];
  const dated = Object.fromEntries(
    fields
      .filter((f) => f.type === "date" || f.type === "time")
      .map((f) => [f.id, f.type === "date" ? "2025-01-05" : "08:15"])
  );
  if (Object.keys(dated).length) list.push({ name: "fixed dates", inputs: { ...base, ...dated } });
  for (const f of fields) {
    if (!f.options || f.options.length < 2) continue;
    for (const i of [...new Set([0, Math.floor(f.options.length / 2), f.options.length - 1])]) {
      list.push({ name: f.id + "=" + f.options[i], inputs: { ...base, [f.id]: f.options[i] } });
    }
  }
  return list;
}

function runCalcCase(c) {
  const doc = readyCalcPage(c.calc);
  applyInputs(doc, c.inputs);
  doc.getElementById(TRIGGER["calc.html"]).click();
  return snapshot(doc, RESULT_IDS["calc.html"]);
}

function runToolCase(c) {
  const doc = runPage(pages[c.page], "");
  applyInputs(doc, c.inputs);
  doc.getElementById(TRIGGER[c.page]).click();
  return snapshot(doc, RESULT_IDS[c.page]);
}

/* The two random-output calculators are checked by shape, not by value. */
const PATTERNS = {
  random: {
    out: "^(Numbers: -?\\d+(\\.\\d+)?(, -?\\d+(\\.\\d+)?)*|Highest must be at least the lowest\\.)$",
    rs: "^$",
    tb: "^$"
  },
  password: {
    out: "^(Password: [A-Za-z0-9!@#$%^&*()\\-_=+\\[\\]{}?]{4,64}|Choose at least one type of character\\.)$",
    rs: "^(|<tr><td>Length</td><td>\\d+ characters</td></tr>.*)$",
    tb: "^$"
  }
};

function buildCalcCases() {
  const cases = [];
  for (const key of calcKeys()) {
    for (const vec of vectors(calcFields(key))) {
      cases.push({ calc: key, name: vec.name, inputs: vec.inputs });
    }
  }
  return cases;
}

function buildToolCases() {
  const d = {
    price: "400000", down: "20", term: "30", rate: "6.5",
    tax: "1.2", ins: "1500", pmi: "0", hoa: "0", oth: "4000", extra: "0",
    loan: "320000", years: "10", rent: "2200", rentgrow: "3", appr: "3",
    invest: "5", maint: "1", income: "7000", housing: "1900", debts: "450",
    dti: "36"
  };
  const base = (inputs) => ({ ...d, ...inputs });
  const byPage = {
    "index.html": [
      ["defaults", {}],
      ["five percent down", { down: "5" }],
      ["down payment in dollars", { down: "80000", downU: "$" }],
      ["fifteen year term", { term: "15", rate: "5.75" }],
      ["extra monthly payment", { extra: "200" }],
      ["zero rate", { rate: "0" }],
      ["eight percent rate", { rate: "8" }],
      ["no taxes or costs", { inc: false }],
      ["empty price", { price: "0" }]
    ],
    "extra-payment-calculator.html": [
      ["defaults", {}],
      ["no extra payment", { extra: "0" }],
      ["large extra payment", { extra: "1000" }],
      ["fifteen year term", { term: "15" }],
      ["zero rate", { rate: "0" }],
      ["empty loan", { loan: "0" }]
    ],
    "rent-vs-buy-calculator.html": [
      ["defaults", {}],
      ["five years", { years: "5" }],
      ["thirty years", { years: "30" }],
      ["five percent down", { down: "5" }],
      ["high rent", { rent: "3000" }],
      ["no appreciation", { appr: "0" }],
      ["zero rate", { rate: "0" }],
      ["empty price", { price: "0" }]
    ],
    "dti-calculator.html": [
      ["defaults", {}],
      ["comfortable", { income: "8000", housing: "1600", debts: "200" }],
      ["within range", { income: "6000", housing: "1800", debts: "700" }],
      ["high", { income: "5000", housing: "1800", debts: "500" }],
      ["above limits", { income: "3000", housing: "1500", debts: "600" }],
      ["empty income", { income: "0" }]
    ],
    "home-affordability-calculator.html": [
      ["defaults", {}],
      ["twenty eight percent limit", { dti: "28" }],
      ["forty three percent limit", { dti: "43" }],
      ["no down payment", { down: "0" }],
      ["fifteen year term", { term: "15", rate: "5.75" }],
      ["zero rate", { rate: "0" }],
      ["debts eat the budget", { debts: "4000", income: "60000" }],
      ["empty income", { income: "0" }]
    ]
  };
  const cases = [];
  for (const [page, list] of Object.entries(byPage)) {
    for (const [name, inputs] of list) cases.push({ page, name, inputs: base(inputs) });
  }
  return cases;
}

/* -------------------------------- fixtures ------------------------------- */
const HEADER = {
  note:
    "Regression fixtures for CalculatorPro. Inputs are form values as typed; expected strings " +
    "are the rendered result with the clock frozen at 2026-12-06 and pages using their own en-US " +
    "formatters (window.CP.formatMoney is absent in the test DOM). A field that currently renders " +
    "NaN on degenerate zero inputs is stored as {\"nonEmpty\": true} instead of pinning the bad number. " +
    "Regenerate with: node tools/test-calculators.mjs --update"
};

const calcFile = "calculators.json";
const toolFile = "mortgage-tools.json";

function loadCases(file) {
  const p = path.join(FIXTURES, file);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")).cases : null;
}

function writeFixture(file, cases) {
  fs.mkdirSync(FIXTURES, { recursive: true });
  fs.writeFileSync(path.join(FIXTURES, file), JSON.stringify({ ...HEADER, cases }, null, 2) + "\n", "utf8");
}

let calcCases = loadCases(calcFile);
let toolCases = loadCases(toolFile);

if (UPDATE || !calcCases || !toolCases) {
  calcCases = buildCalcCases();
  toolCases = buildToolCases();
  /* Random output is stored as a shape; a current "$NaN" result on degenerate
     zero inputs is stored as "renders something" rather than blessed. */
  for (const c of calcCases) {
    const got = runCalcCase(c);
    c.expect = PATTERNS[c.calc]
      ? Object.fromEntries(Object.keys(got).map((k) => [k, { pattern: PATTERNS[c.calc][k] || ".*" }]))
      : Object.fromEntries(Object.entries(got).map(([k, v]) => [k, v.includes("NaN") ? { nonEmpty: true } : v]));
  }
  for (const c of toolCases) {
    const got = runToolCase(c);
    c.expect = Object.fromEntries(Object.entries(got).map(([k, v]) => [k, v.includes("NaN") ? { nonEmpty: true } : v]));
  }
  writeFixture(calcFile, calcCases);
  writeFixture(toolFile, toolCases);
  console.log(`Wrote ${calcCases.length} calculator cases and ${toolCases.length} mortgage-tool cases to tools/fixtures/`);
  process.exit(0);
}

/* --------------------------------- checks -------------------------------- */
const failures = [];
function check(label, expect, got) {
  for (const key of Object.keys(expect)) {
    const want = expect[key];
    const actual = got[key];
    const ok = want && typeof want === "object" && want.pattern
      ? new RegExp(want.pattern).test(actual)
      : want && typeof want === "object" && want.nonEmpty
      ? String(actual).length > 0
      : want === actual;
    if (!ok) failures.push({ label, field: key, expected: want, actual });
  }
}

/* Coverage: a new calculator or tool page must come with fixture cases. */
const covered = new Set(calcCases.map((c) => c.calc));
for (const key of calcKeys()) {
  if (!covered.has(key)) failures.push({ label: key, field: "coverage", expected: "a fixture case", actual: "none" });
}
const coveredPages = new Set(toolCases.map((c) => c.page));
for (const file of Object.keys(RESULT_IDS)) {
  if (file !== "calc.html" && !coveredPages.has(file)) {
    failures.push({ label: file, field: "coverage", expected: "a fixture case", actual: "none" });
  }
}

function runGuarded(label, run) {
  try {
    return run();
  } catch (e) {
    failures.push({ label, field: "threw", expected: "a rendered result", actual: String((e && e.message) || e) });
    return null;
  }
}

for (const c of calcCases) {
  const got = runGuarded(`calc ${c.calc} [${c.name}]`, () => runCalcCase(c));
  if (got) check(`calc ${c.calc} [${c.name}]`, c.expect || {}, got);
}
for (const c of toolCases) {
  const got = runGuarded(`${c.page} [${c.name}]`, () => runToolCase(c));
  if (got) check(`${c.page} [${c.name}]`, c.expect || {}, got);
}

const total = calcCases.length + toolCases.length;
if (failures.length) {
  console.error(`${failures.length} failing check(s) across ${total} cases:`);
  for (const f of failures) {
    console.error(`\nFAIL ${f.label} — ${f.field}`);
    console.error(`  expected: ${f.expected && f.expected.pattern ? "/" + f.expected.pattern + "/" : f.expected}`);
    console.error(`  actual:   ${f.actual}`);
  }
  process.exit(1);
}
console.log(
  `All ${total} cases passed (${calcCases.length} calculator cases over ${covered.size} calculators, ` +
    `${toolCases.length} mortgage-tool cases over ${coveredPages.size} pages).`
);
