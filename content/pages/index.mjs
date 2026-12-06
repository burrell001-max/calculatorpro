/* Mortgage calculator home page. Above the fold: the H1, the description and
   the calculator itself. The grid of other tools sits below the calculator
   and its amortization schedule, followed by the ad slot, FAQ and copy. */
export const ui = {
  "index.lead": "Work out the monthly payment on a fixed-rate mortgage, including property tax, insurance and PMI, then see what extra principal does to the payoff date. Free, no sign-up, everything runs in your browser.",
  "index.cardMortgage": "Mortgage Calculator",
  "index.cardMortgageD": "Payment, interest and full payoff schedule",
  "index.cardExtra": "Extra Payment",
  "index.cardExtraD": "See the interest an extra payment saves",
  "index.cardRent": "Rent vs. Buy",
  "index.cardRentD": "Compare the real cost of both over time",
  "index.cardDti": "Debt-to-Income",
  "index.cardDtiD": "Check the ratio lenders look at",
  "index.cardAfford": "Home Affordability",
  "index.cardAffordD": "Find the price your budget supports",
  "index.cardLoan": "Loan Calculator",
  "index.cardLoanD": "Any fixed-rate loan, any term",
  "index.cardAmort": "Amortization",
  "index.cardAmortD": "Interest and principal, year by year",
  "index.cardBmi": "BMI Calculator",
  "index.cardBmiD": "A quick health screening number",

  "index.monthlyPay": "Monthly Pay",
  "index.thMonthly": "Monthly",
  "index.thTotal": "Total",
  "index.price": "Home Price",
  "index.down": "Down Payment",
  "index.term": "Loan Term",
  "index.years": "years",
  "index.rate": "Interest Rate",
  "index.start": "Start Date",
  "index.include": "Include Taxes & Costs Below",
  "index.taxes": "Annual Tax & Cost",
  "index.tax": "Property Taxes",
  "index.ins": "Home Insurance",
  "index.pmi": "PMI Insurance",
  "index.hoa": "HOA Fee",
  "index.oth": "Other Costs",
  "index.more": "+ More Options",
  "index.extra": "Extra monthly payment",

  "index.amortTitle": "Amortization schedule",
  "index.annual": "Annual Schedule",
  "index.monthly": "Monthly Schedule",
  "index.thYear": "Year",
  "index.thDate": "Date",
  "index.thInterest": "Interest",
  "index.thPrincipal": "Principal",
  "index.thBalance": "Ending Balance",
  "index.thMonth": "Month",

  "index.h2About": "About this calculator",
  "index.pAbout": "This calculator estimates your monthly mortgage payment and the other costs of owning a home, such as property tax, insurance, PMI, HOA dues and upkeep. You can also add an extra monthly payment to see how much sooner the loan is paid off. It is designed for fixed-rate loans in the United States.",
  "index.h2How": "How a mortgage works",
  "index.pHow": "A mortgage is a loan secured by the home. Each payment covers interest, the price of borrowing, and principal, the amount you borrowed. Early payments are mostly interest, and the principal share grows over time, which the schedule above shows.",
  "index.h2Inputs": "Key inputs",
  "index.pInputsDown": "Down payment: cash you pay up front. Under 20% usually means paying PMI. Loan term: 15 and 30 years are common, and shorter terms carry lower rates but higher payments. Interest rate: the yearly rate, charged monthly at one twelfth.",
  "index.h2Costs": "Ongoing and one-time costs",
  "index.pCosts": "Property tax, insurance, HOA dues and maintenance continue after the loan is paid. Closing costs, moving and repairs are one-time and are not included in the estimate.",
  "index.h2Early": "Paying off early",
  "index.pEarly": "Extra payments go straight to principal, cutting total interest and shortening the loan. Check your loan for prepayment penalties and compare the savings with what that money could earn elsewhere.",
  "index.h2Faq": "Frequently asked questions",
  "index.q1": "How is the monthly mortgage payment calculated?",
  "index.a1": "The payment on the loan itself uses the standard amortizing formula: the loan amount times the monthly rate, divided by one minus the rate compounded over the number of payments. Property tax, insurance, PMI, HOA dues and other costs are added on top and shown separately.",
  "index.q2": "Why is my payment mostly interest at the start?",
  "index.a2": "Interest is charged on the balance you still owe. At the start the balance is close to the full loan amount, so interest takes most of the payment. As the balance falls, the interest portion shrinks and more of each payment goes to principal.",
  "index.q3": "What is PMI and when does it stop?",
  "index.a3": "Private mortgage insurance protects the lender when the down payment is under 20%. On conventional loans it can usually be removed once the balance reaches 80% of the home value, and it must end at 78%.",
  "index.q4": "Does an extra payment really save money?",
  "index.a4": "Yes, because the extra amount goes straight to principal and every later month charges interest on a smaller balance. The savings grow with the size of the extra payment and how early you start paying it.",
  "index.note": "Estimates only. Not a loan offer or financial advice."
};

