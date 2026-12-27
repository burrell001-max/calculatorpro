// Independent worked-example tests for every calculator.
// Expected values were computed by hand or from the cited formula, not copied from the engine.
// Run: node tools/test-worked-examples.mjs
import path from "node:path";
import vm from "node:vm";
import { webcrypto } from "node:crypto";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const FROZEN_NOW = Date.UTC(2026, 11, 26, 12, 0, 0);
class TestDate extends Date {
  constructor(...args) { if (args.length) super(...args); else super(FROZEN_NOW); }
  static now() { return FROZEN_NOW; }
}
const Tfn = (s, a) => (typeof s !== "string" || !a || !a.length ? s : s.replace(/\{(\d)\}/g, (m, i) => (a[+i] != null ? a[+i] : m)));

function makeEl(id) {
  return {
    id, value: "", checked: false, textContent: "", innerHTML: "", className: "", style: {}, options: null, attrs: {}, handlers: {},
    setAttribute(k, v) { this.attrs[k] = String(v); }, getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }, removeAttribute(k) { delete this.attrs[k]; },
    addEventListener(type, fn) { (this.handlers[type] || (this.handlers[type] = [])).push(fn); }, removeEventListener() {}, appendChild() {}, focus() {}, reset() {},
    click() { const ev = { preventDefault() {}, type: "click" }; (this.handlers.click || []).forEach((fn) => fn(ev)); if (typeof this.onclick === "function") this.onclick(ev); },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: () => null, querySelectorAll: () => [],
    get outerHTML() { return this.innerHTML; }, set outerHTML(v) { this.innerHTML = String(v); }
  };
}
function makeDoc() {
  const els = new Map(); const listeners = {};
  return {
    title: "", documentElement: { lang: "en", className: "", getAttribute: (k) => (k === "lang" ? "en" : null), setAttribute() {}, classList: { add() {}, remove() {} } },
    body: { getAttribute: () => null, classList: { add() {}, remove() {} } },
    getElementById(id) { if (!els.has(id)) els.set(id, makeEl(id)); return els.get(id); },
    querySelector: () => null, querySelectorAll: () => [], createElement: () => makeEl(""), addEventListener(type, fn) { (listeners[type] || (listeners[type] = [])).push(fn); },
    _els: els, _listeners: listeners
  };
}
function parseFields(markup) {
  const fields = []; const re = /<(input|select)\b([^>]*)>/gi; let m;
  while ((m = re.exec(markup))) {
    const tag = m[1].toLowerCase(); const attrs = {};
    m[2].replace(/([a-zA-Z-]+)(?:\s*=\s*"([^"]*)")?/g, (all, k, v) => { attrs[k] = v === undefined ? "" : v; return all; });
    if (!attrs.id) continue;
    const field = { id: attrs.id, tag, type: attrs.type || (tag === "select" ? "select" : "text"), value: attrs.value || "", options: null, checked: attrs.checked !== undefined };
    if (tag === "select") {
      const rest = markup.slice(re.lastIndex); const end = rest.indexOf("</select>"); const inner = end >= 0 ? rest.slice(0, end) : "";
      field.options = []; let selected = null;
      inner.replace(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi, (all, a, label) => {
        const v = (a.match(/value="([^"]*)"/) || [])[1]; const val = v === undefined ? label.trim() : v;
        field.options.push(val); if (/\bselected\b/.test(a)) selected = val; return all;
      });
      if (selected !== null) field.value = selected; else if (!field.value && field.options.length) field.value = field.options[0];
    }
    fields.push(field);
  }
  return fields;
}
function seedMarkup(doc, markup) {
  for (const f of parseFields(markup)) {
    const el = doc.getElementById(f.id);
    if (f.tag === "select") { el.options = f.options; if (f.value) el.value = f.value; } else el.value = f.value;
    if (f.checked) el.checked = true;
  }
}
function runPage(page, search) {
  const doc = makeDoc(); seedMarkup(doc, page.body || "");
  const ctx = vm.createContext({
    console, Math, Date: TestDate, JSON, Intl, Number, String, Boolean, Array, Object, parseFloat, parseInt, isNaN, isFinite, encodeURIComponent, decodeURIComponent, URLSearchParams, RegExp, Error, TypeError, Promise, setTimeout, crypto: webcrypto,
    window: { CP: { T: Tfn }, addEventListener() {} }, document: doc,
    location: { search: search || "", pathname: "/" + page.file, href: "http://127.0.0.1/" + page.file }, navigator: { languages: ["en"], language: "en" }, localStorage: { getItem: () => null, setItem() {} }
  });
  vm.runInContext(page.script, ctx, { timeout: 20000 });
  // The first run() happens before this stub has created the panel inputs, so ignore its result/error;
  // the test sets the inputs and clicks Calculate afterwards.
  for (const fn of doc._listeners.DOMContentLoaded || []) { try { fn(); } catch (e) { doc._initialError = e; } }
  return doc;
}
const htmlText = (s) => String(s).replace(/>\s+</g, "><").trim();
const snap = (doc, ids) => Object.fromEntries(ids.map((id) => {
  const el = doc.getElementById(id); return [id, el.innerHTML ? htmlText(el.innerHTML) : String(el.textContent).replace(/\s+/g, " ").trim()];
}));
function applyInputs(doc, inputs) {
  for (const [id, v] of Object.entries(inputs || {})) {
    const el = doc.getElementById(id);
    if (typeof v === "boolean") el.checked = v; else el.value = String(v);
  }
}

