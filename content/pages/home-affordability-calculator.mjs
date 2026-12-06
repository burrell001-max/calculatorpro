/* Home Affordability Calculator page module. */

export const ui = {
  "afford.income": "Annual gross income",
  "afford.debts": "Monthly debt payments",
  "afford.down": "Down payment",
  "afford.rate": "Mortgage rate (%)",
  "afford.term": "Loan term (years)",
  "afford.tax": "Property tax (% of price per year)",
  "afford.ins": "Home insurance per year",
  "afford.hoa": "HOA fee per month",
  "afford.dti": "Target debt-to-income limit (%)",
  "afford.tableTitle": "What different debt-to-income limits allow",
  "afford.thLimit": "Back-end DTI limit",
  "afford.thPrice": "Maximum home price",
  "afford.thMonthly": "Total monthly payment",
  "afford.h2How": "How the maximum price is worked out",
  "afford.pHow": "The calculator starts from the monthly payment your income can support at your chosen debt-to-income limit. It subtracts your other debts, property tax, insurance and HOA dues, then works backwards from the remaining amount to the loan it can carry, and adds your down payment.",
  "afford.li1": "A lower debt-to-income limit means a smaller loan but more room in the budget each month.",
  "afford.li2": "Raising the down payment reduces the loan without changing the monthly limit, so it lifts the price you can afford.",
  "afford.li3": "Higher property taxes or HOA dues reduce the loan size, because they use part of the same monthly budget.",
  "afford.h2Limits": "Reading the DTI comparison",
  "afford.pLimits": "Lenders differ, but 28% for housing alone and 36% for all debt are long-standing guidelines. Many loans now allow a back-end ratio up to 43%, and some go higher with compensating factors such as strong credit or reserves.",
  "afford.h2Faq": "Frequently asked questions",
  "afford.q1": "Should I borrow the maximum I qualify for?",
  "afford.a1": "Not necessarily. The maximum leaves little slack for repairs, insurance increases or a change in income. Many buyers choose a payment that stays comfortable at a lower ratio.",
  "afford.q2": "Does the down payment change my DTI?",
  "afford.a2": "Not directly, because the ratio compares income with monthly payments. A larger down payment lowers the loan and the monthly payment, which in turn allows a higher price at the same ratio.",
  "afford.q3": "What costs are missing from this estimate?",
  "afford.a3": "Closing costs, moving costs, mortgage insurance if your down payment is small, and ongoing maintenance. Budget for those separately."
};

const PAGE_URL = "https://burrell001-max.github.io/calculatorpro/home-affordability-calculator.html";

