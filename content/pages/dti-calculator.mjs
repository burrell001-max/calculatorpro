/* Debt-to-Income (DTI) Ratio Calculator page module. */

export const ui = {
  "dti.income": "Gross monthly income",
  "dti.housing": "Monthly housing payment",
  "dti.debts": "Other monthly debt payments",
  "dti.h2What": "How debt-to-income is calculated",
  "dti.pWhat": "Lenders add up your minimum monthly debt payments and divide the total by your gross monthly income, before tax. The front-end ratio counts housing only. The back-end ratio counts housing plus every other debt.",
  "dti.li1": "Housing includes principal, interest, property tax, homeowners insurance and HOA dues.",
  "dti.li2": "Other debts include car loans, student loans, credit card minimums, personal loans and child support.",
  "dti.li3": "Living costs such as groceries, utilities and subscriptions are not part of the ratio.",
  "dti.h2Why": "Why lenders care",
  "dti.pWhy": "The ratio estimates how much of your income is already committed. A lower ratio leaves room for a new payment and for the surprises that come with owning a home, so a lower ratio usually means more loan options and better pricing.",
  "dti.tableTitle": "Common back-end debt-to-income ranges",
  "dti.thBand": "Back-end DTI",
  "dti.thMeaning": "What it usually means",
  "dti.b1": "36% or less",
  "dti.m1": "Comfortable for most lenders. Many loans are approved at this level without extra conditions.",
  "dti.b2": "37% to 43%",
  "dti.m2": "Common for qualified buyers, especially with strong credit or a larger down payment.",
  "dti.b3": "44% to 50%",
  "dti.m3": "Possible with some lenders, but expect extra documentation and higher pricing.",
  "dti.b4": "Over 50%",
  "dti.m4": "Above the limits of most standard mortgages. Reduce debts or raise income before applying.",
  "dti.h2Faq": "Frequently asked questions",
  "dti.q1": "Should I use gross or net income?",
  "dti.a1": "Use gross income, the amount before tax and other deductions. Lenders calculate the ratio on gross income.",
  "dti.q2": "Which number matters more, front-end or back-end?",
  "dti.a2": "The back-end ratio matters more because it includes all your debts. Many loans are judged against the back-end figure, with the front-end ratio used as a check.",
  "dti.q3": "Does paying off a card before applying help?",
  "dti.a3": "Yes. Closing an account or paying a balance to zero can lower the minimum payment counted in the ratio. Ask the lender to exclude debts that will be paid off at closing."
};

const PAGE_URL = "https://burrell001-max.github.io/calculatorpro/dti-calculator.html";

