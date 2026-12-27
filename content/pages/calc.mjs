/* Calculator engine, shared by the dedicated pages the build generates
   (loan-calculator.html, gpa-calculator.html, ...) and by calc.html?c=<key>,
   which stays as the fallback for links already in the wild.

   Each dedicated page carries data-calc-key="<key>" on #app and its own title,
   description, H1 and canonical URL; the query string is only read when there
   is no data-calc, so old ?c= links keep working and point at the canonical
   page. Every user-visible string goes through T() so the language
   dictionaries in i18n/calc-<lang>.js can translate it; all formulas and
   calculator definitions are unchanged. */

export const ui = {
  "calc.title": "Calculator",
  "calc.banner": "Modify the values and click Calculate",
  "calc.note": "Estimates only. Not financial advice.",
  "calc.notFound": "Calculator not found",
  "calc.pick": "Pick a calculator from the list on the right."
};

const body = `<div class="cols">
  <main id="app">
    <h1 id="ttl" data-i18n="calc.title">Calculator</h1>
    <p id="desc"></p>
    <div class="banner" data-i18n="calc.banner">Modify the values and click Calculate</div>
    <div class="calc">
      <div class="panel" id="panel"></div>
      <div>
        <div class="pay" id="out"></div>
        <table class="cat"><tbody id="rs"></tbody></table>
      </div>
    </div>
    <div id="tb"></div>
    <p class="note" data-i18n="calc.note">Estimates only. Not financial advice.</p>
  </main>
  <aside class="side"><h3 id="sh"></h3><div id="side" class="sidelist"></div></aside>
</div>`;