export default {
  file: "home-affordability-calculator.html",
  page: "affordability",
  dict: "calc",
  title: "Home Affordability Calculator | CalculatorPro",
  desc: "Work out the maximum home price your income supports at a chosen debt-to-income limit, including taxes, insurance, HOA dues and your down payment.",
  h1: "Home Affordability Calculator",
  crumbs: [["Home", "index.html"], ["Financial", "index.html"], ["Home Affordability Calculator", null]],
  nav: "fin",
  group: "fin",
  print: true,
  ads: { leaderboard: true, sidebar: true },
  body: `<div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <div class="calc">
        <div class="panel">
          <div class="r"><label for="income" data-i18n="afford.income">Annual gross income</label><input class="s2" id="income" value="120000" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="debts" data-i18n="afford.debts">Monthly debt payments</label><input class="s2" id="debts" value="500" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="down" data-i18n="afford.down">Down payment</label><input class="s2" id="down" value="60000" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="rate" data-i18n="afford.rate">Mortgage rate (%)</label><input class="s2" id="rate" value="6.5" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="term" data-i18n="afford.term">Loan term (years)</label><input class="s2" id="term" value="30" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="tax" data-i18n="afford.tax">Property tax (% of price per year)</label><input class="s2" id="tax" value="1.2" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="ins" data-i18n="afford.ins">Home insurance per year</label><input class="s2" id="ins" value="1500" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="hoa" data-i18n="afford.hoa">HOA fee per month</label><input class="s2" id="hoa" value="0" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="dti" data-i18n="afford.dti">Target debt-to-income limit (%)</label><input class="s2" id="dti" value="36" inputmode="decimal" autocomplete="off"></div>
          <div class="btns"><button class="go" id="go" type="button" data-i18n="common.calculate">Calculate</button></div>
        </div>
        <div>
          <div class="pay" id="out"></div>
          <table class="cat"><tbody id="rs"></tbody></table>
        </div>
      </div>
      <p class="note" data-i18n="common.estimates">Estimates only. Not financial advice.</p>
      <h2 data-i18n="afford.tableTitle">What different debt-to-income limits allow</h2>
      <table class="cat">
        <thead><tr>
          <th data-i18n="afford.thLimit">Back-end DTI limit</th>
          <th data-i18n="afford.thPrice">Maximum home price</th>
          <th data-i18n="afford.thMonthly">Total monthly payment</th>
        </tr></thead>
        <tbody id="bands"></tbody>
      </table>
      <div class="txt">
        <h2 data-i18n="afford.h2How">How the maximum price is worked out</h2>
        <p data-i18n="afford.pHow">The calculator starts from the monthly payment your income can support at your chosen debt-to-income limit. It subtracts your other debts, property tax, insurance and HOA dues, then works backwards from the remaining amount to the loan it can carry, and adds your down payment.</p>
        <ul>
          <li data-i18n="afford.li1">A lower debt-to-income limit means a smaller loan but more room in the budget each month.</li>
          <li data-i18n="afford.li2">Raising the down payment reduces the loan without changing the monthly limit, so it lifts the price you can afford.</li>
          <li data-i18n="afford.li3">Higher property taxes or HOA dues reduce the loan size, because they use part of the same monthly budget.</li>
        </ul>
        <h2 data-i18n="afford.h2Limits">Reading the DTI comparison</h2>
        <p data-i18n="afford.pLimits">Lenders differ, but 28% for housing alone and 36% for all debt are long-standing guidelines. Many loans now allow a back-end ratio up to 43%, and some go higher with compensating factors such as strong credit or reserves.</p>
        <h2 data-i18n="afford.h2Faq">Frequently asked questions</h2>
        <dl class="faq">
          <dt data-i18n="afford.q1">Should I borrow the maximum I qualify for?</dt>
          <dd data-i18n="afford.a1">Not necessarily. The maximum leaves little slack for repairs, insurance increases or a change in income. Many buyers choose a payment that stays comfortable at a lower ratio.</dd>
          <dt data-i18n="afford.q2">Does the down payment change my DTI?</dt>
          <dd data-i18n="afford.a2">Not directly, because the ratio compares income with monthly payments. A larger down payment lowers the loan and the monthly payment, which in turn allows a higher price at the same ratio.</dd>
          <dt data-i18n="afford.q3">What costs are missing from this estimate?</dt>
          <dd data-i18n="afford.a3">Closing costs, moving costs, mortgage insurance if your down payment is small, and ongoing maintenance. Budget for those separately.</dd>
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
  var usd = function (n) {
    if (window.CP && window.CP.formatMoney) return window.CP.formatMoney(n, 0);
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(isFinite(n) ? n : 0);
  };
  var num = function (id) {
    var raw = String($(id).value);
    var v = window.CP && window.CP.parseNumber ? window.CP.parseNumber(raw) : parseFloat(raw.replace(/[$,]/g, ""));
    return isFinite(v) && v > 0 ? v : 0;
  };
  /* Paced announcement: the price updates on every keystroke, the spoken copy
     waits until typing pauses (see CP.announce). */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  function afford(income, debts, down, rate, termYears, taxPct, ins, hoa, dti) {
    var monthlyIncome = income / 12;
    if (monthlyIncome <= 0 || dti <= 0) return null;
    var maxTotal = monthlyIncome * (dti / 100);
    var r = rate / 1200;
    var n = Math.max(12, Math.round(termYears * 12));
    var k = r ? r / (1 - Math.pow(1 + r, -n)) : 1 / n;
    var taxFactor = taxPct / 1200;
    var denom = k + taxFactor;
    if (denom <= 0) return null;
    var price = (maxTotal - debts - ins / 12 - hoa + down * k) / denom;
    if (!(price > 0)) price = 0;
    var loan = Math.max(0, price - down);
    var pi = loan * k;
    var tax = price * taxFactor;
    var total = pi + tax + ins / 12 + hoa;
    return { price: price, loan: loan, pi: pi, tax: tax, ins: ins / 12, hoa: hoa, total: total, maxTotal: maxTotal };
  }
  /* Deep links: ?income=120000&down=60000&rate=6.5&dti=36 fills the form. */
  var PARAMS = [["income", "income"], ["debts", "debts"], ["down", "down"], ["rate", "rate"], ["term", "term"], ["tax", "tax"], ["insurance", "ins"], ["hoa", "hoa"], ["dti", "dti"]];
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var income = num("income"), debts = num("debts"), down = num("down"),
      rate = num("rate"), term = num("term"), taxPct = num("tax"),
      ins = num("ins"), hoa = num("hoa"), dti = Math.min(60, num("dti"));
    if (income <= 0 || dti <= 0) {
      var empty = T("Enter your income and a debt-to-income limit to see an affordable price.");
      $("out").textContent = empty;
      $("rs").innerHTML = "";
      $("bands").innerHTML = "";
      say(empty, now);
      return;
    }
    var a = afford(income, debts, down, rate, term, taxPct, ins, hoa, dti);
    if (!a) {
      var noRoom = T("The current debts and costs leave no room for a mortgage payment.");
      $("out").textContent = noRoom;
      $("rs").innerHTML = "";
      $("bands").innerHTML = "";
      say(noRoom, now);
      return;
    }
    $("out").innerHTML = T("You can afford about {0}", [usd(a.price)]) +
      "<small>" + T("At a {0}% debt-to-income limit", [Math.round(dti)]) + "</small>";
    say(T("You can afford about {0}", [usd(a.price)]) + ". " +
      T("At a {0}% debt-to-income limit", [Math.round(dti)]), now);
    var rows = [
      [T("Maximum home price"), usd(a.price)],
      [T("Loan amount"), usd(a.loan)],
      [T("Down payment"), usd(down)],
      [T("Monthly principal and interest"), usd(a.pi)],
      [T("Property tax per month"), usd(a.tax)],
      [T("Home insurance per month"), usd(a.ins)],
      [T("HOA fee per month"), usd(a.hoa)],
      [T("Total monthly housing payment"), usd(a.total)],
      [T("Monthly payment allowed at this limit"), usd(a.maxTotal)],
      [T("Income left after housing and debts"), usd(income / 12 - a.total - debts)]
    ];
    $("rs").innerHTML = rows.map(function (row) {
      return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>";
    }).join("");
    $("bands").innerHTML = [28, 36, 43].map(function (limit) {
      var b = afford(income, debts, down, rate, term, taxPct, ins, hoa, limit);
      var price = b ? usd(b.price) : usd(0);
      var monthly = b ? usd(b.total) : usd(0);
      return "<tr><td>" + T("{0}% of income", [limit]) + "</td><td>" + price + "</td><td>" + monthly + "</td></tr>";
    }).join("");
  }
  $("go").addEventListener("click", function () { calc(true); });
  ["income", "debts", "down", "rate", "term", "tax", "ins", "hoa", "dti"].forEach(function (id) {
    $(id).addEventListener("input", function () { calc(false); });
  });
  calc();
});`,
  jsonld: [
    {
      "@type": "WebApplication",
      "@id": PAGE_URL + "#app",
      name: "Home Affordability Calculator",
      url: PAGE_URL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      description: "Estimate the maximum home price your income supports at a chosen debt-to-income limit, including taxes, insurance, HOA dues and down payment.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: "en"
    },
    {
      "@type": "FAQPage",
      "@id": PAGE_URL + "#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Should I borrow the maximum I qualify for?",
          acceptedAnswer: { "@type": "Answer", text: "Not necessarily. The maximum leaves little slack for repairs, insurance increases or a change in income. Many buyers choose a payment that stays comfortable at a lower ratio." }
        },
        {
          "@type": "Question",
          name: "Does the down payment change my DTI?",
          acceptedAnswer: { "@type": "Answer", text: "Not directly, because the ratio compares income with monthly payments. A larger down payment lowers the loan and the monthly payment, which in turn allows a higher price at the same ratio." }
        },
        {
          "@type": "Question",
          name: "What costs are missing from this estimate?",
          acceptedAnswer: { "@type": "Answer", text: "Closing costs, moving costs, mortgage insurance if your down payment is small, and ongoing maintenance. Budget for those separately." }
        }
      ]
    }
  ]
};
