/* Rent vs. Buy Calculator page module. */

export const ui = {
  "rentbuy.price": "Home price",
  "rentbuy.down": "Down payment (%)",
  "rentbuy.rate": "Mortgage rate (%)",
  "rentbuy.term": "Loan term (years)",
  "rentbuy.tax": "Property tax (% of price per year)",
  "rentbuy.ins": "Home insurance per year",
  "rentbuy.hoa": "HOA fee per month",
  "rentbuy.maint": "Maintenance (% of price per year)",
  "rentbuy.rent": "Current monthly rent",
  "rentbuy.rentgrow": "Rent increase (% per year)",
  "rentbuy.appr": "Home appreciation (% per year)",
  "rentbuy.invest": "Investment return on savings (%)",
  "rentbuy.years": "Years to compare",
  "rentbuy.thYear": "Year",
  "rentbuy.thOwn": "Cost of owning",
  "rentbuy.thRent": "Rent",
  "rentbuy.thNetBuy": "Net cost of buying so far",
  "rentbuy.thRentPaid": "Rent paid so far",
  "rentbuy.tableTitle": "Year-by-year comparison",
  "rentbuy.h2How": "How this comparison works",
  "rentbuy.pHow": "The calculator builds two cash-flow streams for the same number of years. Buying includes the down payment, principal and interest, property tax, insurance, HOA dues, maintenance and the cost of selling at the end, minus the equity you walk away with. Renting includes rent that rises every year.",
  "rentbuy.h3Break": "Finding the break-even year",
  "rentbuy.pBreak": "In early years the cost of buying is high because of the down payment and selling costs. As rent climbs and the loan balance falls, the balance shifts. The break-even year is the first year the net cost of buying drops below the total rent paid.",
  "rentbuy.h2Left": "What the comparison leaves out",
  "rentbuy.li1": "Closing costs, title insurance and moving expenses at purchase.",
  "rentbuy.li2": "Income tax deductions for mortgage interest and property tax, which vary by country and situation.",
  "rentbuy.li3": "Capital gains tax when you sell, and the cost of repairs that a landlord would cover when you rent.",
  "rentbuy.li4": "Renters insurance versus homeowners insurance, and differences in utilities.",
  "rentbuy.h2Faq": "Frequently asked questions",
  "rentbuy.q1": "Is the home appreciation rate a forecast?",
  "rentbuy.a1": "No. It is an assumption you choose. Try 0%, 3% and 5% to see how much the answer depends on it before you decide.",
  "rentbuy.q2": "Why does renting win in some scenarios?",
  "rentbuy.a2": "Short time horizons, high prices relative to rent, and a high opportunity cost for the down payment all favour renting. Buying usually needs several years for the upfront costs to be absorbed.",
  "rentbuy.q3": "Does buying always build more wealth?",
  "rentbuy.a3": "No. Buying builds equity slowly at first because most early payments are interest. A renter who invests the difference can end up ahead, which is why the invested-savings comparison matters."
};

const PAGE_URL = "https://burrell001-max.github.io/calculatorpro/rent-vs-buy-calculator.html";

