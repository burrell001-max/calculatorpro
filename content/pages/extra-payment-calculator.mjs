/* Extra Payment & Amortization Calculator page module. */

export const ui = {
  "extra.loan": "Loan amount",
  "extra.rate": "Interest rate (%)",
  "extra.term": "Loan term (years)",
  "extra.extra": "Extra monthly payment",
  "extra.schedTitle": "Yearly amortization with your extra payment",
  "extra.thYear": "Year",
  "extra.thInterest": "Interest",
  "extra.thPrincipal": "Principal",
  "extra.thBalance": "Ending balance",
  "extra.h2How": "How extra principal payments work",
  "extra.pHow": "Every month your payment covers the interest on what you still owe, and whatever is left goes to principal. An extra payment is applied straight to principal, so the balance falls faster and every future month charges a little less interest.",
  "extra.h3Why": "Why a small extra payment matters so much",
  "extra.liWhy1": "Interest is charged on the remaining balance, so principal paid early removes interest for the rest of the loan term.",
  "extra.liWhy2": "Because the loan ends sooner, the last years of payments disappear entirely.",
  "extra.liWhy3": "The effect compounds: a modest extra amount for the whole term usually saves far more than one large lump sum near the end.",
  "extra.h2Show": "What the results show",
  "extra.pShow": "The calculator compares two schedules that use the same loan, rate and term. One pays the required amount every month. The other adds your extra amount to principal. It reports the interest saved, the months removed from the loan, the new payoff date and a year-by-year schedule.",
  "extra.liShow1": "Months saved compares the number of payments in each schedule.",
  "extra.liShow2": "Interest saved is the difference between total interest in both schedules, not the extra money you paid.",
  "extra.liShow3": "The payoff date uses today's month as the first payment month.",
  "extra.h2Faq": "Frequently asked questions",
  "extra.q1": "Should I pay extra every month or in one lump sum?",
  "extra.a1": "Monthly extra payments usually win because the money reaches principal earlier and stops interest from accruing on that amount. A lump sum helps most when it is paid early in the loan.",
  "extra.q2": "Does an extra payment skip a required payment?",
  "extra.a2": "No. The extra amount is added on top of the required payment. Always tell your servicer that the extra money should go to principal.",
  "extra.q3": "Is paying extra always the right choice?",
  "extra.a3": "Not necessarily. Compare the interest you save with the return you could earn elsewhere, and check whether your loan has a prepayment penalty. Keep an emergency fund first."
};

const PAGE_URL = "https://burrell001-max.github.io/calculatorpro/extra-payment-calculator.html";

