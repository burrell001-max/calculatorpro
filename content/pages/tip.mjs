/* Tip calculator. */
export const ui = {
  "tip.lead": "Work out a tip and split the bill between any number of people. Enter the bill, choose a percentage and enter how many people are paying.",
  "tip.bill": "Bill amount",
  "tip.tip": "Tip",
  "tip.split": "Split between",
  "tip.people": "people",
  "tip.h2How": "How to choose a tip",
  "tip.pHow": "In the United States, 15 to 20 percent is the usual range for table service, with 20 percent common where service was good. Check the bill first: some restaurants add a service charge or a large-party gratuity, and tipping on top of that means paying twice.",
  "tip.h2Split": "Splitting the bill",
  "tip.pSplit": "Splitting evenly is only fair when everyone ordered something similar. If one person had the steak and another had soup, split by item and tip on the total. The calculator shows the tip per person and the total per person so the group can settle up quickly.",
  "tip.h2Elsewhere": "Tipping elsewhere",
  "tip.pElsewhere": "Tipping customs vary widely. In much of Europe and Asia service is included and rounding up is enough; in Canada the range is similar to the US. When you travel, follow local practice rather than the number you use at home.",
  "tip.note": "Check your bill for a service charge before adding a tip."
};

const script = `document.addEventListener("DOMContentLoaded", function () {
  var $ = function (i) { return document.getElementById(i); };
  var T = function (s, a) { return window.CP ? window.CP.T(s, a) : s; };
  var n = function (i) {
    var raw = String($(i).value);
    var v = window.CP && window.CP.parseNumber ? window.CP.parseNumber(raw) : parseFloat(raw);
    return Math.max(0, v || 0);
  };
  var m = function (x) { return window.CP && window.CP.formatMoney ? window.CP.formatMoney(x, 2) : "$" + Number(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  /* Paced announcement: the total is visible on every keystroke, the spoken
     copy waits until typing pauses (see CP.announce). */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  /* Deep links: ?bill=85.50&tip=18&people=2 fills the form. */
  var PARAMS = [["bill", "b"], ["tip", "t"], ["people", "p"]];
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var b = n("b"), t = b * n("t") / 100, p = Math.max(1, Math.round(n("p")));
    var msg = T("Total: {0}", [m(b + t)]);
    $("out").textContent = msg;
    say(msg, now);
    var rows = [
      ["Tip amount", t],
      ["Total with tip", b + t],
      ["Tip per person", t / p],
      ["Total per person", (b + t) / p]
    ];
    $("rs").innerHTML = rows.map(function (r) { return "<tr><td>" + T(r[0]) + "</td><td>" + m(r[1]) + "</td></tr>"; }).join("");
  }
  $("go").addEventListener("click", function () { calc(true); });
  Array.prototype.forEach.call(document.querySelectorAll("input"), function (e) { e.addEventListener("input", function () { calc(false); }); });
  calc();
});`;

export default {
  file: "tip.html",
  page: "tip",
  dict: "calc",
  title: "Tip Calculator | CalculatorPro",
  desc: "Calculate a tip and split the bill per person. Enter the bill, pick a percentage and see the tip, the total and each person's share.",
  h1: "Tip Calculator",
  crumbs: [["Home", "index.html"], ["Other", "other-calculator.html"], ["Tip Calculator", null]],
  nav: "oth",
  group: "oth",
  print: true,
  ads: { leaderboard: true, sidebar: true },
  body: `<p data-i18n="tip.lead">Work out a tip and split the bill between any number of people. Enter the bill, choose a percentage and enter how many people are paying.</p>
      <div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <div class="calc">
        <div class="panel">
          <div class="r"><label for="b" data-i18n="tip.bill">Bill amount</label><input class="s2" id="b" value="85.50" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="t" data-i18n="tip.tip">Tip</label><input id="t" value="18" inputmode="decimal" autocomplete="off"><span>%</span></div>
          <div class="r"><label for="p" data-i18n="tip.split">Split between</label><input id="p" value="2" inputmode="numeric" autocomplete="off"><span data-i18n="tip.people">people</span></div>
          <div class="btns"><button class="go" id="go" type="button" data-i18n="common.calculate">Calculate</button></div>
        </div>
        <div>
          <div class="pay" id="out"></div>
          <table class="cat"><tbody id="rs"></tbody></table>
        </div>
      </div>
      <p class="note" data-i18n="tip.note">Check your bill for a service charge before adding a tip.</p>
      <div class="txt">
        <h2 data-i18n="tip.h2How">How to choose a tip</h2>
        <p data-i18n="tip.pHow">In the United States, 15 to 20 percent is the usual range for table service, with 20 percent common where service was good. Check the bill first: some restaurants add a service charge or a large-party gratuity, and tipping on top of that means paying twice.</p>
        <h2 data-i18n="tip.h2Split">Splitting the bill</h2>
        <p data-i18n="tip.pSplit">Splitting evenly is only fair when everyone ordered something similar. If one person had the steak and another had soup, split by item and tip on the total. The calculator shows the tip per person and the total per person so the group can settle up quickly.</p>
        <h2 data-i18n="tip.h2Elsewhere">Tipping elsewhere</h2>
        <p data-i18n="tip.pElsewhere">Tipping customs vary widely. In much of Europe and Asia service is included and rounding up is enough; in Canada the range is similar to the US. When you travel, follow local practice rather than the number you use at home.</p>
      </div>`,
  script,
  jsonld: [{
    "@type": "WebApplication",
    "@id": "https://burrell001-max.github.io/calculatorpro/tip.html#app",
    name: "Tip Calculator",
    url: "https://burrell001-max.github.io/calculatorpro/tip.html",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  }]
};
