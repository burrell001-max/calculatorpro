/* Math hub with the working basic calculator and the list of math tools. */
export const ui = {
  "math.lead": "Use the basic calculator below for quick arithmetic, or open one of the dedicated math calculators for fractions, percentages, geometry and statistics.",
  "math.h2Basic": "Basic calculator",
  "math.h2All": "All math calculators",
  "math.h2Stats": "Statistics",
  "math.h2Geo": "Geometry and shapes",
  "math.display": "Calculator display",
  "math.pExplain": "The scientific calculator accepts an expression and the usual functions: sqrt, sin, cos, tan, log, ln, exp, abs, pi and e. Angles can be set to degrees or radians."
};

const script = `document.addEventListener("DOMContentLoaded", function () {
  var T = function (s) { return window.CP ? window.CP.T(s) : s; };
  var K = [["7", "d"], ["8", "d"], ["9", "d"], ["+"], ["Back"], ["4", "d"], ["5", "d"], ["6", "d"], ["\\u2212"], ["Ans"], ["1", "d"], ["2", "d"], ["3", "d"], ["\\u00d7"], ["M+"], ["0", "d"], [".", "d"], ["EXP"], ["\\u00f7"], ["M-"], ["\\u00b1"], ["RND"], ["AC"], ["="], ["MR"]];
  var cur = "0", prev = null, op = null, ans = 0, mem = 0, fresh = false;
  var ds = document.getElementById("ds");
  var fmt = function (r) { return isFinite(r) ? String(parseFloat(r.toPrecision(12))) : "Error"; };
  var val = function () { return parseFloat(cur) || 0; };
  var ap = function (a, o, b) {
    if (o === "+") return a + b;
    if (o === "\\u2212") return a - b;
    if (o === "\\u00d7") return a * b;
    return b === 0 ? NaN : a / b;
  };
  function show() { ds.textContent = cur; }
  function press(k) {
    if (cur === "Error" && k !== "AC") return;
    if (/^[0-9.]$/.test(k)) {
      if (fresh) { cur = "0"; fresh = false; }
      if (k === "." && cur.indexOf(".") > -1 && cur.indexOf("e") < 0) return;
      cur = (cur === "0" && k !== ".") ? k : cur + k;
    } else if ("+\\u2212\\u00d7\\u00f7".indexOf(k) > -1) {
      if (op && !fresh) { prev = ap(prev, op, val()); cur = fmt(prev); } else { prev = val(); }
      op = k; fresh = true;
    } else if (k === "=") {
      if (op) { var r = ap(prev, op, val()); cur = fmt(r); ans = isFinite(r) ? r : 0; op = null; prev = null; fresh = true; }
    } else if (k === "AC") { cur = "0"; prev = null; op = null; fresh = false; }
    else if (k === "Back") { cur = cur.length > 1 && !fresh ? cur.slice(0, -1) : "0"; if (cur === "-") cur = "0"; }
    else if (k === "\\u00b1") { cur = cur.charAt(0) === "-" ? cur.slice(1) : (cur === "0" ? cur : "-" + cur); }
    else if (k === "Ans") { cur = fmt(ans); fresh = false; }
    else if (k === "RND") { cur = fmt(Math.random()); fresh = false; }
    else if (k === "EXP") { if (cur.indexOf("e") < 0) { cur += "e"; fresh = false; } }
    else if (k === "M+") mem += val();
    else if (k === "M-") mem -= val();
    else if (k === "MR") { cur = fmt(mem); fresh = false; }
    show();
  }
  var g = document.getElementById("g");
  K.forEach(function (pair) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = /^[A-Za-z]/.test(pair[0]) ? T(pair[0]) : pair[0];
    if (pair[1]) b.className = pair[1];
    b.addEventListener("click", function () { press(pair[0]); });
    g.appendChild(b);
  });
});`;

export default {
  file: "math-calculator.html",
  page: "math",
  dict: "calc",
  title: "Math Calculators | CalculatorPro",
  desc: "A free basic calculator plus percentage, fraction, triangle, volume, standard deviation and random number calculators, with the formula shown on each page.",
  h1: "Math Calculators",
  crumbs: [["Home", "index.html"], ["Math", null]],
  nav: "math",
  group: "math",
  headExtra: `    <style>
.kp{width:440px;max-width:100%;border:2px solid #000;padding:10px;background:#fff;align-self:flex-start}
.ds{background:#336699;color:#fff;text-align:right;font-size:26px;padding:8px 10px;height:48px;overflow:hidden;margin-bottom:8px}
.g{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.g button{padding:12px 0;font-size:18px;font-weight:700;border:1px solid #6d8fb5;border-radius:3px;cursor:pointer;background:#e8eef7;color:#000}
.g button.d{background:#7ea4d2}.g button:active{background:#336699;color:#fff}
    </style>`,
  ads: { sidebar: false },
  body: `<p data-i18n="math.lead">Use the basic calculator below for quick arithmetic, or open one of the dedicated math calculators for fractions, percentages, geometry and statistics.</p>
      <div class="lists" style="grid-template-columns:minmax(0,1fr) 440px;align-items:start">
        <div>
          <h2 data-i18n="math.h2All">All math calculators</h2>
          <ul>
            <li><a href="scientific-calculator.html" data-i18n="tool.scientific">Scientific Calculator</a></li>
            <li><a href="fraction-calculator.html" data-i18n="tool.fraction">Fraction Calculator</a></li>
            <li><a href="percentage-calculator.html" data-i18n="tool.percentage">Percentage Calculator</a></li>
            <li><a href="random-number-generator.html" data-i18n="tool.random">Random Number Generator</a></li>
          </ul>
          <h2 data-i18n="math.h2Stats">Statistics</h2>
          <ul>
            <li><a href="standard-deviation-calculator.html" data-i18n="tool.stddev">Standard Deviation Calculator</a></li>
          </ul>
          <h2 data-i18n="math.h2Geo">Geometry and shapes</h2>
          <ul>
            <li><a href="triangle-calculator.html" data-i18n="tool.triangle">Triangle Calculator</a></li>
            <li><a href="volume-calculator.html" data-i18n="tool.volume">Volume Calculator</a></li>
          </ul>
          <p data-i18n="math.pExplain">The scientific calculator accepts an expression and the usual functions: sqrt, sin, cos, tan, log, ln, exp, abs, pi and e. Angles can be set to degrees or radians.</p>
        </div>
        <div>
          <h2 data-i18n="math.h2Basic">Basic calculator</h2>
          <div class="kp" aria-label="Basic calculator">
            <div class="ds" id="ds" role="status" aria-live="polite" data-i18n="math.display">Calculator display</div>
            <div class="g" id="g"></div>
          </div>
        </div>
      </div>`,
  script,
  jsonld: [{
    "@type": "WebApplication",
    "@id": "https://burrell001-max.github.io/calculatorpro/math-calculator.html#app",
    name: "Basic Calculator",
    url: "https://burrell001-max.github.io/calculatorpro/math-calculator.html",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  }]
};