const fmt = `var money=function(n){return window.CP&&window.CP.formatMoney?window.CP.formatMoney(n,2):"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});};
  var money0=function(n){return window.CP&&window.CP.formatMoney?window.CP.formatMoney(n,0):"$"+Math.round(n).toLocaleString("en-US");};`;

const script = `document.addEventListener("DOMContentLoaded", function () {
  var $ = function (i) { return document.getElementById(i); };
  var T = function (s, a) { return window.CP ? window.CP.T(s, a) : s; };
  var LOCS = { en: "en-US", es: "es-ES", fr: "fr-FR", de: "de-DE", pt: "pt-BR", ar: "ar-EG" };
  var LOC = LOCS[(document.documentElement.getAttribute("lang") || "en").slice(0, 2)] || "en-US";
  ${fmt}
  var monthShort = [], monthLong = [];
  for (var mi = 0; mi < 12; mi++) {
    monthShort.push(new Intl.DateTimeFormat(LOC, { month: "short" }).format(new Date(2020, mi, 1)));
    monthLong.push(new Intl.DateTimeFormat(LOC, { month: "long" }).format(new Date(2020, mi, 1)));
  }
  $("mo").innerHTML = monthShort.map(function (m, i) { return '<option value="' + i + '">' + m + "</option>"; }).join("");
  var NOW = new Date();
  $("mo").value = NOW.getMonth();
  $("yr").value = NOW.getFullYear();

  var v = function (id) {
    var raw = String($(id).value);
    var n = window.CP && window.CP.parseNumber ? window.CP.parseNumber(raw) : parseFloat(raw.replace(/[$,]/g, ""));
    return Math.max(0, n || 0);
  };
  var mode = "a", S = [];

  function ds(d) { return new Intl.DateTimeFormat(LOC, { month: "numeric" }).format(d) + "/" + String(d.getFullYear()).slice(2); }

  function sched() {
    var h = "", i, y;
    if (mode === "m") {
      for (i = 0; i < S.length; i++) {
        var x = S[i];
        h += "<tr><td>" + (x.k + 1) + "</td><td>" + ds(x.d) + "</td><td>" + money0(x.i) + "</td><td>" + money0(x.p) + "</td><td>" + money0(x.b) + "</td></tr>";
      }
    } else {
      for (y = 0; y * 12 < S.length; y++) {
        var g = S.slice(y * 12, y * 12 + 12), last = g[g.length - 1], ip = 0, pp = 0;
        for (i = 0; i < g.length; i++) { ip += g[i].i; pp += g[i].p; }
        h += "<tr><td>" + (y + 1) + "</td><td>" + ds(g[0].d) + "-" + ds(last.d) + "</td><td>" + money0(ip) + "</td><td>" + money0(pp) + "</td><td>" + money0(last.b) + "</td></tr>";
      }
    }
    $("am").innerHTML = h;
    $("h1").textContent = mode === "m" ? T("Month") : T("Year");
  }

  function setTabs() {
    $("ta").outerHTML = mode === "a" ? '<b id="ta">' + T("Annual Schedule") + "</b>" : '<a id="ta" href="#" role="button">' + T("Annual Schedule") + "</a>";
    $("tm").outerHTML = mode === "m" ? '<b id="tm">' + T("Monthly Schedule") + "</b>" : '<a id="tm" href="#" role="button">' + T("Monthly Schedule") + "</a>";
    $("ta").addEventListener("click", function (e) { e.preventDefault(); mode = "a"; sched(); setTabs(); });
    $("tm").addEventListener("click", function (e) { e.preventDefault(); mode = "m"; sched(); setTabs(); });
  }

  function chart(L, pi) {
    var W = 450, H = 250, l = 52, bt = 32, t = 8, rr = 10;
    var mx = Math.max(L, S[S.length - 1].cp, 1), N = S.length;
    var X = function (k) { return l + (W - l - rr) * k / N; };
    var Y = function (y) { return H - bt - (H - bt - t) * y / mx; };
    var step = Math.max(1, Math.ceil(N / 120));
    var pl = function (fn, c) {
      var pts = [];
      for (var k = 0; k <= N; k++) { if (k % step === 0 || k === N) pts.push(X(k) + "," + Y(fn(k))); }
      return '<polyline fill="none" stroke="' + c + '" stroke-width="3" points="' + pts.join(" ") + '"/>';
    };
    var s = "", i, y;
    for (i = 0; i <= 4; i++) {
      y = mx * i / 4;
      s += '<line x1="' + l + '" x2="' + (W - rr) + '" y1="' + Y(y) + '" y2="' + Y(y) + '" stroke="#ddd"/><text x="' + (l - 5) + '" y="' + (Y(y) + 4) + '" font-size="11" text-anchor="end" fill="#555">$' + Math.round(y / 1000) + "K</text>";
    }
    var ys = Math.max(1, Math.round(N / 12 / 6));
    for (y = 0; y * 12 <= N; y += ys) {
      s += '<text x="' + X(y * 12) + '" y="' + (H - bt + 15) + '" font-size="11" text-anchor="middle" fill="#555">' + y + "</text>";
    }
    s += pl(function (k) { return k ? S[k - 1].b : L; }, "#2a7de1");
    s += pl(function (k) { return k ? S[k - 1].ci : 0; }, "#8bb920");
    s += pl(function (k) { return k ? S[k - 1].cp : 0; }, "#8b0000");
    s += '<text x="' + (l + W) / 2 + '" y="' + (H - 4) + '" font-size="13" text-anchor="middle">' + T("Year") + "</text>";
    var lg = [["Balance", "#2a7de1"], ["Interest", "#8bb920"], ["Payment", "#8b0000"]];
    for (i = 0; i < lg.length; i++) {
      s += '<rect x="' + (l + 10) + '" y="' + (t + 8 + i * 18) + '" width="22" height="7" fill="' + lg[i][1] + '"/><text x="' + (l + 38) + '" y="' + (t + 16 + i * 18) + '" font-size="13">' + T(lg[i][0]) + "</text>";
    }
    $("ch").innerHTML = s;
    var ti = 0, i2;
    for (i2 = 0; i2 < S.length; i2++) ti += S[i2].i;
    var chSum = T("Total paid: {0}, of which {1} is interest", [money(S[S.length - 1].cp), money(ti)]);
    $("chsum").textContent = chSum;
    $("ch").setAttribute("aria-label", T("Balance, interest and payment over time") + ": " + T("Loan Amount") + " " + money(L) + " \u2192 " + money(0) + ", " + T("Total Interest") + " " + money(ti) + ", " + T("Monthly Payment") + " " + money(pi));
  }

  /* The payment updates on every keystroke; CP.announce() holds the spoken
     sentence back until typing pauses, and answers at once for a button. */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  /* Deep links: ?price=400000&down=20&term=30&rate=6.5 fills the form. */
  var PARAMS = [["price", "price"], ["down", "down"], ["downunit", "downU"], ["term", "term"],
    ["rate", "rate"], ["startmonth", "mo"], ["startyear", "yr"], ["includecosts", "inc"],
    ["tax", "tax"], ["taxunit", "taxU"], ["insurance", "ins"], ["insunit", "insU"],
    ["pmi", "pmi"], ["pmiunit", "pmiU"], ["hoa", "hoa"], ["hoaunit", "hoaU"],
    ["other", "oth"], ["otherunit", "othU"], ["extra", "extra"]];
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var P = v("price");
    var dn = $("downU").value === "%" ? P * v("down") / 100 : v("down");
    var L = Math.max(0, P - dn);
    var n = Math.max(1, Math.round(v("term") * 12));
    var r = v("rate") / 1200;
    var ex = v("extra");
    var inc = $("inc").checked;
    var pi = r ? L * r / (1 - Math.pow(1 + r, -n)) : L / n;
    var sy = parseInt($("yr").value, 10) || NOW.getFullYear();
    var sm = parseInt($("mo").value, 10) || 0;

    var b = L, ci = 0, cp = 0;
    S = [];
    while (b > 0.005 && S.length < n + 600) {
      var k = S.length, it = b * r, pr = Math.min(b, pi - it + ex);
      if (pr <= 0) break;
      b -= pr; ci += it; cp += it + pr;
      S.push({ k: k, d: new Date(sy, sm + k), i: it, p: pr, b: Math.max(0, b), ci: ci, cp: cp });
    }
    if (!S.length) return;

    if (!S.length) {
      $("mp").textContent = money(0);
      $("rows").innerHTML = "";
      $("pie").innerHTML = "";
      $("lg").innerHTML = "";
      $("piesum").textContent = "";
      $("sum").innerHTML = "";
      $("am").innerHTML = "";
      $("ch").innerHTML = "";
      $("chsum").textContent = "";
      return;
    }
    var months = S.length;
    var annual = function (id) { return !inc ? 0 : $(id + "U").value === "%" ? P * v(id) / 100 : v(id); };
    var rows = [
      ["Mortgage Payment", pi + ex, cp, "#2a7de1"],
      ["Property Tax", annual("tax") / 12, 0, "#8bb920"],
      ["Home Insurance", annual("ins") / 12, 0, "#8b0000"],
      ["PMI", annual("pmi") / 12, 0, "#f08a24"],
      ["HOA Fee", annual("hoa") / 12, 0, "#8e5bb5"],
      ["Other Costs", annual("oth") / 12, 0, "#20b2d4"]
    ];
    var j;
    for (j = 1; j < rows.length; j++) rows[j][2] = rows[j][1] * months;
    var tm = 0, tt = 0;
    for (j = 0; j < rows.length; j++) { tm += rows[j][1]; tt += rows[j][2]; }

    $("mp").textContent = money(pi + ex);
    say((window.CP && window.CP.t ? window.CP.t("index.monthlyPay", "Monthly Pay") : T("Monthly Pay")) + ": " + money(pi + ex), now);
    var out = "";
    for (j = 0; j < rows.length; j++) {
      out += '<tr' + (j ? "" : ' class="g"') + "><td>" + T(rows[j][0]) + "</td><td>" + money(rows[j][1]) + "</td><td>" + money(rows[j][2]) + "</td></tr>";
    }
    out += '<tr class="g"><td>' + T("Total Out-of-Pocket") + "</td><td>" + money(tm) + "</td><td>" + money(tt) + "</td></tr>";
    $("rows").innerHTML = out;

    var sh = rows.filter(function (x) { return x[1] > 0; });
    var a = -Math.PI / 2, s = "";
    for (j = 0; j < sh.length; j++) {
      var x = sh[j], q = x[1] / tm, e = a + q * 2 * Math.PI, c = 85, R = 82, ri = 42;
      var TT = function (g, t) { return [c + g * Math.cos(t), c + g * Math.sin(t)]; };
      if (q > 0.9999) {
        s += '<circle cx="85" cy="85" r="62" fill="none" stroke="' + x[3] + '" stroke-width="40"/>';
      } else {
        var A = TT(R, a), B = TT(R, e), C = TT(ri, e), E = TT(ri, a), g = q > 0.5 ? 1 : 0;
        s += '<path d="M' + A + "A" + R + " " + R + " 0 " + g + " 1 " + B + "L" + C + "A" + ri + " " + ri + " 0 " + g + " 0 " + E + 'Z" fill="' + x[3] + '"/>';
        if (q > 0.04) {
          var M = TT(62, (a + e) / 2);
          s += '<text x="' + M[0] + '" y="' + (M[1] + 4) + '" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">' + Math.round(q * 100) + "%</text>";
        }
      }
      a = e;
    }
    $("pie").innerHTML = s;
    var lg = "", parts = [];
    for (j = 0; j < sh.length; j++) {
      var name = sh[j][0] === "Mortgage Payment" ? T("Principal & Interest") : T(sh[j][0]);
      lg += '<div><i style="background:' + sh[j][3] + '"></i>' + name + " <b>" + money(sh[j][1]) + "</b></div>";
      parts.push(name + " " + money(sh[j][1]));
    }
    $("lg").innerHTML = lg;
    /* The pie cannot be read, so its name spells the split out in words and
       money; the same totals sit under it as a visible line. */
    var pieSum = T("Monthly total: {0}", [money(tm)]);
    $("piesum").textContent = pieSum;
    $("pie").setAttribute("aria-label", T("Payment breakdown") + ": " + parts.join("; ") + ". " + pieSum + ".");

    var end = new Date(sy, sm + months, 1);
    $("sum").innerHTML =
      "<tr><td>" + T("House Price") + "</td><td>" + money(P) + "</td></tr>" +
      "<tr><td>" + T("Loan Amount") + "</td><td>" + money(L) + "</td></tr>" +
      "<tr><td>" + T("Down Payment") + "</td><td>" + money(dn) + "</td></tr>" +
      "<tr><td>" + T("Total of {0} Mortgage Payments", [months]) + "</td><td>" + money(cp) + "</td></tr>" +
      "<tr><td>" + T("Total Interest") + "</td><td>" + money(ci) + "</td></tr>" +
      "<tr><td>" + T("Mortgage Payoff Date") + "</td><td>" + monthLong[end.getMonth()] + " " + end.getFullYear() + "</td></tr>";

    $("h1").textContent = mode === "m" ? T("Month") : T("Year");
    sched();
    setTabs();
    chart(L, pi);
  }

  $("calc").addEventListener("click", function () { calc(true); });
  $("f").addEventListener("input", function () { calc(false); });
  $("f").addEventListener("change", function () { calc(false); });
  $("inc").addEventListener("change", function () {
    $("costs").style.display = $("inc").checked ? "block" : "none";
    calc(true);
  });
  $("more").addEventListener("click", function (e) {
    e.preventDefault();
    $("xr").style.display = $("xr").style.display === "block" ? "none" : "block";
  });
  $("clr").addEventListener("click", function () {
    $("f").reset();
    $("mo").value = NOW.getMonth();
    $("yr").value = NOW.getFullYear();
    calc(true);
  });
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  calc();
});`;