const script = String.raw`document.addEventListener("DOMContentLoaded", function () {
  var $ = function (i) { return document.getElementById(i); };
  var T = function (s, a) { return window.CP ? window.CP.T(s, a) : s; };
  /* key -> dedicated page, filled in by tools/build.mjs. */
  var SLUGS = /*SLUGS*/{};
  var LOCS = { en: "en-US", es: "es-ES", fr: "fr-FR", de: "de-DE", pt: "pt-BR", ar: "ar-EG" };
  var LOC = LOCS[(document.documentElement.getAttribute("lang") || "en").slice(0, 2)] || "en-US";
  var fmtN = function (x, opts) { return window.CP && window.CP.formatNumber ? window.CP.formatNumber(x, opts) : Number(x).toLocaleString("en-US", opts || {}); };
  var num0 = function (x) { return fmtN(x, { maximumFractionDigits: 0 }); };
  var num2 = function (x) { return fmtN(x, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var num4 = function (x) { return fmtN(x, { maximumFractionDigits: 4 }); };
  var pct = function (x, d) { var p = d === undefined ? 1 : d; return fmtN(x, { maximumFractionDigits: p }) + "%"; };
  var pctNum = function (x) { return fmtN(x, { maximumFractionDigits: 10 }) + "%"; };
  var show = function (v) { return typeof v === "number" ? fmtN(v, { maximumFractionDigits: 6 }) : v; };
  var m = function (x) { return window.CP && window.CP.formatMoney ? window.CP.formatMoney(x, 2) : (x < 0 ? "-" : "") + "$" + Math.abs(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var m0 = function (x) { return window.CP && window.CP.formatMoney ? window.CP.formatMoney(x, 0) : "$" + Math.round(x).toLocaleString("en-US"); };
  /* A zero term divides by zero (1 - (1+r)^-0 = 0), so it returns 0 instead of
     Infinity/NaN; the calculators that take a term report the missing term
     before they get here. */
  var pmt = function (L, r, n) { if (!(n > 0)) return 0; return r ? L * r / (1 - Math.pow(1 + r, -n)) : L / n; };
  var fv = function (P, d, i, n) { return P * Math.pow(1 + i, n) + (i ? d * (Math.pow(1 + i, n) - 1) / i : d * n); };
  var yrs = function (n) { var y = Math.floor(n / 12), mo = Math.round(n - y * 12); return T("{0} yr {1} mo", [y, mo]); };
  function amort(L, i, n, p) { var b = L, rows = [], yi = 0, yp = 0; for (var k = 1; k <= n && b > .005; k++) { var it = b * i, pr = Math.min(b, p - it); b -= pr; yi += it; yp += pr; if (k % 12 === 0 || k === n || b <= .005) { rows.push([Math.ceil(k / 12), m0(yi), m0(yp), m0(Math.max(0, b))]); yi = yp = 0; } } return rows; }
  var AH = [T("Year"), T("Interest"), T("Principal"), T("Ending Balance")];
  var CAL = function (a, b, c) { var o = { t: a, d: b }; for (var k in c) { if (Object.prototype.hasOwnProperty.call(c, k)) o[k] = c[k]; } return o; };
  var D = {
    loan: CAL(T("Loan Calculator"), T("Estimate the monthly payment, total cost and interest for a fixed-rate loan."), {
      f: [["a", T("Loan amount"), 20000, "$"], ["r", T("Interest rate"), 6.5, "%"], ["y", T("Loan term"), 5, T("years")]],
      run: function (v) { var n = v.y * 12; if (!(n > 0)) return { err: T("Enter a loan term greater than zero.") }; var p = pmt(v.a, v.r / 1200, n); return { main: [T("Monthly Payment"), m(p)], rows: [[T("Total of {0} payments", [n]), m(p * n)], [T("Total interest"), m(p * n - v.a)]] }; }
    }),
    amortization: CAL(T("Amortization Calculator"), T("See how each loan payment splits between interest and principal, year by year."), {
      f: [["a", T("Loan amount"), 250000, "$"], ["r", T("Interest rate"), 6.5, "%"], ["y", T("Loan term"), 30, T("years")]],
      run: function (v) { var n = Math.round(v.y * 12); if (!(n > 0)) return { err: T("Enter a loan term greater than zero.") }; var p = pmt(v.a, v.r / 1200, n); return { main: [T("Monthly Payment"), m(p)], rows: [[T("Total of payments"), m(p * n)], [T("Total interest"), m(p * n - v.a)]], table: { h: AH, r: amort(v.a, v.r / 1200, n, p) } }; }
    }),
    auto: CAL(T("Auto Loan Calculator"), T("Estimate a monthly car payment after sales tax, down payment and trade-in."), {
      f: [["p", T("Vehicle price"), 35000, "$"], ["d", T("Down payment"), 5000, "$"], ["tr", T("Trade-in value"), 0, "$"], ["s", T("Sales tax"), 7, "%"], ["r", T("Interest rate"), 6.9, "%"], ["n", T("Loan term"), 60, T("months")]],
      run: function (v) { var L = Math.max(0, v.p * (1 + v.s / 100) - v.d - v.tr); if (!(v.n > 0)) return { err: T("Enter a loan term greater than zero.") }; var p = pmt(L, v.r / 1200, v.n); return { main: [T("Monthly Payment"), m(p)], rows: [[T("Loan amount (with tax)"), m(L)], [T("Total of payments"), m(p * v.n)], [T("Total interest"), m(p * v.n - L)], [T("Total cost incl. down payment & trade-in"), m(p * v.n + v.d + v.tr)]], note: T("Sales tax is applied to the full price. Some states reduce tax for a trade-in.") }; }
    }),
    interest: CAL(T("Interest Calculator"), T("Find out how a balance grows with compound interest and regular deposits."), {
      f: [["P", T("Starting balance"), 10000, "$"], ["r", T("Interest rate"), 5, "%"], ["y", T("Time"), 10, T("years")], ["c", T("Compounding"), 12, "sel", [[365, T("Daily")], [12, T("Monthly")], [4, T("Quarterly")], [1, T("Annually")]]], ["d", T("Monthly deposit"), 0, "$"]],
      run: function (v) { var i = Math.pow(1 + v.r / 100 / v.c, v.c / 12) - 1, n = v.y * 12, B = function (k) { return fv(v.P, v.d, i, k); }, rows = []; for (var y = 1; y <= Math.ceil(v.y); y++) { var k = Math.min(y * 12, n); rows.push([y, m0(v.P + v.d * k), m0(B(k) - v.P - v.d * k), m0(B(k))]); } return { main: [T("Ending Balance"), m(B(n))], rows: [[T("Total deposits"), m(v.P + v.d * n)], [T("Total interest earned"), m(B(n) - v.P - v.d * n)]], table: { h: [T("Year"), T("Deposited"), T("Interest earned"), T("Balance")], r: rows } }; }
    }),
    payment: CAL(T("Payment Calculator"), T("See how long it takes to pay off a balance with a fixed monthly payment."), {
      f: [["a", T("Loan balance"), 15000, "$"], ["r", T("Interest rate"), 6, "%"], ["p", T("Monthly payment"), 400, "$"]],
      run: function (v) { var i = v.r / 1200; if (v.p <= v.a * i || v.p <= 0) return { err: T("The payment must be larger than the monthly interest ({0}).", [m(v.a * i)]) }; var n = i ? -Math.log(1 - i * v.a / v.p) / Math.log(1 + i) : v.a / v.p, N = Math.ceil(n); return { main: [T("Time to pay off"), yrs(N)], rows: [[T("Number of payments"), N], [T("Total of payments"), m(v.p * n)], [T("Total interest"), m(v.p * n - v.a)]] }; }
    }),
    retirement: CAL(T("Retirement Calculator"), T("Project your savings at retirement and a rough income from them."), {
      f: [["a", T("Current age"), 35, T("years")], ["ra", T("Retirement age"), 65, T("years")], ["s", T("Current savings"), 50000, "$"], ["d", T("Monthly contribution"), 800, "$"], ["r", T("Annual return"), 6.5, "%"], ["w", T("Withdrawal rate"), 4, "%"]],
      run: function (v) { var n = (v.ra - v.a) * 12; if (n <= 0) return { err: T("Retirement age must be higher than your current age.") }; var B = fv(v.s, v.d, v.r / 1200, n), inc = B * v.w / 100; return { main: [T("Savings at retirement"), m0(B)], rows: [[T("Years until retirement"), v.ra - v.a], [T("Total you contribute"), m0(v.s + v.d * n)], [T("Growth earned"), m0(B - v.s - v.d * n)], [T("Income per year at {0}% withdrawal", [v.w]), m0(inc)], [T("Income per month"), m0(inc / 12)]], note: T("Returns are not guaranteed and this ignores inflation, taxes and fees.") }; }
    }),
    investment: CAL(T("Investment Calculator"), T("Project the growth of an investment with monthly contributions that can rise each year."), {
      f: [["P", T("Starting amount"), 10000, "$"], ["d", T("Monthly contribution"), 500, "$"], ["g", T("Yearly contribution increase"), 0, "%"], ["r", T("Annual return"), 7, "%"], ["y", T("Time"), 20, T("years")]],
      run: function (v) { var i = v.r / 1200, b = v.P, c = v.P, rows = []; for (var k = 0; k < v.y * 12; k++) { b = b * (1 + i) + v.d * Math.pow(1 + v.g / 100, Math.floor(k / 12)); c += v.d * Math.pow(1 + v.g / 100, Math.floor(k / 12)); if ((k + 1) % 12 === 0 || k === v.y * 12 - 1) rows.push([Math.ceil((k + 1) / 12), m0(c), m0(b - c), m0(b)]); } return { main: [T("Ending Balance"), m(b)], rows: [[T("Total contributed"), m(c)], [T("Total earnings"), m(b - c)]], table: { h: [T("Year"), T("Contributed"), T("Earnings"), T("Balance")], r: rows } }; }
    }),
    currency: CAL(T("Currency Calculator"), T("Convert an amount using an exchange rate you enter."), {
      f: [["a", T("Amount"), 100, ""], ["f", T("From (code)"), "USD", "txt"], ["t", T("To (code)"), "EUR", "txt"], ["x", T("Exchange rate (1 from = ? to)"), "", ""]],
      run: function (v) { if (!(v.x > 0)) return { err: T("Enter the exchange rate you want to use.") }; var conv = v.a * v.x === 0 ? "0" : num4(v.a * v.x) + " " + v.t.toUpperCase(); return { main: [T("Converted amount"), conv], rows: [[T("Rate"), "1 " + v.f.toUpperCase() + " = " + v.x + " " + v.t.toUpperCase()], [T("Reverse rate"), "1 " + v.t.toUpperCase() + " = " + (v.x ? fmtN(1 / v.x, { maximumFractionDigits: 6 }) : 0) + " " + v.f.toUpperCase()]], note: T("This site does not fetch live rates. Look up today's rate with your bank or a currency service and type it in.") }; }
    }),
    inflation: CAL(T("Inflation Calculator"), T("See how rising prices change what money can buy over time."), {
      f: [["a", T("Amount"), 1000, "$"], ["r", T("Average yearly inflation"), 3, "%"], ["y", T("Years"), 10, T("years")]],
      run: function (v) { var k = Math.pow(1 + v.r / 100, v.y); return { main: [T("Cost in {0} years", [v.y]), m(v.a * k)], rows: [[T("Today's {0} will buy only about", [m0(v.a)]), T("{0} worth of goods", [m(v.a / k)])], [T("Total price increase"), pct((k - 1) * 100)]] }; }
    }),
    income: CAL(T("Income Tax Calculator"), T("Estimate U.S. federal income tax for 2026 using the standard deduction."), {
      f: [["s", T("Filing status"), "s", "sel", [["s", T("Single")], ["j", T("Married filing jointly")]]], ["g", T("Yearly income"), 85000, "$"], ["p", T("Pre-tax deductions (401k etc.)"), 0, "$"]],
      run: function (v) { var J = v.s == "j", sd = J ? 32200 : 16100, br = J ? [24800, 100800, 211400, 403550, 512450, 768700] : [12400, 50400, 105700, 201775, 256225, 640600], rt = [.1, .12, .22, .24, .32, .35, .37], ti = Math.max(0, v.g - v.p - sd); var tax = 0, lo = 0, mg = .1; br.concat([1e12]).forEach(function (hi, k) { if (ti > lo) { tax += (Math.min(ti, hi) - lo) * rt[k]; mg = rt[k]; } lo = hi; }); return { main: [T("Estimated federal tax"), m(tax)], rows: [[T("Standard deduction"), m(sd)], [T("Taxable income"), m(ti)], [T("Marginal rate"), pct(mg * 100)], [T("Effective rate (of income)"), pct(v.g ? tax / v.g * 100 : 0)], [T("Income after federal tax"), m(v.g - tax)]], note: T("2026 federal brackets, single and married filing jointly only. Does not include Social Security, Medicare, state tax or credits. Not tax advice.") }; }
    }),
    salary: CAL(T("Salary Calculator"), T("Convert pay between hourly, weekly, monthly and yearly amounts."), {
      f: [["a", T("Pay amount"), 25, "$"], ["p", T("Pay period"), 1, "sel", [[1, T("Hourly")], [2, T("Weekly")], [3, T("Bi-weekly")], [4, T("Monthly")], [5, T("Annual")]]], ["h", T("Hours per week"), 40, ""], ["w", T("Weeks per year"), 52, ""]],
      run: function (v) { var hw = v.h, w = v.w; if (!(hw > 0 && w > 0)) return { err: T("Enter hours per week and weeks per year greater than zero.") }; var A = [0, v.a * hw * w, v.a * w, v.a * w / 2, v.a * 12, v.a][v.p], o = [[T("Hourly"), A / (hw * w)], [T("Daily"), A / (w * 5)], [T("Weekly"), A / w], [T("Bi-weekly"), A / (w / 2)], [T("Semi-monthly"), A / 24], [T("Monthly"), A / 12], [T("Quarterly"), A / 4], [T("Annual"), A]]; return { main: [T("Annual salary"), m(A)], rows: o.map(function (x) { return [x[0], m(x[1])]; }) }; }
    })
  };
  var GR = [["4", "A (4.0)"], ["3.7", "A- (3.7)"], ["3.3", "B+ (3.3)"], ["3", "B (3.0)"], ["2.7", "B- (2.7)"], ["2.3", "C+ (2.3)"], ["2", "C (2.0)"], ["1.7", "C- (1.7)"], ["1", "D (1.0)"], ["0", "F (0)"]];
  var SX = ["sx", T("Sex"), "m", "sel", [["m", T("Male")], ["f", T("Female")]]];
  var YN = [[1, T("Yes")], [0, T("No")]];
  var kg = function (l) { return l * 0.45359237; };
  var cmv = function (i) { return i * 2.54; };
  var lb = function (k) { return Math.round(k / 0.45359237); };
  var z = function (n) { return String(n).padStart(2, "0"); };
  var ds = function (d) { return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); };
  var dm = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return ds(d); };
  var pd = function (s) { var p = String(s).split("-").map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1); };
  var fd = function (d) { return d.toLocaleDateString(LOC, { weekday: "long", year: "numeric", month: "long", day: "numeric" }); };
  var addD = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : Math.abs(a); };
  var ftin = function (i) { var ft = Math.floor(i / 12), inch = (i % 12).toFixed(1).replace(".0", ""); return T("{0} ft {1} in", [ft, inch]); };
  var bmr = function (v) { return 10 * kg(v.w) + 6.25 * cmv(v.h) - 5 * v.a + (v.sx == "m" ? 5 : -161); };
  var CF = [["a", T("Age"), 30, T("years")], SX, ["h", T("Height"), 70, T("inches")], ["w", T("Weight"), 170, T("pounds")]];
  function sci(e, deg) {
    if (!/^[0-9a-z+\-*/().,\s^π%]*$/i.test(e)) throw 0;
    var ok = "sin cos tan asin acos atan sqrt log ln exp abs pi e floor ceil round".split(" ");
    (e.match(/[a-z]+/gi) || []).forEach(function (w) { if (ok.indexOf(w.toLowerCase()) === -1) throw 0; });
    var k = deg ? Math.PI / 180 : 1;
    var F = {
      sin: function (x) { return Math.sin(x * k); }, cos: function (x) { return Math.cos(x * k); }, tan: function (x) { return Math.tan(x * k); },
      asin: function (x) { return Math.asin(x) / k; }, acos: function (x) { return Math.acos(x) / k; }, atan: function (x) { return Math.atan(x) / k; },
      sqrt: Math.sqrt, log: Math.log10, ln: Math.log, exp: Math.exp, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round
    };
    return Function("F", "pi", "e", '"use strict";const{' + Object.keys(F).join(",") + "}=F;return (" + e.replace(/π/g, "pi").replace(/\^/g, "**").replace(/%/g, "/100") + ")")(F, Math.PI, Math.E);
  }
  var rnd = function (n) { return crypto.getRandomValues(new Uint32Array(1))[0] % n; };
  Object.assign(D, {
    calorie: CAL(T("Calorie Calculator"), T("Estimate how many calories you burn each day and what to eat to lose or gain weight."), {
      c: "fit",
      f: CF.concat([["act", T("Activity level"), 1.375, "sel", [[1.2, T("Sedentary")], [1.375, T("Light (1-3 days/week)")], [1.55, T("Moderate (3-5 days)")], [1.725, T("Very active (6-7 days)")], [1.9, T("Extra active")]]]]),
      run: function (v) { var t = bmr(v) * v.act; return { main: [T("Maintain weight"), T("{0} cal/day", [Math.round(t)])], rows: [[T("BMR (at rest)"), T("{0} cal/day", [Math.round(bmr(v))])], [T("Lose about 1 lb/week"), T("{0} cal/day", [Math.round(t - 500)])], [T("Gain about 1 lb/week"), T("{0} cal/day", [Math.round(t + 500)])]], note: T("Uses the Mifflin-St Jeor equation. Very low calorie plans should be supervised by a doctor.") }; }
    }),
    bmr: CAL(T("BMR Calculator"), T("Calculate the calories your body burns at rest."), {
      c: "fit", f: CF,
      run: function (v) { var k = kg(v.w), c = cmv(v.h), hb = v.sx == "m" ? 88.362 + 13.397 * k + 4.799 * c - 5.677 * v.a : 447.593 + 9.247 * k + 3.098 * c - 4.33 * v.a; return { main: [T("BMR"), T("{0} cal/day", [Math.round(bmr(v))])], rows: [[T("Mifflin-St Jeor"), T("{0} cal/day", [Math.round(bmr(v))])], [T("Revised Harris-Benedict"), T("{0} cal/day", [Math.round(hb)])]] }; }
    }),
    bodyfat: CAL(T("Body Fat Calculator"), T("Estimate body fat percentage with the U.S. Navy tape-measure method."), {
      c: "fit",
      f: [SX, ["h", T("Height"), 70, T("inches")], ["n", T("Neck"), 15, T("inches")], ["wa", T("Waist (at navel)"), 34, T("inches")], ["hp", T("Hip (women only)"), 38, T("inches")], ["w", T("Weight"), 170, T("pounds")]],
      run: function (v) {
        var M = v.sx == "m", x = M ? v.wa - v.n : v.wa + v.hp - v.n;
        if (x <= 0 || v.h <= 0) return { err: T("Check your measurements. Waist must be larger than neck.") };
        var L = Math.log10, bf = M ? 86.01 * L(v.wa - v.n) - 70.041 * L(v.h) + 36.76 : 163.205 * L(x) - 97.684 * L(v.h) - 78.387;
        var Tb = M ? [[6, T("Essential fat")], [14, T("Athlete")], [18, T("Fitness")], [25, T("Average")], [999, T("Obese")]] : [[14, T("Essential fat")], [21, T("Athlete")], [25, T("Fitness")], [32, T("Average")], [999, T("Obese")]];
        var cat = Tb.filter(function (t) { return bf < t[0]; })[0][1], fm = v.w * bf / 100;
        return { main: [T("Body fat"), pct(bf)], rows: [[T("Category"), cat], [T("Fat mass"), T("{0} lb", [fm.toFixed(1)])], [T("Lean mass"), T("{0} lb", [(v.w - fm).toFixed(1)])]], note: T("Tape-measure estimates can be off by several points.") };
      }
    }),
    macro: CAL(T("Macro Calculator"), T("Split your daily calories into protein, carbs and fat."), {
      c: "fit",
      f: [["k", T("Daily calories"), 2200, T("cal")], ["p", T("Plan"), "30,40,30", "sel", [["30,40,30", T("Balanced (30P/40C/30F)")], ["40,30,30", T("High protein (40P/30C/30F)")], ["35,25,40", T("Lower carb (35P/25C/40F)")], ["25,5,70", T("Keto (25P/5C/70F)")]]]],
      run: function (v) { var p = v.p.split(",").map(Number), k = v.k; return { main: [T("Daily calories"), Math.round(k)], rows: [[T("Protein"), T("{0} g ({1}%)", [Math.round(k * p[0] / 400), p[0]])], [T("Carbohydrates"), T("{0} g ({1}%)", [Math.round(k * p[1] / 400), p[1]])], [T("Fat"), T("{0} g ({1}%)", [Math.round(k * p[2] / 900), p[2]])]] }; }
    }),
    idealweight: CAL(T("Ideal Weight Calculator"), T("Compare four common formulas for an ideal body weight."), {
      c: "fit",
      f: [SX, ["h", T("Height"), 68, T("inches")]],
      run: function (v) { var o = Math.max(0, v.h - 60), M = v.sx == "m", R = [[T("Devine"), (M ? 50 : 45.5) + 2.3 * o], [T("Robinson"), M ? 52 + 1.9 * o : 49 + 1.7 * o], [T("Miller"), M ? 56.2 + 1.41 * o : 53.1 + 1.36 * o], [T("Hamwi"), M ? 48 + 2.7 * o : 45.5 + 2.2 * o]]; return { main: [T("Devine formula"), T("{0} lb", [lb(R[0][1])])], rows: R.slice(1).map(function (r) { return [T("{0} formula", [r[0]]), T("{0} lb", [lb(r[1])])]; }), note: T("Formulas assume heights of 5 ft or more. Healthy weight varies from person to person.") }; }
    }),
    pregnancy: CAL(T("Pregnancy Calculator"), T("Find your due date and how far along you are from the first day of your last period."), {
      c: "fit",
      f: [["l", T("First day of last period"), dm(-70), "date"], ["cl", T("Cycle length"), 28, T("days")]],
      run: function (v) {
        var L = pd(v.l), due = addD(L, 280 + (v.cl - 28)), d = Math.round((pd(dm(0)) - L) / 864e5);
        if (d < 0 || d > 300) return { main: [T("Due date"), fd(due)], rows: [], note: T("Choose a period start date within the last 10 months to see your progress.") };
        var tri = [T("First"), T("Second"), T("Third")][Math.floor(d / 7) < 13 ? 0 : Math.floor(d / 7) < 28 ? 1 : 2];
        return { main: [T("Due date"), fd(due)], rows: [[T("Pregnant now"), T("{0} weeks, {1} days", [Math.floor(d / 7), d % 7])], [T("Trimester"), tri], [T("Days until due date"), Math.max(0, Math.round((due - pd(dm(0))) / 864e5))]] };
      }
    }),
    duedate: CAL(T("Due Date Calculator"), T("Estimate a due date from a conception date."), {
      c: "fit",
      f: [["c", T("Conception date"), dm(-56), "date"]],
      run: function (v) { var C = pd(v.c), due = addD(C, 266), d = Math.round((pd(dm(0)) - addD(C, -14)) / 864e5); return { main: [T("Due date"), fd(due)], rows: [[T("Equivalent last period start"), fd(addD(C, -14))], [T("Pregnant now"), d >= 0 && d <= 300 ? T("{0} weeks, {1} days", [Math.floor(d / 7), d % 7]) : T("n/a")]] }; }
    }),
    scientific: CAL(T("Scientific Calculator"), T("Type an expression. Supports + - * / ^ ( ) and sin, cos, tan, asin, acos, atan, sqrt, log, ln, exp, abs, pi, e."), {
      c: "math",
      f: [["e", T("Expression"), "sqrt(16)+2^3*sin(30)", "txt"], ["g", T("Angles"), "1", "sel", [[1, T("Degrees")], [0, T("Radians")]]]],
      run: function (v) { try { var r = sci(v.e, +v.g); if (typeof r != "number") throw 0; return { main: [T("Result"), parseFloat(r.toPrecision(12))], rows: [] }; } catch (x) { return { err: T("Could not read that expression. Check the brackets and function names.") }; } }
    }),
    fraction: CAL(T("Fraction Calculator"), T("Add, subtract, multiply or divide two fractions."), {
      c: "math",
      f: [["n1", T("First numerator"), 1, "", 1], ["d1", T("First denominator"), 2, "", 1], ["op", T("Operation"), "+", "sel", [["+", T("Add (+)")], ["-", T("Subtract (-)")], ["*", T("Multiply (×)")], ["/", T("Divide (÷)")]]], ["n2", T("Second numerator"), 1, "", 1], ["d2", T("Second denominator"), 3, "", 1]],
      run: function (v) {
        if (!v.d1 || !v.d2) return { err: T("Denominators cannot be zero.") };
        var n, d, n1 = v.n1, d1 = v.d1, n2 = v.n2, d2 = v.d2, op = v.op;
        if (op == "+") { n = n1 * d2 + n2 * d1; d = d1 * d2; } else if (op == "-") { n = n1 * d2 - n2 * d1; d = d1 * d2; } else if (op == "*") { n = n1 * n2; d = d1 * d2; } else { if (!n2) return { err: T("Cannot divide by zero.") }; n = n1 * d2; d = d1 * n2; }
        var g = gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; }
        var w = Math.trunc(n / d), r = Math.abs(n % d);
        return { main: [T("Result"), d == 1 ? n : n + "/" + d], rows: [[T("Mixed number"), r && w ? w + " " + r + "/" + d : r ? n + "/" + d : w], [T("Decimal"), parseFloat((n / d).toPrecision(10))]] };
      }
    }),
    percentage: CAL(T("Percentage Calculator"), T("Three common percentage questions in one place."), {
      c: "math",
      f: [["m", T("Question"), 1, "sel", [[1, T("What is X% of Y?")], [2, T("X is what % of Y?")], [3, T("% change from X to Y")]]], ["x", T("X"), 20, "", 1], ["y", T("Y"), 150, "", 1]],
      run: function (v) {
        if (v.m == 1) return { main: [T("Answer"), parseFloat((v.x / 100 * v.y).toPrecision(10))], rows: [] };
        if (v.m == 2) return v.y ? { main: [T("Answer"), pctNum(parseFloat((v.x / v.y * 100).toPrecision(10)))], rows: [] } : { err: T("Y cannot be zero.") };
        return v.x ? { main: [T("Change"), pctNum(parseFloat(((v.y - v.x) / Math.abs(v.x) * 100).toPrecision(10)))], rows: [[T("Difference"), parseFloat((v.y - v.x).toPrecision(10))]] } : { err: T("X cannot be zero.") };
      }
    }),
    triangle: CAL(T("Triangle Calculator"), T("Enter three side lengths to find the area, perimeter, angles and type."), {
      c: "math",
      f: [["a", T("Side a"), 3, ""], ["b", T("Side b"), 4, ""], ["c", T("Side c"), 5, ""]],
      run: function (v) {
        var a = v.a, b = v.b, c = v.c;
        if (!(a > 0 && b > 0 && c > 0) || a + b <= c || a + c <= b || b + c <= a) return { err: T("These sides cannot form a triangle.") };
        var s = (a + b + c) / 2, A = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        var ang = function (x, y, w) { return Math.acos((y * y + w * w - x * x) / (2 * y * w)) * 180 / Math.PI; };
        var X = ang(a, b, c), Y = ang(b, a, c), Q = ang(c, a, b), S = [a, b, c].sort(function (p, q) { return p - q; });
        var kind = Math.abs(S[0] * S[0] + S[1] * S[1] - S[2] * S[2]) < 1e-9 ? T("right") : S[0] * S[0] + S[1] * S[1] > S[2] * S[2] ? T("acute") : T("obtuse");
        var shape = a == b && b == c ? T("equilateral") : a == b || b == c || a == c ? T("isosceles") : T("scalene");
        return { main: [T("Area"), parseFloat(A.toPrecision(10))], rows: [[T("Perimeter"), parseFloat((2 * s).toPrecision(10))], [T("Angle A"), num2(X) + "°"], [T("Angle B"), num2(Y) + "°"], [T("Angle C"), num2(Q) + "°"], [T("Type"), T("{0}, {1}", [shape, kind])]] };
      }
    }),
    volume: CAL(T("Volume Calculator"), T("Volume and surface area of common shapes. Cube uses Dimension 1; sphere uses radius (1); cylinder and cone use radius (1) and height (2); box uses all three."), {
      c: "math",
      f: [["s", T("Shape"), "box", "sel", [["cube", T("Cube")], ["box", T("Box")], ["sphere", T("Sphere")], ["cyl", T("Cylinder")], ["cone", T("Cone")]]], ["a", T("Dimension 1"), 3, ""], ["b", T("Dimension 2"), 4, ""], ["c", T("Dimension 3"), 5, ""]],
      run: function (v) {
        var a = v.a, b = v.b, c = v.c, P = Math.PI;
        var R = { cube: [a * a * a, 6 * a * a], box: [a * b * c, 2 * (a * b + b * c + a * c)], sphere: [4 / 3 * P * a * a * a, 4 * P * a * a], cyl: [P * a * a * b, 2 * P * a * (a + b)], cone: [P * a * a * b / 3, P * a * (a + Math.sqrt(a * a + b * b))] }[v.s];
        return { main: [T("Volume"), parseFloat(R[0].toPrecision(10))], rows: [[T("Surface area"), parseFloat(R[1].toPrecision(10))]] };
      }
    }),
    stddev: CAL(T("Standard Deviation Calculator"), T("Enter numbers separated by commas or spaces."), {
      c: "math",
      f: [["l", T("Numbers"), "10, 12, 23, 23, 16, 23, 21, 16", "txt"]],
      run: function (v) {
        var x = v.l.split(/[\s,;]+/).filter(Boolean).map(Number).filter(isFinite), n = x.length;
        if (n < 2) return { err: T("Enter at least two numbers.") };
        var s = x.reduce(function (p, q) { return p + q; }, 0), mu = s / n, ss = x.reduce(function (p, q) { return p + (q - mu) * (q - mu); }, 0);
        var f = function (t) { return parseFloat(t.toPrecision(8)); };
        return { main: [T("Sample standard deviation"), f(Math.sqrt(ss / (n - 1)))], rows: [[T("Population standard deviation"), f(Math.sqrt(ss / n))], [T("Count"), n], [T("Sum"), f(s)], [T("Mean"), f(mu)], [T("Sample variance"), f(ss / (n - 1))], [T("Population variance"), f(ss / n)]] };
      }
    }),
    random: CAL(T("Random Number Generator"), T("Pick random numbers in a range. Press Calculate for a new set."), {
      c: "math",
      f: [["lo", T("Lowest"), 1, "", 1], ["hi", T("Highest"), 100, "", 1], ["n", T("How many"), 5, ""], ["i", T("Whole numbers only"), "1", "sel", YN]],
      run: function (v) {
        var n = Math.min(100, Math.max(1, Math.round(v.n)));
        if (v.hi < v.lo) return { err: T("Highest must be at least the lowest.") };
        var o = [];
        for (var k = 0; k < n; k++) { var u = rnd(1e9) / 1e9; o.push(v.i == 1 ? Math.floor(v.lo) + Math.floor(u * (Math.floor(v.hi) - Math.floor(v.lo) + 1)) : +(v.lo + u * (v.hi - v.lo)).toFixed(4)); }
        return { main: [T("Numbers"), o.join(", ")], rows: [] };
      }
    }),
    age: CAL(T("Age Calculator"), T("Find an exact age in years, months and days."), {
      c: "oth",
      f: [["b", T("Date of birth"), "1990-06-15", "date"], ["t", T("Age on"), dm(0), "date"]],
      run: function (v) {
        var B = pd(v.b), Tt = pd(v.t);
        if (Tt < B) return { err: T("The second date must be after the birth date.") };
        var y = Tt.getFullYear() - B.getFullYear(), mo = Tt.getMonth() - B.getMonth(), d = Tt.getDate() - B.getDate();
        if (d < 0) { mo--; d += new Date(Tt.getFullYear(), Tt.getMonth(), 0).getDate(); }
        if (mo < 0) { y--; mo += 12; }
        var nb = new Date(Tt.getFullYear(), B.getMonth(), B.getDate());
        if (nb <= Tt) nb = new Date(Tt.getFullYear() + 1, B.getMonth(), B.getDate());
        return { main: [T("Age"), T("{0} years, {1} months, {2} days", [y, mo, d])], rows: [[T("Total days"), num0((Tt - B) / 864e5)], [T("Total months"), y * 12 + mo], [T("Next birthday"), T("{0} days away ({1})", [Math.round((nb - Tt) / 864e5), fd(nb)])]] };
      }
    }),
    datecalc: CAL(T("Date Calculator"), T("Add or subtract years, months and days from a date."), {
      c: "oth",
      f: [["s", T("Start date"), dm(0), "date"], ["o", T("Operation"), 1, "sel", [[1, T("Add")], [-1, T("Subtract")]]], ["y", T("Years"), 0, ""], ["m", T("Months"), 1, ""], ["d", T("Days"), 0, ""]],
      run: function (v) { var S = pd(v.s), Y = S.getFullYear() + v.o * v.y, M = S.getMonth() + v.o * v.m, D = S.getDate(); var last = new Date(Y, M + 1, 0).getDate(); if (D > last) D = last; var R = new Date(Y, M, D + v.o * v.d); return { main: [T("Result"), fd(R)], rows: [[T("Days from start"), Math.round((R - S) / 864e5)]] }; }
    }),
    timecalc: CAL(T("Time Calculator"), T("Add or subtract two lengths of time."), {
      c: "oth",
      f: [["h1", T("Time 1: hours"), 2, ""], ["m1", T("minutes"), 45, ""], ["s1", T("seconds"), 0, ""], ["o", T("Operation"), 1, "sel", [[1, T("Add")], [-1, T("Subtract")]]], ["h2", T("Time 2: hours"), 1, ""], ["m2", T("minutes"), 30, ""], ["s2", T("seconds"), 15, ""]],
      run: function (v) {
        var t = Math.round(v.h1 * 3600 + v.m1 * 60 + v.s1 + v.o * (v.h2 * 3600 + v.m2 * 60 + v.s2)), a = Math.abs(t);
        var f = (t < 0 ? "-" : "") + Math.floor(a / 3600) + ":" + z(Math.floor(a % 3600 / 60)) + ":" + z(Math.round(a % 60));
        return { main: [T("Result (h:mm:ss)"), f], rows: [[T("Total seconds"), t], [T("Total minutes"), +(t / 60).toFixed(2)], [T("Total hours"), +(t / 3600).toFixed(4)]] };
      }
    }),
    hours: CAL(T("Hours Calculator"), T("Work out hours worked between a start and end time."), {
      c: "oth",
      f: [["s", T("Start time"), "09:00", "time"], ["e", T("End time"), "17:30", "time"], ["b", T("Unpaid break"), 30, T("minutes")], ["r", T("Hourly pay"), 0, "$"]],
      run: function (v) {
        var q = function (t) { var p = t.split(":").map(Number); return p[0] * 60 + p[1]; };
        var d = q(v.e) - q(v.s);
        if (d < 0) d += 1440;
        d -= v.b;
        if (d < 0) return { err: T("The break is longer than the shift.") };
        var rows = [[T("In decimal hours"), (d / 60).toFixed(2)]];
        if (v.r) rows.push([T("Pay"), m(d / 60 * v.r)]);
        return { main: [T("Time worked"), T("{0} hr {1} min", [Math.floor(d / 60), d % 60])], rows: rows };
      }
    }),
    gpa: CAL(T("GPA Calculator"), T("Add your courses to find your GPA. Leave credits at 0 for unused rows."), {
      c: "oth",
      f: [0, 1, 2, 3, 4, 5].flatMap(function (i) { return [["g" + i, T("Course {0} grade", [i + 1]), [4, 3, 4, 3, 0, 0][i], "sel", GR], ["k" + i, T("Credits"), i < 4 ? 3 : 0, ""]]; }),
      run: function (v) { var p = 0, c = 0; for (var i = 0; i < 6; i++) { p += v["g" + i] * v["k" + i]; c += v["k" + i]; } return c ? { main: [T("GPA"), (p / c).toFixed(2)], rows: [[T("Total credits"), c], [T("Quality points"), p.toFixed(1)]] } : { err: T("Enter credits for at least one course.") }; }
    }),
    grade: CAL(T("Grade Calculator"), T("Find the score you need on a final exam to reach a target grade."), {
      c: "oth",
      f: [["c", T("Current grade"), 85, "%"], ["w", T("Final exam weight"), 20, "%"], ["t", T("Grade you want"), 87, "%"]],
      run: function (v) {
        if (!v.w) return { err: T("Enter the weight of the final exam.") };
        var n = (v.t - v.c * (1 - v.w / 100)) / (v.w / 100);
        return { main: [T("Score needed on final"), n.toFixed(1) + "%"], rows: [], note: n > 100 ? T("That is above 100%, so this target may need extra credit.") : n < 0 ? T("You already have enough to reach this grade.") : "" };
      }
    }),
    height: CAL(T("Height Calculator"), T("Predict a child's adult height from the parents' heights (mid-parental method)."), {
      c: "oth",
      f: [["s", T("Child"), "m", "sel", [["m", T("Boy")], ["f", T("Girl")]]], ["f", T("Father's height"), 70, T("inches")], ["o", T("Mother's height"), 64, T("inches")]],
      run: function (v) { var h = (v.f + v.o + (v.s == "m" ? 5 : -5)) / 2; return { main: [T("Predicted adult height"), ftin(h)], rows: [[T("Likely range (±4 in)"), T("{0} to {1}", [ftin(h - 4), ftin(h + 4)])]], note: T("A rough estimate only. Many things affect growth.") }; }
    }),
    concrete: CAL(T("Concrete Calculator"), T("Estimate concrete for a slab, patio or footing."), {
      c: "oth",
      f: [["l", T("Length"), 10, T("feet")], ["w", T("Width"), 10, T("feet")], ["t", T("Thickness"), 4, T("inches")], ["x", T("Extra for waste"), 10, "%"]],
      run: function (v) {
        var ft = v.l * v.w * v.t / 12, yd = ft / 27, w = 1 + v.x / 100;
        return { main: [T("Concrete needed"), T("{0} cubic yards", [(yd * w).toFixed(2)])], rows: [[T("Exact volume"), T("{0} cu yd ({1} cu ft)", [yd.toFixed(2), ft.toFixed(1)])], [T("80 lb bags"), Math.ceil(ft * w / 0.6)], [T("60 lb bags"), Math.ceil(ft * w / 0.45)]], note: T("Bag counts use about 0.6 cu ft per 80 lb bag and 0.45 cu ft per 60 lb bag.") };
      }
    }),
    password: CAL(T("Password Generator"), T("Create a strong random password in your browser. Nothing is sent or stored."), {
      c: "oth",
      f: [["n", T("Length"), 16, T("characters")], ["u", T("Uppercase letters"), "1", "sel", YN], ["l", T("Lowercase letters"), "1", "sel", YN], ["d", T("Numbers"), "1", "sel", YN], ["s", T("Symbols"), "1", "sel", YN]],
      run: function (v) {
        var n = Math.min(64, Math.max(4, Math.round(v.n)));
        var S = [[v.u, "ABCDEFGHIJKLMNOPQRSTUVWXYZ"], [v.l, "abcdefghijklmnopqrstuvwxyz"], [v.d, "0123456789"], [v.s, "!@#$%^&*()-_=+[]{}?"]].filter(function (x) { return +x[0]; }).map(function (x) { return x[1]; });
        if (!S.length) return { err: T("Choose at least one type of character.") };
        var P = S.join(""), o = Array.from({ length: n }, function () { return P[rnd(P.length)]; }), ix = Array.from(o.keys());
        for (var i = ix.length - 1; i > 0; i--) { var j = rnd(i + 1); var tmp = ix[i]; ix[i] = ix[j]; ix[j] = tmp; }
        S.forEach(function (s, k) { o[ix[k]] = s[rnd(s.length)]; });
        return { main: [T("Password"), o.join("")], rows: [[T("Length"), T("{0} characters", [n])]], note: T("Press Calculate to make a new one. Use a different password for every account.") };
      }
    })
  });
  /* Readable query names for a deep link, one string per calculator: field key
     then parameter name, so loan-calculator.html?amount=400000&rate=6.5&term=30
     opens on that scenario. Strings keep every generated page small; the pairs
     are split once, for the page's own calculator, before the form is filled. */
  var QB = {
    loan: "a amount r rate y term",
    amortization: "a amount r rate y term",
    auto: "p price d down tr tradein s tax r rate n months",
    interest: "P start r rate y years c compounding d deposit",
    payment: "a balance r rate p payment",
    retirement: "a age ra retireage s savings d contribution r return w withdrawal",
    investment: "P start d contribution g increase r return y years",
    currency: "a amount f from t to x rate",
    inflation: "a amount r rate y years",
    income: "s status g income p deductions",
    salary: "a amount p period h hours w weeks",
    calorie: "a age sx sex h height w weight act activity",
    bmr: "a age sx sex h height w weight",
    bodyfat: "sx sex h height n neck wa waist hp hip w weight",
    macro: "k calories p plan",
    idealweight: "sx sex h height",
    pregnancy: "l lastperiod cl cycle",
    duedate: "c conception",
    scientific: "e expression g angles",
    fraction: "n1 numerator1 d1 denominator1 op operation n2 numerator2 d2 denominator2",
    percentage: "m question x x y y",
    triangle: "a sidea b sideb c sidec",
    volume: "s shape a dimension1 b dimension2 c dimension3",
    stddev: "l numbers",
    random: "lo lowest hi highest n count i integers",
    age: "b birth t on",
    datecalc: "s start o operation y years m months d days",
    timecalc: "h1 hours1 m1 minutes1 s1 seconds1 o operation h2 hours2 m2 minutes2 s2 seconds2",
    hours: "s start e end b break r pay",
    gpa: "g0 grade1 k0 credits1 g1 grade2 k1 credits2 g2 grade3 k2 credits3 g3 grade4 k3 credits4 g4 grade5 k4 credits5 g5 grade6 k5 credits6",
    grade: "c current w weight t target",
    height: "s child f father o mother",
    concrete: "l length w width t thickness x waste",
    password: "n length u uppercase l lowercase d digits s symbols"
  };
  function paramPairs(s) {
    var a = String(s || "").split(" "), o = [];
    for (var i = 0; i + 1 < a.length; i += 2) o.push([a[i + 1], a[i]]);
    return o;
  }
  var NAVL = [[T("Mortgage"), "index.html"], [T("Loan"), "loan-calculator.html"], [T("Auto Loan"), "auto-loan-calculator.html"], [T("Interest"), "interest-calculator.html"], [T("Payment"), "payment-calculator.html"], [T("Retirement"), "retirement-calculator.html"], [T("Amortization"), "amortization-calculator.html"], [T("Investment"), "investment-calculator.html"], [T("Currency"), "currency-calculator.html"], [T("Inflation"), "inflation-calculator.html"], [T("Income Tax"), "income-tax-calculator.html"], [T("Salary"), "salary-calculator.html"]];
  var SIDES = {
    fin: NAVL,
    fit: [[T("BMI"), "bmi.html"], [T("Calorie"), "calorie-calculator.html"], [T("Body Fat"), "body-fat-calculator.html"], [T("BMR"), "bmr-calculator.html"], [T("Macro"), "macro-calculator.html"], [T("Ideal Weight"), "ideal-weight-calculator.html"], [T("Pregnancy"), "pregnancy-calculator.html"], [T("Due Date"), "due-date-calculator.html"]],
    math: [[T("Scientific"), "scientific-calculator.html"], [T("Fraction"), "fraction-calculator.html"], [T("Percentage"), "percentage-calculator.html"], [T("Triangle"), "triangle-calculator.html"], [T("Volume"), "volume-calculator.html"], [T("Standard Deviation"), "standard-deviation-calculator.html"], [T("Random Number Generator"), "random-number-generator.html"]],
    oth: [[T("Age"), "age-calculator.html"], [T("Date"), "date-calculator.html"], [T("Time"), "time-calculator.html"], [T("Hours"), "hours-calculator.html"], [T("GPA"), "gpa-calculator.html"], [T("Grade"), "grade-calculator.html"], [T("Height"), "height-calculator.html"], [T("Concrete"), "concrete-calculator.html"], [T("Tip"), "tip.html"], [T("Password Generator"), "password-generator.html"]]
  };
  var META = {
    fin: [T("Financial Calculators"), T("Financial"), "index.html"],
    fit: [T("Fitness and Health Calculators"), T("Fitness & Health"), "fitness-and-health.html"],
    math: [T("Math Calculators"), T("Math"), "math-calculator.html"],
    oth: [T("Other Calculators"), T("Other"), "other-calculator.html"]
  };
  /* A dedicated page names its calculator in data-calc; calc.html falls back
     to ?c=<key>. */
  var appEl = $("app"), dataKey = appEl && appEl.getAttribute ? appEl.getAttribute("data-calc-key") : null;
  var key = dataKey || new URLSearchParams(location.search).get("c"), C = D[key], cat = C && C.c || "fin", M = META[cat];
  /* One anonymous GoatCounter event per visit, sent the first time the visitor
     asks for a result (Calculate, or a keypress in the form), never for the
     result this page shows on arrival. The event name carries the calculator's
     fixed key and nothing else: no input value leaves the page. no_session
     keeps the hit out of sessions, and the counter is optional, so the page
     behaves the same without it. */
  var tracked = false, wantTrack = false;
  function trackResult() {
    if (tracked || !key) return;
    wantTrack = true;
    var gc = window.goatcounter;
    if (!gc || typeof gc.count !== "function") return; /* retried on load */
    tracked = true;
    /* The English name, so the same calculator reads the same way in the
       dashboard whatever language the page was served in. calc.html carries no
       data-calc, so it falls back to the calculator definition. */
    var ttl = $("ttl"), en = (ttl && ttl.getAttribute ? ttl.getAttribute("data-calc") : null) || (C && C.t);
    gc.count({ path: key + "-result", title: (en || "Calculator") + " result shown", event: true, no_session: true });
  }
  window.addEventListener("load", function () { if (wantTrack) trackResult(); });
  /* Old calc.html?c=<key> links still work, but the dedicated page is the one
     that should be indexed, so point their canonical and og:url at it. */
  if (key && SLUGS[key] && /[?&]c=/.test(location.search)) {
    var can = $("canonical");
    if (can && typeof can.href === "string") {
      can.setAttribute("href", can.href.replace(/[^/]*$/, "") + SLUGS[key]);
      var ogu = $("ogurl");
      if (ogu && ogu.setAttribute) ogu.setAttribute("content", can.href);
    }
  }
  var ST = ["txt", "date", "time"];
  var E = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); };

  var idx = ["fin", "fit", "math", "oth"].indexOf(cat);
  var navAs = document.querySelectorAll("nav.cats a");
  for (var ni = 0; ni < navAs.length; ni++) {
    var on = ni === idx;
    navAs[ni].classList.toggle("on", on);
    if (on) navAs[ni].setAttribute("aria-current", "page");
    else navAs[ni].removeAttribute("aria-current");
  }
  var crumbEl = document.querySelector(".crumb");
  if (crumbEl) crumbEl.innerHTML = '<a href="index.html">' + T("Home") + '</a> / <a href="' + M[2] + '">' + M[1] + "</a> / " + E(C ? T(C.t) : T("Calculators"));
  $("sh").textContent = M[0];
  $("side").innerHTML = SIDES[cat].map(function (x) {
    return '<a href="' + x[1] + '">' + x[0] + "</a>";
  }).join("");

  if (!C) {
    document.title = T("Calculator not found") + " | CalculatorPro";
    $("ttl").textContent = T("Calculator not found");
    $("desc").textContent = "";
    $("panel").innerHTML = "";
    $("out").textContent = "";
    $("rs").innerHTML = "";
    $("tb").innerHTML = "<p>" + T("Pick a calculator from the list on the right.") + "</p>";
    return;
  }

  document.title = T(C.t) + " | CalculatorPro";
  $("ttl").textContent = T(C.t);
  $("desc").textContent = T(C.d);
  $("panel").innerHTML = C.f.map(function (f) {
    if (f[3] === "sel") {
      return '<div class="r"><label for="' + f[0] + '">' + f[1] + '</label><select class="s2" id="' + f[0] + '">' +
        f[4].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] == f[2] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") +
        "</select></div>";
    }
    var isDT = f[3] === "date" || f[3] === "time";
    var unit = f[3] && ST.indexOf(f[3]) === -1 ? f[3] : "";
    /* Phones show an alphabetic keyboard for a plain text input, which makes
       money amounts and rates painful to type. Numeric fields ask for the
       decimal keypad; date and time keep their native pickers and free-text
       fields (fractions, text answers) keep the normal keyboard. Autocomplete
       stays off so the browser does not offer earlier amounts as suggestions. */
    var kb = isDT || f[3] === "txt" ? "" : ' inputmode="decimal"';
    return '<div class="r"><label for="' + f[0] + '">' + f[1] + '</label><input id="' + f[0] + '" type="' + (isDT ? f[3] : "text") + '" value="' + f[2] + '" class="' + (unit ? "" : "s2") + '"' + kb + ' autocomplete="off">' +
      (unit ? "<span>" + unit + "</span>" : "") + "</div>";
  }).join("") + '<button class="go" id="go">' + T("Calculate") + "</button>";

  /* A deep link fills the form before the first result is shown. */
  var PARAMS = paramPairs(QB[key]);
  if (window.CP && window.CP.url && PARAMS.length) window.CP.url.fill(PARAMS);

  /* The result is on screen the moment a key is pressed; CP.announce() holds
     the spoken sentence back until typing pauses, and answers at once when
     Calculate was pressed. */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  function run(now) {
    if (window.CP && window.CP.url && PARAMS && PARAMS.length) window.CP.url.sync(PARAMS);
    var v = {};
    C.f.forEach(function (f) {
      var e = $(f[0]).value;
      if (ST.indexOf(f[3]) > -1 || (f[3] == "sel" && isNaN(f[2]))) v[f[0]] = e;
      else { var n = window.CP && window.CP.parseNumber ? window.CP.parseNumber(e) : parseFloat(String(e).replace(/[$,]/g, "")); n = n || 0; v[f[0]] = f[5] ? n : Math.max(0, n); }
    });
    var o = C.run(v);
    if (o.err) { $("out").textContent = o.err; $("rs").innerHTML = ""; $("tb").innerHTML = ""; say(o.err, now); return; }
    var msg = T(o.main[0]) + ": " + show(o.main[1]);
    $("out").textContent = msg;
    $("rs").innerHTML = o.rows.map(function (x) { return "<tr><td>" + E(T(x[0])) + "</td><td>" + E(show(x[1])) + "</td></tr>"; }).join("") +
      (o.note ? '<tr><td colspan="2" style="font-size:13px;color:#666">' + T(o.note) + "</td></tr>" : "");
    $("tb").innerHTML = o.table ? "<h2>" + T("Schedule by year") + '</h2><div class="sc"><table class="cat"><thead><tr>' +
      o.table.h.map(function (h) { return "<th>" + E(T(h)) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      o.table.r.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table></div>" : "";
    say(msg, now);
  }
  $("go").onclick = function () { trackResult(); run(true); };
  $("panel").oninput = function () { trackResult(); run(false); };
  run();
});`;

export default {
  file: "calc.html",
  page: "calc",
  dict: "calc",
  title: "Calculator | CalculatorPro",
  desc: "Free online calculators for loans, interest, retirement, health, math and everyday tasks, with instant results and yearly schedules.",
  noLayout: true,
  nav: "fin",
  group: "fin",
  print: false,
  ads: {},
  crumbs: [["Home", "index.html"], ["Calculators", null]],
  body,
  script,
  jsonld: [{
    "@type": "WebApplication",
    "@id": "https://calculatorpro.blog/calc.html#app",
    name: "CalculatorPro online calculators",
    url: "https://calculatorpro.blog/calc.html",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  }]
};