export default {
  file: "rent-vs-buy-calculator.html",
  page: "rent-vs-buy",
  dict: "calc",
  title: "Rent vs. Buy Calculator | CalculatorPro",
  desc: "Compare the true long-term cost of renting and buying a home, including taxes, insurance, maintenance, appreciation and the break-even year.",
  h1: "Rent vs. Buy Calculator",
  crumbs: [["Home", "index.html"], ["Financial", "index.html"], ["Rent vs. Buy Calculator", null]],
  nav: "fin",
  group: "fin",
  print: true,
  ads: { leaderboard: true, sidebar: true },
  body: `<div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <div class="calc">
        <div class="panel">
          <div class="r"><label for="price" data-i18n="rentbuy.price">Home price</label><input class="s2" id="price" value="400000" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="down" data-i18n="rentbuy.down">Down payment (%)</label><input class="s2" id="down" value="20" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="rate" data-i18n="rentbuy.rate">Mortgage rate (%)</label><input class="s2" id="rate" value="6.5" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="term" data-i18n="rentbuy.term">Loan term (years)</label><input class="s2" id="term" value="30" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="tax" data-i18n="rentbuy.tax">Property tax (% of price per year)</label><input class="s2" id="tax" value="1.2" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="ins" data-i18n="rentbuy.ins">Home insurance per year</label><input class="s2" id="ins" value="1500" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="hoa" data-i18n="rentbuy.hoa">HOA fee per month</label><input class="s2" id="hoa" value="0" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="maint" data-i18n="rentbuy.maint">Maintenance (% of price per year)</label><input class="s2" id="maint" value="1" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="rent" data-i18n="rentbuy.rent">Current monthly rent</label><input class="s2" id="rent" value="2200" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="rentgrow" data-i18n="rentbuy.rentgrow">Rent increase (% per year)</label><input class="s2" id="rentgrow" value="3" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="appr" data-i18n="rentbuy.appr">Home appreciation (% per year)</label><input class="s2" id="appr" value="3" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="invest" data-i18n="rentbuy.invest">Investment return on savings (%)</label><input class="s2" id="invest" value="5" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="years" data-i18n="rentbuy.years">Years to compare</label><input class="s2" id="years" value="10" inputmode="decimal" autocomplete="off"></div>
          <div class="btns"><button class="go" id="go" type="button" data-i18n="common.calculate">Calculate</button></div>
        </div>
        <div>
          <div class="pay" id="out"></div>
          <table class="cat"><tbody id="rs"></tbody></table>
        </div>
      </div>
      <p class="note" data-i18n="common.estimates">Estimates only. Not financial advice.</p>
      <h2 data-i18n="rentbuy.tableTitle">Year-by-year comparison</h2>
      <div class="sc">
        <table class="cat">
          <thead><tr>
            <th data-i18n="rentbuy.thYear">Year</th>
            <th data-i18n="rentbuy.thOwn">Cost of owning</th>
            <th data-i18n="rentbuy.thRent">Rent</th>
            <th data-i18n="rentbuy.thNetBuy">Net cost of buying so far</th>
            <th data-i18n="rentbuy.thRentPaid">Rent paid so far</th>
          </tr></thead>
          <tbody id="sched"></tbody>
        </table>
      </div>
      <div class="txt">
        <h2 data-i18n="rentbuy.h2How">How this comparison works</h2>
        <p data-i18n="rentbuy.pHow">The calculator builds two cash-flow streams for the same number of years. Buying includes the down payment, principal and interest, property tax, insurance, HOA dues, maintenance and the cost of selling at the end, minus the equity you walk away with. Renting includes rent that rises every year.</p>
        <h3 data-i18n="rentbuy.h3Break">Finding the break-even year</h3>
        <p data-i18n="rentbuy.pBreak">In early years the cost of buying is high because of the down payment and selling costs. As rent climbs and the loan balance falls, the balance shifts. The break-even year is the first year the net cost of buying drops below the total rent paid.</p>
        <h2 data-i18n="rentbuy.h2Left">What the comparison leaves out</h2>
        <ul>
          <li data-i18n="rentbuy.li1">Closing costs, title insurance and moving expenses at purchase.</li>
          <li data-i18n="rentbuy.li2">Income tax deductions for mortgage interest and property tax, which vary by country and situation.</li>
          <li data-i18n="rentbuy.li3">Capital gains tax when you sell, and the cost of repairs that a landlord would cover when you rent.</li>
          <li data-i18n="rentbuy.li4">Renters insurance versus homeowners insurance, and differences in utilities.</li>
        </ul>
        <h2 data-i18n="rentbuy.h2Faq">Frequently asked questions</h2>
        <dl class="faq">
          <dt data-i18n="rentbuy.q1">Is the home appreciation rate a forecast?</dt>
          <dd data-i18n="rentbuy.a1">No. It is an assumption you choose. Try 0%, 3% and 5% to see how much the answer depends on it before you decide.</dd>
          <dt data-i18n="rentbuy.q2">Why does renting win in some scenarios?</dt>
          <dd data-i18n="rentbuy.a2">Short time horizons, high prices relative to rent, and a high opportunity cost for the down payment all favour renting. Buying usually needs several years for the upfront costs to be absorbed.</dd>
          <dt data-i18n="rentbuy.q3">Does buying always build more wealth?</dt>
          <dd data-i18n="rentbuy.a3">No. Buying builds equity slowly at first because most early payments are interest. A renter who invests the difference can end up ahead, which is why the invested-savings comparison matters.</dd>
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
  /* Paced announcement: the comparison updates on every keystroke, the spoken
     copy waits until typing pauses (see CP.announce). */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  /* Deep links: ?price=400000&down=20&rate=6.5&rent=2200 fills the form. */
  var PARAMS = [["price", "price"], ["down", "down"], ["rate", "rate"], ["term", "term"], ["tax", "tax"],
    ["insurance", "ins"], ["hoa", "hoa"], ["maintenance", "maint"], ["rent", "rent"],
    ["rentincrease", "rentgrow"], ["appreciation", "appr"], ["investreturn", "invest"], ["years", "years"]];
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var price = num("price"), downPct = Math.min(100, num("down")), rate = num("rate"),
      term = num("term"), taxPct = num("tax"), ins = num("ins"), hoa = num("hoa"),
      maintPct = num("maint"), rent = num("rent"), rentGrow = num("rentgrow"),
      appr = num("appr"), invest = num("invest"),
      years = Math.max(1, Math.min(40, Math.round(num("years"))));
    if (price <= 0) {
      var empty = T("Enter a home price to compare renting and buying.");
      $("out").textContent = empty;
      $("rs").innerHTML = "";
      $("sched").innerHTML = "";
      say(empty, now);
      return;
    }
    var down = price * downPct / 100;
    var loan = Math.max(0, price - down);
    var n = Math.max(12, Math.round(term * 12));
    var r = rate / 1200;
    var pi = loan > 0 ? (r ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n) : 0;
    var taxMonthly = price * taxPct / 1200;
    var insMonthly = ins / 12;
    var maintMonthly = price * maintPct / 1200;
    var monthlyOwn = pi + taxMonthly + insMonthly + hoa + maintMonthly;

    var bal = loan, cumOwn = 0, cumRent = 0, curRent = rent, rows = [], breakEven = 0;
    for (var y = 1; y <= years; y++) {
      var yearOwn = 0, yearRent = 0;
      for (var m = 0; m < 12; m++) {
        var piPart = bal > 0.005 ? pi : 0;
        var interest = bal * r;
        var princ = Math.min(bal, Math.max(0, piPart - interest));
        bal = Math.max(0, bal - princ);
        yearOwn += piPart + taxMonthly + insMonthly + hoa + maintMonthly;
      }
      yearRent = curRent * 12;
      curRent = curRent * (1 + rentGrow / 100);
      cumOwn += yearOwn;
      cumRent += yearRent;
      var value = price * Math.pow(1 + appr / 100, y);
      var equity = value - value * 0.06 - bal;
      var netBuy = down + cumOwn - equity;
      if (!breakEven && netBuy < cumRent) breakEven = y;
      rows.push([y, usd(yearOwn), usd(yearRent), usd(netBuy), usd(cumRent)]);
    }
    var finalValue = price * Math.pow(1 + appr / 100, years);
    var sellCost = finalValue * 0.06;
    var finalEquity = finalValue - sellCost - bal;
    var netBuyTotal = down + cumOwn - finalEquity;
    var netRentTotal = cumRent;
    var diff = netRentTotal - netBuyTotal;
    var oppCost = down * (Math.pow(1 + invest / 100, years) - 1);

    var verdict = diff >= 0
      ? T("Buying is cheaper by {0}", [usd(diff)])
      : T("Renting is cheaper by {0}", [usd(-diff)]);
    $("out").innerHTML = verdict +
      "<small>" + T("Over {0} years", [years]) + "</small>";
    say(verdict + ". " + T("Over {0} years", [years]), now);

    var summary = [
      [T("Monthly cost of owning"), usd(monthlyOwn, true)],
      [T("Monthly rent in year one"), usd(rent, true)],
      [T("Total cost of owning over the period"), usd(down + cumOwn)],
      [T("Total rent over the period"), usd(netRentTotal)],
      [T("Net cost of buying after selling"), usd(netBuyTotal)],
      [T("Net cost of renting"), usd(netRentTotal)],
      [T("Estimated home value at the end"), usd(finalValue)],
      [T("Loan balance at the end"), usd(bal)],
      [T("Equity if you sell"), usd(finalEquity)],
      [T("Return lost on the down payment if invested instead"), usd(oppCost)],
      [T("Break-even year"), breakEven ? T("Year {0}", [breakEven]) : T("None within {0} years", [years])]
    ];
    $("rs").innerHTML = summary.map(function (row) {
      return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>";
    }).join("");
    $("sched").innerHTML = rows.map(function (row) {
      return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td><td>" + row[2] + "</td><td>" + row[3] + "</td><td>" + row[4] + "</td></tr>";
    }).join("");
  }
  $("go").addEventListener("click", function () { calc(true); });
  ["price", "down", "rate", "term", "tax", "ins", "hoa", "maint", "rent", "rentgrow", "appr", "invest", "years"].forEach(function (id) {
    $(id).addEventListener("input", function () { calc(false); });
  });
  calc();
});`,
  jsonld: [
    {
      "@type": "WebApplication",
      "@id": PAGE_URL + "#app",
      name: "Rent vs. Buy Calculator",
      url: PAGE_URL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      description: "Compare the long-term cost of renting and buying a home, including taxes, insurance, maintenance, appreciation and the break-even year.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      inLanguage: "en"
    },
    {
      "@type": "FAQPage",
      "@id": PAGE_URL + "#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is the home appreciation rate a forecast?",
          acceptedAnswer: { "@type": "Answer", text: "No. It is an assumption you choose. Try 0%, 3% and 5% to see how much the answer depends on it before you decide." }
        },
        {
          "@type": "Question",
          name: "Why does renting win in some scenarios?",
          acceptedAnswer: { "@type": "Answer", text: "Short time horizons, high prices relative to rent, and a high opportunity cost for the down payment all favour renting. Buying usually needs several years for the upfront costs to be absorbed." }
        },
        {
          "@type": "Question",
          name: "Does buying always build more wealth?",
          acceptedAnswer: { "@type": "Answer", text: "No. Buying builds equity slowly at first because most early payments are interest. A renter who invests the difference can end up ahead, which is why the invested-savings comparison matters." }
        }
      ]
    }
  ]
};