export default {
  file: "extra-payment-calculator.html",
  page: "extra-payment",
  dict: "calc",
  title: "Extra Payment Calculator | CalculatorPro",
  desc: "See how extra monthly principal payments shorten your mortgage, cut total interest and move up your payoff date, with a year-by-year schedule.",
  h1: "Extra Payment Calculator",
  crumbs: [["Home", "index.html"], ["Financial", "index.html"], ["Extra Payment Calculator", null]],
  nav: "fin",
  group: "fin",
  print: true,
  ads: { leaderboard: true, sidebar: true },
  body: `<div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <div class="calc">
        <div class="panel">
          <div class="r"><label for="loan" data-i18n="extra.loan">Loan amount</label><input class="s2" id="loan" value="320000" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="rate" data-i18n="extra.rate">Interest rate (%)</label><input class="s2" id="rate" value="6.5" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="term" data-i18n="extra.term">Loan term (years)</label><input class="s2" id="term" value="30" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="extra" data-i18n="extra.extra">Extra monthly payment</label><input class="s2" id="extra" value="300" inputmode="decimal" autocomplete="off"></div>
          <div class="btns"><button class="go" id="go" type="button" data-i18n="common.calculate">Calculate</button></div>
        </div>
        <div>
          <div class="pay" id="out"></div>
          <table class="cat"><tbody id="rs"></tbody></table>
        </div>
      </div>
      <p class="note" data-i18n="common.estimates">Estimates only. Not financial advice.</p>
      <h2 data-i18n="extra.schedTitle">Yearly amortization with your extra payment</h2>
      <div class="sc">
        <table class="cat">
          <thead><tr>
            <th data-i18n="extra.thYear">Year</th>
            <th data-i18n="extra.thInterest">Interest</th>
            <th data-i18n="extra.thPrincipal">Principal</th>
            <th data-i18n="extra.thBalance">Ending balance</th>
          </tr></thead>
          <tbody id="sched"></tbody>
        </table>
      </div>
      <div class="txt">
        <h2 data-i18n="extra.h2How">How extra principal payments work</h2>
        <p data-i18n="extra.pHow">Every month your payment covers the interest on what you still owe, and whatever is left goes to principal. An extra payment is applied straight to principal, so the balance falls faster and every future month charges a little less interest.</p>
        <h3 data-i18n="extra.h3Why">Why a small extra payment matters so much</h3>
        <ul>
          <li data-i18n="extra.liWhy1">Interest is charged on the remaining balance, so principal paid early removes interest for the rest of the loan term.</li>
          <li data-i18n="extra.liWhy2">Because the loan ends sooner, the last years of payments disappear entirely.</li>
          <li data-i18n="extra.liWhy3">The effect compounds: a modest extra amount for the whole term usually saves far more than one large lump sum near the end.</li>
        </ul>
        <h2 data-i18n="extra.h2Show">What the results show</h2>
        <p data-i18n="extra.pShow">The calculator compares two schedules that use the same loan, rate and term. One pays the required amount every month. The other adds your extra amount to principal. It reports the interest saved, the months removed from the loan, the new payoff date and a year-by-year schedule.</p>
        <ul>
          <li data-i18n="extra.liShow1">Months saved compares the number of payments in each schedule.</li>
          <li data-i18n="extra.liShow2">Interest saved is the difference between total interest in both schedules, not the extra money you paid.</li>
          <li data-i18n="extra.liShow3">The payoff date uses today's month as the first payment month.</li>
        </ul>
        <h2 data-i18n="extra.h2Faq">Frequently asked questions</h2>
        <dl class="faq">
          <dt data-i18n="extra.q1">Should I pay extra every month or in one lump sum?</dt>
          <dd data-i18n="extra.a1">Monthly extra payments usually win because the money reaches principal earlier and stops interest from accruing on that amount. A lump sum helps most when it is paid early in the loan.</dd>
          <dt data-i18n="extra.q2">Does an extra payment skip a required payment?</dt>
          <dd data-i18n="extra.a2">No. The extra amount is added on top of the required payment. Always tell your servicer that the extra money should go to principal.</dd>
          <dt data-i18n="extra.q3">Is paying extra always the right choice?</dt>
          <dd data-i18n="extra.a3">Not necessarily. Compare the interest you save with the return you could earn elsewhere, and check whether your loan has a prepayment penalty. Keep an emergency fund first.</dd>
        </dl>
      </div>`,
  script: `document.addEventListener("DOMContentLoaded", function () {
  var T = function (s, a) {
    if (window.CP) return window.CP.T(s, a);
    if (!a) return s;
    for (var i = 0; i < a.length; i++) s = s.split("{" + i + "}").join(a[i]);
    return s;
  };
  var $ = function (id) { return document.getElementById(id); };
  var usd = function (n, exact) {
    if (window.CP && window.CP.formatMoney) return window.CP.formatMoney(n, exact ? 2 : 0);
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: exact ? 2 : 0, maximumFractionDigits: exact ? 2 : 0 }).format(isFinite(n) ? n : 0);
  };
  var num = function (id) {
    var raw = String($(id).value);
    var v = window.CP && window.CP.parseNumber ? window.CP.parseNumber(raw) : parseFloat(raw.replace(/[$,]/g, ""));
    return isFinite(v) && v > 0 ? v : 0;
  };
  /* Paced announcement: the numbers update on every keystroke, the spoken copy
     waits until typing pauses (see CP.announce). */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  var monthYear = function (d) {
    var lang = document.documentElement.lang || "en";
    try { return d.toLocaleDateString(lang, { month: "short", year: "numeric" }); }
    catch (e) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2); }
  };
  function payoff(L, r, pay, cap) {
    var b = L, m = 0, interest = 0, rows = [], yi = 0, yp = 0;
    while (b > 0.005 && m < cap) {
      var i = b * r;
      var p = Math.min(b, pay - i);
      if (!(p > 0)) return null;
      b -= p;
      interest += i;
      yi += i;
      yp += p;
      m++;
      if (m % 12 === 0 || b <= 0.005) {
        rows.push([Math.ceil(m / 12), yi, yp, Math.max(0, b)]);
        yi = 0;
        yp = 0;
      }
    }
    if (yi > 0 || yp > 0) rows.push([Math.ceil(m / 12), yi, yp, Math.max(0, b)]);
    return { months: m, interest: interest, rows: rows, balance: Math.max(0, b) };
  }
  /* Deep links: ?loan=320000&rate=6.5&term=30&extra=300 fills the form. */
  var PARAMS = [["loan", "loan"], ["rate", "rate"], ["term", "term"], ["extra", "extra"]];
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var L = num("loan"), rate = num("rate"), years = num("term"), extra = num("extra");
    var n = Math.max(12, Math.round(years * 12));
    var r = rate / 1200;
    if (L <= 0) {
      var empty = T("Enter a loan amount to see the schedule.");
      $("out").textContent = empty;
      $("rs").innerHTML = "";
      $("sched").innerHTML = "";
      say(empty, now);
      return;
    }
    var pi = r ? (L * r) / (1 - Math.pow(1 + r, -n)) : L / n;
    var base = payoff(L, r, pi, 1200);
    if (!base) {
      var small = T("The payment is too small to pay off this loan.");
      $("out").textContent = small;
      $("rs").innerHTML = "";
      $("sched").innerHTML = "";
      say(small, now);
      return;
    }
    var faster = extra > 0 ? (payoff(L, r, pi + extra, 1200) || base) : base;
    var savedMonths = Math.max(0, base.months - faster.months);
    var savedInterest = Math.max(0, base.interest - faster.interest);
    var y = Math.floor(faster.months / 12), mo = faster.months % 12;
    var end = new Date();
    end.setDate(1);
    end.setMonth(end.getMonth() + faster.months);
    $("out").innerHTML = T("New monthly payment: {0}", [usd(pi + extra, true)]) +
      "<small>" + T("Paid off in {0} years and {1} months", [y, mo]) + "</small>";
    say(T("New monthly payment: {0}", [usd(pi + extra, true)]) + ". " +
      T("Paid off in {0} years and {1} months", [y, mo]), now);
    var rows = [
      [T("Monthly payment without extra"), usd(pi, true)],
      [T("Extra amount to principal each month"), usd(extra, true)],
      [T("Monthly payment with extra"), usd(pi + extra, true)],
      [T("Payoff time with extra payments"), T("{0} years and {1} months", [y, mo])],
      [T("Payments saved"), String(savedMonths)],
      [T("Interest without extra payments"), usd(base.interest)],
      [T("Interest with extra payments"), usd(faster.interest)],
      [T("Interest saved"), usd(savedInterest)],
      [T("Total paid with extra payments"), usd(L + faster.interest)],
      [T("New payoff date"), monthYear(end)]
    ];
    $("rs").innerHTML = rows.map(function (row) {
      return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>";
    }).join("");
    $("sched").innerHTML = faster.rows.map(function (row) {
      return "<tr><td>" + row[0] + "</td><td>" + usd(row[1]) + "</td><td>" + usd(row[2]) + "</td><td>" + usd(row[3]) + "</td></tr>";
    }).join("");
  }
  $("go").addEventListener("click", function () { calc(true); });
  ["loan", "rate", "term", "extra"].forEach(function (id) { $(id).addEventListener("input", function () { calc(false); }); });
  calc();
});`,
  jsonld: [
    {
      "@type": "WebApplication",
      "@id": PAGE_URL + "#app",
      name: "Extra Payment Calculator",
      url: PAGE_URL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      description: "Compare a mortgage schedule with and without extra monthly principal payments, including interest saved and the new payoff date.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: "en"
    },
    {
      "@type": "FAQPage",
      "@id": PAGE_URL + "#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Should I pay extra every month or in one lump sum?",
          acceptedAnswer: { "@type": "Answer", text: "Monthly extra payments usually win because the money reaches principal earlier and stops interest from accruing on that amount. A lump sum helps most when it is paid early in the loan." }
        },
        {
          "@type": "Question",
          name: "Does an extra payment skip a required payment?",
          acceptedAnswer: { "@type": "Answer", text: "No. The extra amount is added on top of the required payment. Always tell your servicer that the extra money should go to principal." }
        },
        {
          "@type": "Question",
          name: "Is paying extra always the right choice?",
          acceptedAnswer: { "@type": "Answer", text: "Not necessarily. Compare the interest you save with the return you could earn elsewhere, and check whether your loan has a prepayment penalty. Keep an emergency fund first." }
        }
      ]
    }
  ]
};