const calcPage = (await import(pathToFileURL(path.join(ROOT, "content", "pages", "calc.mjs")).href)).default;
const TOOL_FILES = ["index.mjs", "extra-payment-calculator.mjs", "rent-vs-buy-calculator.mjs", "dti-calculator.mjs", "home-affordability-calculator.mjs", "bmi.mjs", "tip.mjs"];
const mods = {};
for (const f of TOOL_FILES) {
  const mod = (await import(pathToFileURL(path.join(ROOT, "content", "pages", f)).href)).default;
  mods[mod.file] = mod;
}
const RES = {
  "index.html": ["mp", "rows", "sum"], "extra-payment-calculator.html": ["out", "rs", "sched"],
  "rent-vs-buy-calculator.html": ["out", "rs", "sched"], "dti-calculator.html": ["out", "rs"],
  "home-affordability-calculator.html": ["out", "rs", "bands"], "bmi.html": ["out", "rng", "cat"], "tip.html": ["out", "rs"]
};
const TRIG = { "index.html": "calc", "extra-payment-calculator.html": "go", "rent-vs-buy-calculator.html": "go", "dti-calculator.html": "go", "home-affordability-calculator.html": "go", "bmi.html": "go", "tip.html": "go" };
function runCalc(key, inputs) {
  const doc = runPage(calcPage, "?c=" + key);
  seedMarkup(doc, doc.getElementById("panel").innerHTML);
  applyInputs(doc, inputs || {});
  doc.getElementById("go").click();
  return snap(doc, ["out", "rs", "tb"]);
}
function runTool(file, inputs) {
  const doc = runPage(mods[file], "");
  applyInputs(doc, inputs || {});
  doc.getElementById(TRIG[file]).click();
  return snap(doc, RES[file]);
}

const T = (name, key, inputs, expected) => ({ kind: "calc", name, key, inputs, expected });
const P = (name, file, inputs, expected) => ({ kind: "tool", name, file, inputs, expected });
const has = (...s) => s;

