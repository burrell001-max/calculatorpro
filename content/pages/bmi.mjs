/* BMI calculator. */
export const ui = {
  "bmi.lead": "Body mass index compares your weight with your height. It is a screening number, not a diagnosis, and it does not distinguish muscle from fat.",
  "bmi.units": "Units",
  "bmi.us": "US (ft, lb)",
  "bmi.metric": "Metric (cm, kg)",
  "bmi.age": "Age",
  "bmi.height": "Height (ft, in)",
  "bmi.weight": "Weight",
  "bmi.thCategory": "Category",
  "bmi.thBmi": "BMI",
  "bmi.h2How": "How BMI is calculated",
  "bmi.pHow": "BMI is weight in kilograms divided by height in metres squared. The US version converts pounds to kilograms and feet and inches to metres first, so both unit systems give the same number.",
  "bmi.h2Bands": "What the bands mean",
  "bmi.pBands": "For adults, a BMI under 18.5 is classed as underweight, 18.5 to 24.9 as normal weight, 25 to 29.9 as overweight and 30 or above as obese. These cut-offs come from the World Health Organization and are used as a first screen, not a complete assessment.",
  "bmi.h2Limits": "Where BMI falls short",
  "bmi.pLimits": "BMI cannot tell how much of your weight is muscle, and it ignores where fat sits. Athletes often read as overweight, and older adults can read as normal while carrying low muscle mass. Children and pregnant people need different measures entirely.",
  "bmi.h2Healthy": "Healthy weight range",
  "bmi.pHealthy": "The healthy weight range shown with your result is the weight that would put you between BMI 18.5 and 24.9 at your height. It is a broad range, not a target for a single day.",
  "bmi.note": "BMI is a screening number only. It does not account for muscle, age or body shape. Talk to a health professional about your own health. Not medical advice."
};

const script = `document.addEventListener("DOMContentLoaded", function () {
  var $ = function (i) { return document.getElementById(i); };
  var T = function (s, a) { return window.CP ? window.CP.T(s, a) : s; };
  var C = [
    ["Underweight", "Under 18.5", 0, 18.5],
    ["Normal weight", "18.5 \\u2013 24.9", 18.5, 25],
    ["Overweight", "25 \\u2013 29.9", 25, 30],
    ["Obese", "30 and over", 30, 1e9]
  ];
  var fmtN = function (x, opts) { return window.CP && window.CP.formatNumber ? window.CP.formatNumber(x, opts) : Number(x).toLocaleString("en-US", opts || {}); };
  var n = function (i) {
    var raw = String($(i).value);
    var v = window.CP && window.CP.parseNumber ? window.CP.parseNumber(raw) : parseFloat(raw);
    return v || 0;
  };
  function calc() {
    var us = $("u").value === "us";
    $("h2").style.display = us ? "" : "none";
    $("hl").textContent = us ? T("Height (ft, in)") : T("Height (cm)");
    var hm = us ? (n("h1") * 12 + n("h2")) * 0.0254 : n("h1") / 100;
    var kg = us ? n("w") * 0.45359237 : n("w");
    if (hm <= 0 || kg <= 0) { $("out").textContent = T("Enter height and weight"); $("rng").textContent = ""; $("cat").innerHTML = ""; return; }
    var b = kg / (hm * hm);
    var cat = C.filter(function (c) { return b >= c[2] && b < c[3]; })[0] || C[0];
    var f = function (x) { return us ? fmtN(Math.round(x / 0.45359237), { maximumFractionDigits: 0 }) + " lb" : fmtN(x, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " kg"; };
    $("out").textContent = T("BMI = {0} kg/m² ({1})", [fmtN(b, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), T(cat[0])]);
    $("rng").innerHTML = T("Healthy weight for your height:") + " <b>" + f(18.5 * hm * hm) + " \\u2013 " + f(24.9 * hm * hm) + "</b>";
    $("cat").innerHTML = C.map(function (c) {
      return "<tr" + (c === cat ? ' class="hi"' : "") + "><td>" + T(c[0]) + "</td><td>" + T(c[1]) + "</td></tr>";
    }).join("");
  }
  $("go").addEventListener("click", calc);
  Array.prototype.forEach.call(document.querySelectorAll("input,select"), function (e) { e.addEventListener("input", calc); });
  calc();
});`;