export default {
  file: "dti-calculator.html",
  page: "dti",
  dict: "calc",
  title: "Debt-to-Income (DTI) Calculator | CalculatorPro",
  desc: "Calculate your front-end and back-end debt-to-income ratios, see how lenders read them and find the maximum monthly debt at common limits.",
  h1: "Debt-to-Income (DTI) Calculator",
  crumbs: [["Home", "index.html"], ["Financial", "index.html"], ["Debt-to-Income Calculator", null]],
  nav: "fin",
  group: "fin",
  print: true,
  ads: { leaderboard: true, sidebar: true },
  body: `<div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <div class="calc">
        <div class="panel">
          <div class="r"><label for="income" data-i18n="dti.income">Gross monthly income</label><input class="s2" id="income" value="7000" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="housing" data-i18n="dti.housing">Monthly housing payment</label><input class="s2" id="housing" value="1900" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="debts" data-i18n="dti.debts">Other monthly debt payments</label><input class="s2" id="debts" value="450" inputmode="decimal" autocomplete="off"></div>
          <div class="btns"><button class="go" id="go" type="button" data-i18n="common.calculate">Calculate</button></div>
        </div>
        <div>
          <div class="pay" id="out"></div>
          <table class="cat"><tbody id="rs"></tbody></table>
        </div>
      </div>
      <p class="note" data-i18n="common.estimates">Estimates only. Not financial advice.</p>
      <h2 data-i18n="dti.tableTitle">Common back-end debt-to-income ranges</h2>
      <table class="cat">
        <thead><tr>
          <th data-i18n="dti.thBand">Back-end DTI</th>
          <th data-i18n="dti.thMeaning">What it usually means</th>
        </tr></thead>
        <tbody>
          <tr><td data-i18n="dti.b1">36% or less</td><td data-i18n="dti.m1">Comfortable for most lenders. Many loans are approved at this level without extra conditions.</td></tr>
          <tr><td data-i18n="dti.b2">37% to 43%</td><td data-i18n="dti.m2">Common for qualified buyers, especially with strong credit or a larger down payment.</td></tr>
          <tr><td data-i18n="dti.b3">44% to 50%</td><td data-i18n="dti.m3">Possible with some lenders, but expect extra documentation and higher pricing.</td></tr>
          <tr><td data-i18n="dti.b4">Over 50%</td><td data-i18n="dti.m4">Above the limits of most standard mortgages. Reduce debts or raise income before applying.</td></tr>
        </tbody>
      </table>
      <div class="txt">
        <h2 data-i18n="dti.h2What">How debt-to-income is calculated</h2>
        <p data-i18n="dti.pWhat">Lenders add up your minimum monthly debt payments and divide the total by your gross monthly income, before tax. The front-end ratio counts housing only. The back-end ratio counts housing plus every other debt.</p>
        <ul>
          <li data-i18n="dti.li1">Housing includes principal, interest, property tax, homeowners insurance and HOA dues.</li>
          <li data-i18n="dti.li2">Other debts include car loans, student loans, credit card minimums, personal loans and child support.</li>
          <li data-i18n="dti.li3">Living costs such as groceries, utilities and subscriptions are not part of the ratio.</li>
        </ul>
        <h2 data-i18n="dti.h2Why">Why lenders care</h2>
        <p data-i18n="dti.pWhy">The ratio estimates how much of your income is already committed. A lower ratio leaves room for a new payment and for the surprises that come with owning a home, so a lower ratio usually means more loan options and better pricing.</p>
        <h2 data-i18n="dti.h2Faq">Frequently asked questions</h2>
        <dl class="faq">
          <dt data-i18n="dti.q1">Should I use gross or net income?</dt>
          <dd data-i18n="dti.a1">Use gross income, the amount before tax and other deductions. Lenders calculate the ratio on gross income.</dd>
          <dt data-i18n="dti.q2">Which number matters more, front-end or back-end?</dt>
          <dd data-i18n="dti.a2">The back-end ratio matters more because it includes all your debts. Many loans are judged against the back-end figure, with the front-end ratio used as a check.</dd>
          <dt data-i18n="dti.q3">Does paying off a card before applying help?</dt>
          <dd data-i18n="dti.a3">Yes. Closing an account or paying a balance to zero can lower the minimum payment counted in the ratio. Ask the lender to exclude debts that will be paid off at closing.</dd>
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
  var pct = function (x) { return window.CP && window.CP.formatPercent ? window.CP.formatPercent(x, 1) : (Math.round(x * 10) / 10).toFixed(1) + "%"; };
  /* Paced announcement: the ratios show instantly, the spoken copy waits for a
     pause in typing (see CP.announce). */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  /* Deep links: ?income=7000&housing=1900&debts=450 fills the form. */
  var PARAMS = [["income", "income"], ["housing", "housing"], ["debts", "debts"]];
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var income = num("income"), housing = num("housing"), debts = num("debts");
    if (income <= 0) {
      var empty = T("Enter your gross monthly income to calculate the ratio.");
      $("out").textContent = empty;
      $("rs").innerHTML = "";
      say(empty, now);
      return;
    }
    var front = (housing / income) * 100;
    var back = ((housing + debts) / income) * 100;
    var left = income - housing - debts;
    var rating;
    if (back <= 36) rating = T("Comfortable for most lenders");
    else if (back <= 43) rating = T("Within the range most loans allow");
    else if (back <= 50) rating = T("High, expect extra scrutiny");
    else rating = T("Above the limits of most standard loans");
    $("out").innerHTML = T("Back-end ratio: {0}", [pct(back)]) +
      "<small>" + T("Front-end ratio: {0}", [pct(front)]) + " · " + rating + "</small>";
    say(T("Back-end ratio: {0}", [pct(back)]) + ". " + T("Front-end ratio: {0}", [pct(front)]) + ". " + rating, now);
    var rows = [
      [T("Front-end ratio (housing only)"), pct(front)],
      [T("Back-end ratio (all debt)"), pct(back)],
      [T("Lender view"), rating],
      [T("Income left after housing and debts"), usd(left)],
      [T("Housing allowed at a 28% front-end limit"), usd(income * 0.28)],
      [T("Total debt allowed at a 36% back-end limit"), usd(income * 0.36)],
      [T("Total debt allowed at a 43% back-end limit"), usd(income * 0.43)],
      [T("Total debt allowed at a 50% back-end limit"), usd(income * 0.5)]
    ];
    $("rs").innerHTML = rows.map(function (row) {
      return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>";
    }).join("");
  }
  $("go").addEventListener("click", function () { calc(true); });
  ["income", "housing", "debts"].forEach(function (id) { $(id).addEventListener("input", function () { calc(false); }); });
  calc();
});`,
  jsonld: [
    {
      "@type": "WebApplication",
      "@id": PAGE_URL + "#app",
      name: "Debt-to-Income (DTI) Calculator",
      url: PAGE_URL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      description: "Calculate front-end and back-end debt-to-income ratios and the maximum monthly debt at common lender limits.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: "en"
    },
    {
      "@type": "FAQPage",
      "@id": PAGE_URL + "#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Should I use gross or net income?",
          acceptedAnswer: { "@type": "Answer", text: "Use gross income, the amount before tax and other deductions. Lenders calculate the ratio on gross income." }
        },
        {
          "@type": "Question",
          name: "Which number matters more, front-end or back-end?",
          acceptedAnswer: { "@type": "Answer", text: "The back-end ratio matters more because it includes all your debts. Many loans are judged against the back-end figure, with the front-end ratio used as a check." }
        },
        {
          "@type": "Question",
          name: "Does paying off a card before applying help?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. Closing an account or paying a balance to zero can lower the minimum payment counted in the ratio. Ask the lender to exclude debts that will be paid off at closing." }
        }
      ]
    }
  ]
};