export default {
  file: "index.html",
  page: "index",
  dict: "calc",
  title: "Mortgage Calculator | CalculatorPro",
  desc: "Calculate a monthly mortgage payment with property tax, insurance, PMI and HOA, add extra principal payments, and see a full amortization schedule.",
  h1: "Mortgage Calculator",
  crumbs: [["Home", "index.html"], ["Financial", "index.html"], ["Mortgage Calculator", null]],
  nav: "fin",
  group: "fin",
  print: true,
  ads: { leaderboard: false, sidebar: true },
  body: `<div class="hero">
        <p data-i18n="index.lead">Work out the monthly payment on a fixed-rate mortgage, including property tax, insurance and PMI, then see what extra principal does to the payoff date. Free, no sign-up, everything runs in your browser.</p>
      </div>
      <div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <form id="f" class="calc" onsubmit="return false">
        <div class="panel">
          <div class="r"><label for="price" data-i18n="index.price">Home Price</label><input class="s2" id="price" value="400000" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="down" data-i18n="index.down">Down Payment</label><input id="down" value="20" inputmode="decimal" autocomplete="off"><select id="downU"><option>%</option><option>$</option></select></div>
          <div class="r"><label for="term" data-i18n="index.term">Loan Term</label><input id="term" value="30" inputmode="decimal" autocomplete="off"><span data-i18n="index.years">years</span></div>
          <div class="r"><label for="rate" data-i18n="index.rate">Interest Rate</label><input id="rate" value="6.5" inputmode="decimal" autocomplete="off"><span>%</span></div>
          <div class="r"><label for="mo" data-i18n="index.start">Start Date</label><select id="mo"></select><input id="yr" value="2026" inputmode="numeric" autocomplete="off"></div>
          <div class="chk"><label><input type="checkbox" id="inc" checked> <span data-i18n="index.include">Include Taxes &amp; Costs Below</span></label></div>
          <div class="sub" data-i18n="index.taxes">Annual Tax &amp; Cost</div>
          <div id="costs">
            <div class="r"><label for="tax" data-i18n="index.tax">Property Taxes</label><input id="tax" value="1.2" inputmode="decimal" autocomplete="off"><select id="taxU"><option>%</option><option>$</option></select></div>
            <div class="r"><label for="ins" data-i18n="index.ins">Home Insurance</label><input id="ins" value="1500" inputmode="decimal" autocomplete="off"><select id="insU"><option>$</option><option>%</option></select></div>
            <div class="r"><label for="pmi" data-i18n="index.pmi">PMI Insurance</label><input id="pmi" value="0" inputmode="decimal" autocomplete="off"><select id="pmiU"><option>$</option><option>%</option></select></div>
            <div class="r"><label for="hoa" data-i18n="index.hoa">HOA Fee</label><input id="hoa" value="0" inputmode="decimal" autocomplete="off"><select id="hoaU"><option>$</option><option>%</option></select></div>
            <div class="r"><label for="oth" data-i18n="index.oth">Other Costs</label><input id="oth" value="4000" inputmode="decimal" autocomplete="off"><select id="othU"><option>$</option><option>%</option></select></div>
          </div>
          <a class="more" id="more" href="#" data-i18n="index.more">+ More Options</a>
          <div id="xr"><div class="r"><label for="extra" data-i18n="index.extra">Extra monthly payment</label><input class="s2" id="extra" value="0" inputmode="decimal" autocomplete="off"></div></div>
          <div class="btns"><button class="go" id="calc" type="button" data-i18n="common.calculate">Calculate</button><button class="clr" type="button" id="clr" data-i18n="common.clear">Clear</button></div>
        </div>
        <div>
          <div class="pay"><span data-i18n="index.monthlyPay">Monthly Pay</span>: <span id="mp"></span></div>
          <table class="res"><thead><tr><th></th><th data-i18n="index.thMonthly">Monthly</th><th data-i18n="index.thTotal">Total</th></tr></thead><tbody id="rows"></tbody></table>
          <div class="pie"><svg id="pie" width="170" height="170" viewBox="0 0 170 170" role="img" aria-label="Payment breakdown"><title>Payment breakdown</title></svg><div class="lg" id="lg"></div></div>
          <p class="chsum" id="piesum"></p>
          <table class="sum" id="sum"></table>
        </div>
      </form>

      <h2 data-i18n="index.amortTitle">Amortization schedule</h2>
      <div class="tabs"><b id="ta" data-i18n="index.annual">Annual Schedule</b><a id="tm" href="#" role="button" data-i18n="index.monthly">Monthly Schedule</a></div>
      <div class="am">
        <div class="sc">
          <table><thead><tr><th id="h1" data-i18n="index.thYear">Year</th><th data-i18n="index.thDate">Date</th><th data-i18n="index.thInterest">Interest</th><th data-i18n="index.thPrincipal">Principal</th><th data-i18n="index.thBalance">Ending Balance</th></tr></thead><tbody id="am"></tbody></table>
        </div>
        <svg id="ch" viewBox="0 0 450 250" width="100%" role="img" aria-label="Balance, interest and payment over time"><title>Balance, interest and payment over time</title></svg>
        <p class="chsum" id="chsum"></p>
      </div>

      <div class="toolgrid more-tools">
        <a class="tool primary" href="index.html"><b data-i18n="index.cardMortgage">Mortgage Calculator</b><span data-i18n="index.cardMortgageD">Payment, interest and full payoff schedule</span></a>
        <a class="tool" href="extra-payment-calculator.html"><b data-i18n="index.cardExtra">Extra Payment</b><span data-i18n="index.cardExtraD">See the interest an extra payment saves</span></a>
        <a class="tool" href="rent-vs-buy-calculator.html"><b data-i18n="index.cardRent">Rent vs. Buy</b><span data-i18n="index.cardRentD">Compare the real cost of both over time</span></a>
        <a class="tool" href="dti-calculator.html"><b data-i18n="index.cardDti">Debt-to-Income</b><span data-i18n="index.cardDtiD">Check the ratio lenders look at</span></a>
        <a class="tool" href="home-affordability-calculator.html"><b data-i18n="index.cardAfford">Home Affordability</b><span data-i18n="index.cardAffordD">Find the price your budget supports</span></a>
        <a class="tool" href="loan-calculator.html"><b data-i18n="index.cardLoan">Loan Calculator</b><span data-i18n="index.cardLoanD">Any fixed-rate loan, any term</span></a>
        <a class="tool" href="amortization-calculator.html"><b data-i18n="index.cardAmort">Amortization</b><span data-i18n="index.cardAmortD">Interest and principal, year by year</span></a>
        <a class="tool" href="bmi.html"><b data-i18n="index.cardBmi">BMI Calculator</b><span data-i18n="index.cardBmiD">A quick health screening number</span></a>
      </div>

      <div class="ad" aria-label="Advertisement">
        <!-- AdSense: paste the ad unit here; the slot height is reserved to avoid layout shift. -->
        <div class="ad-slot ad-leaderboard"><span data-i18n="ad.label">Advertisement</span></div>
      </div>

      <div class="txt">
        <h2 data-i18n="index.h2About">About this calculator</h2>
        <p data-i18n="index.pAbout">This calculator estimates your monthly mortgage payment and the other costs of owning a home, such as property tax, insurance, PMI, HOA dues and upkeep. You can also add an extra monthly payment to see how much sooner the loan is paid off. It is designed for fixed-rate loans in the United States.</p>
        <h3 data-i18n="index.h2How">How a mortgage works</h3>
        <p data-i18n="index.pHow">A mortgage is a loan secured by the home. Each payment covers interest, the price of borrowing, and principal, the amount you borrowed. Early payments are mostly interest, and the principal share grows over time, which the schedule above shows.</p>
        <h3 data-i18n="index.h2Inputs">Key inputs</h3>
        <p data-i18n="index.pInputsDown">Down payment: cash you pay up front. Under 20% usually means paying PMI. Loan term: 15 and 30 years are common, and shorter terms carry lower rates but higher payments. Interest rate: the yearly rate, charged monthly at one twelfth.</p>
        <h3 data-i18n="index.h2Costs">Ongoing and one-time costs</h3>
        <p data-i18n="index.pCosts">Property tax, insurance, HOA dues and maintenance continue after the loan is paid. Closing costs, moving and repairs are one-time and are not included in the estimate.</p>
        <h3 data-i18n="index.h2Early">Paying off early</h3>
        <p data-i18n="index.pEarly">Extra payments go straight to principal, cutting total interest and shortening the loan. Check your loan for prepayment penalties and compare the savings with what that money could earn elsewhere.</p>
        <h2 data-i18n="index.h2Faq">Frequently asked questions</h2>
        <dl class="faq">
          <dt data-i18n="index.q1">How is the monthly mortgage payment calculated?</dt>
          <dd data-i18n="index.a1">The payment on the loan itself uses the standard amortizing formula: the loan amount times the monthly rate, divided by one minus the rate compounded over the number of payments. Property tax, insurance, PMI, HOA dues and other costs are added on top and shown separately.</dd>
          <dt data-i18n="index.q2">Why is my payment mostly interest at the start?</dt>
          <dd data-i18n="index.a2">Interest is charged on the balance you still owe. At the start the balance is close to the full loan amount, so interest takes most of the payment. As the balance falls, the interest portion shrinks and more of each payment goes to principal.</dd>
          <dt data-i18n="index.q3">What is PMI and when does it stop?</dt>
          <dd data-i18n="index.a3">Private mortgage insurance protects the lender when the down payment is under 20%. On conventional loans it can usually be removed once the balance reaches 80% of the home value, and it must end at 78%.</dd>
          <dt data-i18n="index.q4">Does an extra payment really save money?</dt>
          <dd data-i18n="index.a4">Yes, because the extra amount goes straight to principal and every later month charges interest on a smaller balance. The savings grow with the size of the extra payment and how early you start paying it.</dd>
        </dl>
        <p class="note" data-i18n="index.note">Estimates only. Not a loan offer or financial advice.</p>
      </div>`,
  script,
  jsonld: [
    {
      "@type": "WebApplication",
      "@id": "https://burrell001-max.github.io/calculatorpro/index.html#app",
      name: "Mortgage Calculator",
      url: "https://burrell001-max.github.io/calculatorpro/index.html",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: "Estimate a monthly mortgage payment with taxes, insurance and PMI, and see the amortization schedule."
    },
    {
      "@type": "FAQPage",
      "@id": "https://burrell001-max.github.io/calculatorpro/index.html#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How is the monthly mortgage payment calculated?",
          acceptedAnswer: { "@type": "Answer", text: "The payment on the loan itself uses the standard amortizing formula: the loan amount times the monthly rate, divided by one minus the rate compounded over the number of payments. Property tax, insurance, PMI, HOA dues and other costs are added on top and shown separately." }
        },
        {
          "@type": "Question",
          name: "Why is my payment mostly interest at the start?",
          acceptedAnswer: { "@type": "Answer", text: "Interest is charged on the balance you still owe. At the start the balance is close to the full loan amount, so interest takes most of the payment. As the balance falls, the interest portion shrinks and more of each payment goes to principal." }
        },
        {
          "@type": "Question",
          name: "What is PMI and when does it stop?",
          acceptedAnswer: { "@type": "Answer", text: "Private mortgage insurance protects the lender when the down payment is under 20%. On conventional loans it can usually be removed once the balance reaches 80% of the home value, and it must end at 78%." }
        },
        {
          "@type": "Question",
          name: "Does an extra payment really save money?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, because the extra amount goes straight to principal and every later month charges interest on a smaller balance. The savings grow with the size of the extra payment and how early you start paying it." }
        }
      ]
    }
  ]
};