export default {
  file: "bmi.html",
  page: "bmi",
  dict: "calc",
  title: "BMI Calculator | CalculatorPro",
  desc: "Calculate body mass index from US or metric measurements, see the standard weight bands and the healthy weight range for your height.",
  h1: "BMI Calculator",
  crumbs: [["Home", "index.html"], ["Fitness & Health", "fitness-and-health.html"], ["BMI Calculator", null]],
  nav: "fit",
  group: "fit",
  print: true,
  ads: { leaderboard: true, sidebar: true },
  body: `<p data-i18n="bmi.lead">Body mass index compares your weight with your height. It is a screening number, not a diagnosis, and it does not distinguish muscle from fat.</p>
      <div class="banner" data-i18n="common.banner">Modify the values and click Calculate</div>
      <div class="calc">
        <div class="panel">
          <div class="r"><label for="u" data-i18n="bmi.units">Units</label><select class="s2" id="u"><option value="us" data-i18n="bmi.us">US (ft, lb)</option><option value="m" data-i18n="bmi.metric">Metric (cm, kg)</option></select></div>
          <div class="r"><label for="age" data-i18n="bmi.age">Age</label><input class="s2" id="age" value="25" inputmode="numeric" autocomplete="off"></div>
          <div class="r"><label for="h1" id="hl" data-i18n="bmi.height">Height (ft, in)</label><input id="h1" value="5" inputmode="decimal" autocomplete="off"><input id="h2" value="10" inputmode="decimal" autocomplete="off"></div>
          <div class="r"><label for="w" data-i18n="bmi.weight">Weight</label><input class="s2" id="w" value="160" inputmode="decimal" autocomplete="off"></div>
          <div class="btns"><button class="go" id="go" type="button" data-i18n="common.calculate">Calculate</button></div>
        </div>
        <div>
          <div class="pay" id="out"></div>
          <p id="rng" style="font-size:18px"></p>
          <table class="cat"><thead><tr><th data-i18n="bmi.thCategory">Category</th><th data-i18n="bmi.thBmi">BMI</th></tr></thead><tbody id="cat"></tbody></table>
        </div>
      </div>
      <p class="note" data-i18n="bmi.note">BMI is a screening number only. It does not account for muscle, age or body shape. Talk to a health professional about your own health. Not medical advice.</p>
      <div class="txt">
        <h2 data-i18n="bmi.h2How">How BMI is calculated</h2>
        <p data-i18n="bmi.pHow">BMI is weight in kilograms divided by height in metres squared. The US version converts pounds to kilograms and feet and inches to metres first, so both unit systems give the same number.</p>
        <h2 data-i18n="bmi.h2Bands">What the bands mean</h2>
        <p data-i18n="bmi.pBands">For adults, a BMI under 18.5 is classed as underweight, 18.5 to 24.9 as normal weight, 25 to 29.9 as overweight and 30 or above as obese. These cut-offs come from the World Health Organization and are used as a first screen, not a complete assessment.</p>
        <h2 data-i18n="bmi.h2Limits">Where BMI falls short</h2>
        <p data-i18n="bmi.pLimits">BMI cannot tell how much of your weight is muscle, and it ignores where fat sits. Athletes often read as overweight, and older adults can read as normal while carrying low muscle mass. Children and pregnant people need different measures entirely.</p>
        <h2 data-i18n="bmi.h2Healthy">Healthy weight range</h2>
        <p data-i18n="bmi.pHealthy">The healthy weight range shown with your result is the weight that would put you between BMI 18.5 and 24.9 at your height. It is a broad range, not a target for a single day.</p>
      </div>`,
  script,
  jsonld: [{
    "@type": "WebApplication",
    "@id": "https://burrell001-max.github.io/calculatorpro/bmi.html#app",
    name: "BMI Calculator",
    url: "https://burrell001-max.github.io/calculatorpro/bmi.html",
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  }]
};