const cases = [
  // Money and loans
  T("Loan: $20,000 at 6.5% for 5 years", "loan", { a: 20000, r: 6.5, y: 5 }, {
    out: "Monthly Payment: $391.32",
    rs: '<tr><td>Total of 60 payments</td><td>$23,479.38</td></tr><tr><td>Total interest</td><td>$3,479.38</td></tr>'
  }),
  T("Amortization: $250,000 at 6.5% for 30 years", "amortization", { a: 250000, r: 6.5, y: 30 }, {
    out: "Monthly Payment: $1,580.17",
    rs: '<tr><td>Total of payments</td><td>$568,861.22</td></tr><tr><td>Total interest</td><td>$318,861.22</td></tr>',
    tb: has('<th>Year</th><th>Interest</th><th>Principal</th><th>Ending Balance</th>', '<tr><td>1</td><td>$16,168</td><td>$2,794</td><td>$247,206</td></tr>')
  }),
  T("Auto loan: $35,000, $5,000 down, 7% tax, 6.9%, 60 months", "auto", { p: 35000, d: 5000, tr: 0, s: 7, r: 6.9, n: 60 }, {
    out: "Monthly Payment: $641.02",
    rs: '<tr><td>Loan amount (with tax)</td><td>$32,450.00</td></tr><tr><td>Total of payments</td><td>$38,461.14</td></tr><tr><td>Total interest</td><td>$6,011.14</td></tr><tr><td>Total cost incl. down payment &amp; trade-in</td><td>$43,461.14</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">Sales tax is applied to the full price. Some states reduce tax for a trade-in.</td></tr>'
  }),
  T("Compound interest: $10,000 at 5% monthly for 10 years", "interest", { P: 10000, d: 0, r: 5, c: 12, y: 10 }, {
    out: "Ending Balance: $16,470.09",
    rs: '<tr><td>Total deposits</td><td>$10,000.00</td></tr><tr><td>Total interest earned</td><td>$6,470.09</td></tr>',
    tb: has('<th>Year</th><th>Deposited</th><th>Interest earned</th><th>Balance</th>', '<tr><td>1</td><td>$10,000</td><td>$512</td><td>$10,512</td></tr>')
  }),
  T("Payment: $15,000 at 6% paying $400 a month", "payment", { b: 15000, r: 6, p: 400 }, {
    out: "Time to pay off: 3 yr 6 mo",
    rs: '<tr><td>Number of payments</td><td>42</td></tr><tr><td>Total of payments</td><td>$16,652.64</td></tr><tr><td>Total interest</td><td>$1,652.64</td></tr>'
  }),
  T("Retirement: $50,000 saved, $800/month, 6.5%, 30 years", "retirement", { s: 50000, m: 800, r: 6.5, y: 30 }, {
    out: "Savings at retirement: $1,234,532",
    rs: '<tr><td>Years until retirement</td><td>30</td></tr><tr><td>Total you contribute</td><td>$338,000</td></tr><tr><td>Growth earned</td><td>$896,532</td></tr><tr><td>Income per year at 4% withdrawal</td><td>$49,381</td></tr><tr><td>Income per month</td><td>$4,115</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">Returns are not guaranteed and this ignores inflation, taxes and fees.</td></tr>'
  }),
  T("Investment: $10,000 plus $500/month at 7% for 20 years", "investment", { s: 10000, m: 500, r: 7, y: 20 }, {
    out: "Ending Balance: $300,850.72",
    rs: '<tr><td>Total contributed</td><td>$130,000.00</td></tr><tr><td>Total earnings</td><td>$170,850.72</td></tr>',
    tb: has('<th>Year</th><th>Contributed</th><th>Earnings</th><th>Balance</th>', '<tr><td>1</td><td>$16,000</td><td>$919</td><td>$16,919</td></tr>')
  }),
  T("Currency: 250 USD at a typed rate of 0.9 EUR per USD", "currency", { a: 250, f: "USD", t: "EUR", x: 0.9 }, {
    out: "Converted amount: 225 EUR",
    rs: '<tr><td>Rate</td><td>1 USD = 0.9 EUR</td></tr><tr><td>Reverse rate</td><td>1 EUR = 1.111111 USD</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">This site does not fetch live rates. Look up today\'s rate with your bank or a currency service and type it in.</td></tr>'
  }),
  T("Currency: no rate typed gives a clear error", "currency", {}, { out: "Enter the exchange rate you want to use.", rs: "" }),
  T("Inflation: $1,000 at 3% for 10 years", "inflation", { a: 1000, r: 3, y: 10 }, {
    out: "Cost in 10 years: $1,343.92",
    rs: '<tr><td>Today\'s $1,000 will buy only about</td><td>$744.09 worth of goods</td></tr><tr><td>Total price increase</td><td>34.4%</td></tr>'
  }),
  T("Income tax 2026: single, $85,000", "income", { s: "single", g: 85000, p: 0 }, {
    out: "Estimated federal tax: $9,870.00",
    rs: '<tr><td>Standard deduction</td><td>$16,100.00</td></tr><tr><td>Taxable income</td><td>$68,900.00</td></tr><tr><td>Marginal rate</td><td>22%</td></tr><tr><td>Effective rate (of income)</td><td>11.6%</td></tr><tr><td>Income after federal tax</td><td>$75,130.00</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">2026 federal brackets, single and married filing jointly only. Does not include Social Security, Medicare, state tax or credits. Not tax advice.</td></tr>'
  }),
  T("Income tax 2026: married filing jointly, $100,000 with $10,000 deductions", "income", { s: "j", g: 100000, p: 10000 }, {
    out: "Estimated federal tax: $6,440.00",
    rs: '<tr><td>Standard deduction</td><td>$32,200.00</td></tr><tr><td>Taxable income</td><td>$57,800.00</td></tr><tr><td>Marginal rate</td><td>12%</td></tr><tr><td>Effective rate (of income)</td><td>6.4%</td></tr><tr><td>Income after federal tax</td><td>$93,560.00</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">2026 federal brackets, single and married filing jointly only. Does not include Social Security, Medicare, state tax or credits. Not tax advice.</td></tr>'
  }),
  T("Salary: $25/hour, 40 hours a week, 52 weeks", "salary", { a: 25, p: 1, h: 40, w: 52 }, {
    out: "Annual salary: $52,000.00",
    rs: '<tr><td>Hourly</td><td>$25.00</td></tr><tr><td>Daily</td><td>$200.00</td></tr><tr><td>Weekly</td><td>$1,000.00</td></tr><tr><td>Bi-weekly</td><td>$2,000.00</td></tr><tr><td>Semi-monthly</td><td>$2,166.67</td></tr><tr><td>Monthly</td><td>$4,333.33</td></tr><tr><td>Quarterly</td><td>$13,000.00</td></tr><tr><td>Annual</td><td>$52,000.00</td></tr>'
  }),
  // Health and fitness
  T("Calories: 30-year-old male, 5'10\", 170 lb, lightly active", "calorie", { a: 30, sx: "m", ft: 5, in: 10, w: 170, act: 1.375 }, {
    out: "Maintain weight: 2389 cal/day",
    rs: '<tr><td>BMR (at rest)</td><td>1737 cal/day</td></tr><tr><td>Lose about 1 lb/week</td><td>1889 cal/day</td></tr><tr><td>Gain about 1 lb/week</td><td>2889 cal/day</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">Uses the Mifflin-St Jeor equation. Very low calorie plans should be supervised by a doctor.</td></tr>'
  }),
  T("BMR: 30-year-old male, 5'10\", 170 lb", "bmr", { a: 30, sx: "m", ft: 5, in: 10, w: 170 }, {
    out: "BMR: 1737 cal/day",
    rs: '<tr><td>Mifflin-St Jeor</td><td>1737 cal/day</td></tr><tr><td>Revised Harris-Benedict</td><td>1804 cal/day</td></tr>'
  }),
  T("Body fat: male, 5'10\", waist 34\", neck 15\", 170 lb", "bodyfat", { sx: "m", ft: 5, in: 10, w: 170, waist: 34, neck: 15, hip: 38 }, {
    out: "Body fat: 17.5%",
    rs: '<tr><td>Category</td><td>Fitness</td></tr><tr><td>Fat mass</td><td>29.8 lb</td></tr><tr><td>Lean mass</td><td>140.2 lb</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">Tape-measure estimates can be off by several points.</td></tr>'
  }),
  T("Macros: 2,200 calories, balanced 30/40/30", "macro", { k: 2200, p: "30,40,30" }, {
    out: "Daily calories: 2,200",
    rs: '<tr><td>Protein</td><td>165 g (30%)</td></tr><tr><td>Carbohydrates</td><td>220 g (40%)</td></tr><tr><td>Fat</td><td>73 g (30%)</td></tr>'
  }),
  T("Ideal weight: man, 5'8\"", "idealweight", { sx: "m", ft: 5, in: 8 }, {
    out: "Devine formula: 151 lb",
    rs: '<tr><td>Robinson formula</td><td>148 lb</td></tr><tr><td>Miller formula</td><td>149 lb</td></tr><tr><td>Hamwi formula</td><td>153 lb</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">Formulas assume heights of 5 ft or more. Healthy weight varies from person to person.</td></tr>'
  }),
  T("Pregnancy: LMP 1 Sep 2026, 28-day cycle, today 26 Dec 2026", "pregnancy", { l: "2026-09-01", cl: 28 }, {
    out: "Due date: Tuesday, June 8, 2027",
    rs: '<tr><td>Pregnant now</td><td>16 weeks, 4 days</td></tr><tr><td>Trimester</td><td>Second</td></tr><tr><td>Days until due date</td><td>164</td></tr>'
  }),
  T("Pregnancy: week 27 + 6 days is still second trimester", "pregnancy", { l: "2026-06-14", cl: 28 }, {
    out: "Due date: Sunday, March 21, 2027",
    rs: '<tr><td>Pregnant now</td><td>27 weeks, 6 days</td></tr><tr><td>Trimester</td><td>Second</td></tr><tr><td>Days until due date</td><td>85</td></tr>'
  }),
  T("Pregnancy: week 28 + 0 days starts third trimester", "pregnancy", { l: "2026-06-13", cl: 28 }, {
    out: "Due date: Saturday, March 20, 2027",
    rs: '<tr><td>Pregnant now</td><td>28 weeks, 0 days</td></tr><tr><td>Trimester</td><td>Third</td></tr><tr><td>Days until due date</td><td>84</td></tr>'
  }),
  T("Due date: conception 1 Sep 2026", "duedate", { c: "2026-09-01" }, {
    out: "Due date: Tuesday, May 25, 2027",
    rs: '<tr><td>Equivalent last period start</td><td>Tuesday, August 18, 2026</td></tr><tr><td>Pregnant now</td><td>18 weeks, 4 days</td></tr>'
  }),
  // Math and time
  T("Scientific: sqrt(16) + 2^3 × sin(30°)", "scientific", {}, { out: "Result: 8", rs: "" }),
  T("Fraction: 1/2 + 1/3", "fraction", { a: 1, b: 2, op: "+", c: 1, d: 3 }, {
    out: "Result: 5/6",
    rs: '<tr><td>Mixed number</td><td>5/6</td></tr><tr><td>Decimal</td><td>0.833333</td></tr>'
  }),
  T("Percentage: 20% of 150", "percentage", {}, { out: "Answer: 30", rs: "" }),
  T("Percentage: 30 is what percent of 150", "percentage", { m: 2, x: 30, y: 150 }, { out: "Answer: 20%", rs: "" }),
  T("Percentage: change from 120 to 150", "percentage", { m: 3, x: 120, y: 150 }, { out: "Change: 25%", rs: '<tr><td>Difference</td><td>30</td></tr>' }),
  T("Triangle: 3-4-5", "triangle", {}, {
    out: "Area: 6",
    rs: '<tr><td>Perimeter</td><td>12</td></tr><tr><td>Angle A</td><td>36.87°</td></tr><tr><td>Angle B</td><td>53.13°</td></tr><tr><td>Angle C</td><td>90.00°</td></tr><tr><td>Type</td><td>scalene, right</td></tr>'
  }),
  T("Volume: 3 × 4 × 5 box", "volume", { s: "box", a: 3, b: 4, c: 5 }, { out: "Volume: 60", rs: '<tr><td>Surface area</td><td>94</td></tr>' }),
  T("Standard deviation: 10,12,23,23,16,23,21,16", "stddev", {}, {
    out: "Sample standard deviation: 5.237229",
    rs: '<tr><td>Population standard deviation</td><td>4.89898</td></tr><tr><td>Count</td><td>8</td></tr><tr><td>Sum</td><td>144</td></tr><tr><td>Mean</td><td>18</td></tr><tr><td>Sample variance</td><td>27.428571</td></tr><tr><td>Population variance</td><td>24</td></tr>'
  }),
  T("Random number: five numbers from 1 to 100", "random", {}, {
    out: /^Numbers: [1-9]\d?(, [1-9]\d?){4}$/, rs: "",
    custom: (r) => r.out.replace("Numbers: ", "").split(", ").every((n) => +n >= 1 && +n <= 100)
  }),
  T("Age: born 15 Jun 1990, on 26 Dec 2026", "age", { b: "1990-06-15", t: "2026-12-26" }, {
    out: "Age: 36 years, 6 months, 11 days",
    rs: '<tr><td>Total days</td><td>13,343</td></tr><tr><td>Total months</td><td>438</td></tr><tr><td>Next birthday</td><td>171 days away (Tuesday, June 15, 2027)</td></tr>'
  }),
  T("Date: 31 Jan 2026 plus 1 month clamps to 28 Feb 2026", "datecalc", { s: "2026-01-31", o: 1, y: 0, m: 1, d: 0 }, {
    out: "Result: Saturday, February 28, 2026",
    rs: '<tr><td>Days from start</td><td>28</td></tr>'
  }),
  T("Time: 2:45:00 + 1:30:15", "timecalc", {}, {
    out: "Result (h:mm:ss): 4:15:15",
    rs: '<tr><td>Total seconds</td><td>15,315</td></tr><tr><td>Total minutes</td><td>255.25</td></tr><tr><td>Total hours</td><td>4.2542</td></tr>'
  }),
  T("Hours: 9:00 to 17:30 with 30-minute break", "hours", {}, {
    out: "Time worked: 8 hr 0 min",
    rs: '<tr><td>In decimal hours</td><td>8.00</td></tr>'
  }),
  T("GPA: A, B+, A, B over 3 credits each", "gpa", {}, {
    out: "GPA: 3.50",
    rs: '<tr><td>Total credits</td><td>12</td></tr><tr><td>Quality points</td><td>42.0</td></tr>'
  }),
  T("Grade: 85% so far at 20% weight, 87% on remaining, want 93%", "grade", {}, { out: "Score needed on final: 95.0%", rs: "" }),
  T("Height: boy, father 5'10\", mother 5'4\"", "height", {}, {
    out: "Predicted adult height: 5 ft 9.5 in",
    rs: '<tr><td>Likely range (±4 in)</td><td>5 ft 5.5 in to 6 ft 1.5 in</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">A rough estimate only. Many things affect growth.</td></tr>'
  }),
  T("Concrete: 10 ft × 10 ft × 4 in slab with 10% waste", "concrete", {}, {
    out: "Concrete needed: 1.36 cubic yards",
    rs: '<tr><td>Exact volume</td><td>1.23 cu yd (33.3 cu ft)</td></tr><tr><td>80 lb bags</td><td>62</td></tr><tr><td>60 lb bags</td><td>82</td></tr><tr><td colspan="2" style="font-size:13px;color:#666">Bag counts use about 0.6 cu ft per 80 lb bag and 0.45 cu ft per 60 lb bag.</td></tr>'
  }),
  T("Password: 16 characters by default", "password", {}, {
    out: /^Password: \S{16}$/, rs: has('<tr><td>Length</td><td>16 characters</td></tr>')
  }),
  // Mortgage tools and standalone calculators
  P("Mortgage: $400,000, 20% down, 6.5%, 30 years", "index.html", { price: 400000, down: 20, term: 30, rate: 6.5, tax: 1.2, ins: 1500, pmi: 0, hoa: 0, oth: 4000, extra: 0 }, {
    mp: "$2,022.62",
    rows: '<tr class="g"><td>Mortgage Payment</td><td>$2,022.62</td><td>$728,142.36</td></tr><tr><td>Property Tax</td><td>$400.00</td><td>$144,000.00</td></tr><tr><td>Home Insurance</td><td>$125.00</td><td>$45,000.00</td></tr><tr><td>PMI</td><td>$0.00</td><td>$0.00</td></tr><tr><td>HOA Fee</td><td>$0.00</td><td>$0.00</td></tr><tr><td>Other Costs</td><td>$333.33</td><td>$120,000.00</td></tr><tr class="g"><td>Total Out-of-Pocket</td><td>$2,880.95</td><td>$1,037,142.36</td></tr>',
    sum: '<tr><td>House Price</td><td>$400,000.00</td></tr><tr><td>Loan Amount</td><td>$320,000.00</td></tr><tr><td>Down Payment</td><td>$80,000.00</td></tr><tr><td>Total of 360 Mortgage Payments</td><td>$728,142.36</td></tr><tr><td>Total Interest</td><td>$408,142.36</td></tr><tr><td>Mortgage Payoff Date</td><td>December 2056</td></tr>'
  }),
  P("Extra payment: $320,000 at 6.5% for 30 years plus $200/month", "extra-payment-calculator.html", { loan: 320000, rate: 6.5, term: 30, extra: 200 }, {
    out: "New monthly payment: $2,222.62<small>Paid off in 23 years and 5 months</small>",
    rs: has('<td>Monthly payment without extra</td><td>$2,022.62</td>', '<td>Payoff time with extra payments</td><td>23 years and 5 months</td>', '<td>Payments saved</td><td>79</td>', '<td>Interest without extra payments</td><td>$408,142</td>', '<td>Interest with extra payments</td><td>$302,714</td>', '<td>Interest saved</td><td>$105,429</td>', '<td>Total paid with extra payments</td><td>$622,714</td>'),
    sched: has('<tr><td>1</td><td>$20,622</td><td>$6,050</td><td>$313,950</td></tr>', '<tr><td>2</td><td>$20,217</td><td>$6,455</td><td>$307,496</td></tr>')
  }),
  P("Rent vs buy: default scenario over 10 years", "rent-vs-buy-calculator.html", {}, {
    out: "Buying is cheaper by $110,961<small>Over 10 years</small>",
    rs: has('<td>Monthly cost of owning</td><td>$2,880.95</td>', '<td>Monthly rent in year one</td><td>$2,200.00</td>', '<td>Total cost of owning over the period</td><td>$425,714</td>', '<td>Total rent over the period</td><td>$302,646</td>', '<td>Net cost of buying after selling</td><td>$191,685</td>', '<td>Net cost of renting</td><td>$302,646</td>', '<td>Estimated home value at the end</td><td>$537,567</td>', '<td>Loan balance at the end</td><td>$271,284</td>', '<td>Equity if you sell</td><td>$234,029</td>'),
    sched: has('<tr><td>1</td><td>$34,571</td><td>$26,400</td><td>$43,715</td><td>$26,400</td></tr>', '<tr><td>2</td><td>$34,571</td><td>$27,192</td><td>$62,851</td><td>$53,592</td></tr>')
  }),
  P("DTI: $7,000 income, $1,900 housing, $450 debts", "dti-calculator.html", {}, {
    out: "Back-end ratio: 33.6%<small>Front-end ratio: 27.1% · Comfortable for most lenders</small>",
    rs: '<tr><td>Front-end ratio (housing only)</td><td>27.1%</td></tr><tr><td>Back-end ratio (all debt)</td><td>33.6%</td></tr><tr><td>Lender view</td><td>Comfortable for most lenders</td></tr><tr><td>Income left after housing and debts</td><td>$4,650</td></tr><tr><td>Housing allowed at a 28% front-end limit</td><td>$1,960</td></tr><tr><td>Total debt allowed at a 36% back-end limit</td><td>$2,520</td></tr><tr><td>Total debt allowed at a 43% back-end limit</td><td>$3,010</td></tr><tr><td>Total debt allowed at a 50% back-end limit</td><td>$3,500</td></tr>'
  }),
  P("Affordability: $120,000 income, $500 debts, $60,000 down, 6.5%, 36% DTI", "home-affordability-calculator.html", {}, {
    out: "You can afford about $458,187<small>At a 36% debt-to-income limit</small>",
    rs: '<tr><td>Maximum home price</td><td>$458,187</td></tr><tr><td>Loan amount</td><td>$398,187</td></tr><tr><td>Down payment</td><td>$60,000</td></tr><tr><td>Monthly principal and interest</td><td>$2,517</td></tr><tr><td>Property tax per month</td><td>$458</td></tr><tr><td>Home insurance per month</td><td>$125</td></tr><tr><td>HOA fee per month</td><td>$0</td></tr><tr><td>Total monthly housing payment</td><td>$3,100</td></tr><tr><td>Monthly payment allowed at this limit</td><td>$3,600</td></tr><tr><td>Income left after housing and debts</td><td>$6,400</td></tr>',
    bands: '<tr><td>28% of income</td><td>$348,908</td><td>$2,300</td></tr><tr><td>36% of income</td><td>$458,187</td><td>$3,100</td></tr><tr><td>43% of income</td><td>$553,807</td><td>$3,800</td></tr>'
  }),
  P("BMI: 5'10\", 160 lb", "bmi.html", { u: "us", h1: 5, h2: 10, w: 160 }, {
    out: "BMI = 23.0 kg/m² (Normal weight)",
    rng: has("Healthy weight for your height:", "<b>129", "174"),
    cat: '<tr><td>Underweight</td><td>Under 18.5</td></tr><tr class="hi"><td>Normal weight</td><td>18.5 – 24.9</td></tr><tr><td>Overweight</td><td>25 – 29.9</td></tr><tr><td>Obese</td><td>30 and over</td></tr>'
  }),
  P("Tip: $85.50 bill, 18% tip, split 2 ways", "tip.html", { b: 85.5, t: 18, p: 2 }, {
    out: "Total: $100.89",
    rs: '<tr><td>Tip amount</td><td>$15.39</td></tr><tr><td>Total with tip</td><td>$100.89</td></tr><tr><td>Tip per person</td><td>$7.70</td></tr><tr><td>Total per person</td><td>$50.45</td></tr>'
  })
];

let passed = 0, failed = 0;
for (const c of cases) {
  const actual = c.kind === "calc" ? runCalc(c.key, c.inputs) : runTool(c.file, c.inputs);
  for (const [id, exp] of Object.entries(c.expected)) {
    if (id === "custom") continue;
    const got = actual[id] ?? "";
    let ok;
    if (exp instanceof RegExp) ok = exp.test(got);
    else if (Array.isArray(exp)) ok = exp.every((part) => got.includes(part));
    else ok = got === exp;
    if (ok) { passed++; continue; }
    failed++;
    console.log(`FAIL ${c.name} [${id}]`);
    console.log(`  expected: ${exp instanceof RegExp ? exp : Array.isArray(exp) ? exp.join(" … ") : exp}`);
    console.log(`  actual:   ${String(got).slice(0, 700)}`);
  }
  if (typeof c.expected.custom === "function") {
    if (c.expected.custom(actual)) passed++;
    else { failed++; console.log(`FAIL ${c.name} [custom range check]`); }
  }
}
console.log(`\n${failed ? "FAILED" : "Passed"}: ${passed} checks passed, ${failed} failed, over ${cases.length} worked-example cases.`);
process.exit(failed ? 1 : 0);
