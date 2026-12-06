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
  /* The result shows instantly; CP.announce() waits for a pause in typing so a
     screen reader hears the finished sentence once instead of every digit. */
  var say = function (s, now) {
    if (now !== undefined && window.CP && window.CP.announce) window.CP.announce(s, now);
  };
  var n = function (i) {
    var raw = String($(i).value);
    var v = window.CP && window.CP.parseNumber ? window.CP.parseNumber(raw) : parseFloat(raw);
    return v || 0;
  };
  /* The dial runs from BMI 15 (needle hard left) to 40 (hard right), the range
     the four bands occupy. Anything outside it parks on the nearest end. */
  var LO = 15, HI = 40, MID = 136;
  var gauge = $("gauge"), gnum = $("gnum"), gneedle = $("gn");
  var zchips = document.querySelectorAll("#glegend .bz");
  var cur = -122.7, raf = 0;
  var draw = function (a) { if (gneedle) gneedle.setAttribute("transform", "rotate(" + a.toFixed(2) + " 150 " + MID + ")"); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function point(b) {
    var target = -180 + Math.max(0, Math.min(1, (b - LO) / (HI - LO))) * 180;
    if (reduce || !window.requestAnimationFrame) { cur = target; draw(cur); return; }
    var from = cur, t0 = 0;
    if (raf) cancelAnimationFrame(raf);
    var step = function (ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 450), e = 1 - Math.pow(1 - p, 3);
      cur = from + (target - from) * e;
      draw(cur);
      raf = p < 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  }
  /* The dial is decoration for sighted visitors: its SVG is aria-hidden, so the
     number and band have to be named in text for screen readers. role="img"
     with a label that follows the needle gives it that text alternative; the
     label reuses the result sentence already translated for #out. */
  function dialAlt(b, i) {
    gauge.setAttribute("role", "img");
    gauge.setAttribute("aria-label", T("BMI = {0} kg/m² ({1})", [fmtN(b, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), T(C[i][0])]));
  }
  function setGauge(b, i) {
    if (!gauge) return;
    gauge.classList.remove("is-empty");
    if (gnum) gnum.textContent = fmtN(b, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    dialAlt(b, i);
    point(b);
    for (var k = 0; k < zchips.length; k++) zchips[k].classList.toggle("on", k === i);
  }
  function clearGauge() {
    if (!gauge) return;
    gauge.classList.add("is-empty");
    if (gnum) gnum.textContent = "\\u2014";
    gauge.setAttribute("role", "img");
    gauge.setAttribute("aria-label", T("Enter height and weight"));
    for (var k = 0; k < zchips.length; k++) zchips[k].classList.remove("on");
  }
  /* One anonymous GoatCounter event per visit, sent the first time a result the
     visitor asked for is shown. Only the fixed name below travels: no BMI,
     height, weight or other input. no_session keeps the hit out of sessions,
     and the counter is optional: without it the page works as before. */
  var tracked = false, wantTrack = false, user = false;
  function trackResult() {
    if (tracked) return;
    wantTrack = true;
    var gc = window.goatcounter;
    if (!gc || typeof gc.count !== "function") return; /* retried on load */
    tracked = true;
    gc.count({ path: "bmi-result", title: "BMI result shown", event: true, no_session: true });
  }
  window.addEventListener("load", function () { if (wantTrack) trackResult(); });
  function calc(now) {
    if (window.CP && window.CP.url) window.CP.url.sync(PARAMS);
    var us = $("u").value === "us";
    $("h2").style.display = us ? "" : "none";
    $("hl").textContent = us ? T("Height (ft, in)") : T("Height (cm)");
    var hm = us ? (n("h1") * 12 + n("h2")) * 0.0254 : n("h1") / 100;
    var kg = us ? n("w") * 0.45359237 : n("w");
    if (hm <= 0 || kg <= 0) { var empty = T("Enter height and weight"); $("out").textContent = empty; $("rng").textContent = ""; $("cat").innerHTML = ""; clearGauge(); say(empty, now); return; }
    var b = kg / (hm * hm);
    var cat = C.filter(function (c) { return b >= c[2] && b < c[3]; })[0] || C[0];
    var f = function (x) { return us ? fmtN(Math.round(x / 0.45359237), { maximumFractionDigits: 0 }) + "\\u00a0lb" : fmtN(x, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "\\u00a0kg"; };
    var msg = T("BMI = {0} kg/m² ({1})", [fmtN(b, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), T(cat[0])]);
    $("out").textContent = msg;
    $("rng").innerHTML = T("Healthy weight for your height:") + " <b>" + f(18.5 * hm * hm) + " \\u2013 " + f(24.9 * hm * hm) + "</b>";
    $("cat").innerHTML = C.map(function (c) {
      return "<tr" + (c === cat ? ' class="hi"' : "") + "><td>" + T(c[0]) + "</td><td>" + T(c[1]) + "</td></tr>";
    }).join("");
    setGauge(b, C.indexOf(cat));
    say(msg, now);
    if (user) trackResult();
  }
  /* Deep links: ?units=metric&height=180&weight=80 fills the form. */
  var PARAMS = [["units", "u"], ["age", "age"], ["height", "h1"], ["heightin", "h2"], ["weight", "w"]];
  if (window.CP && window.CP.url) window.CP.url.fill(PARAMS);
  var run = function (now) { user = true; calc(now); };
  $("go").addEventListener("click", function () { run(true); });
  Array.prototype.forEach.call(document.querySelectorAll("input,select"), function (e) { e.addEventListener("input", function () { run(false); }); });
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
  /* The gauge legend shows the same category names the script passes to T(),
     so each label is marked data-calc: the build bakes it from
     i18n/calc-<lang>.js and the wording lives in one place. */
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
          <div class="bmi-card">
            <div class="bmi-gauge" id="gauge">
              <svg viewBox="0 0 300 200" aria-hidden="true" focusable="false">
                <path class="bmi-z" stroke="#5b8fc9" d="M50 136A100 100 0 0 1 59.52 93.42"/>
                <path class="bmi-z" stroke="#336600" d="M59.52 93.42A100 100 0 0 1 119.1 40.89"/>
                <path class="bmi-z" stroke="#d98324" d="M119.1 40.89A100 100 0 0 1 180.9 40.89"/>
                <path class="bmi-z" stroke="#b02a20" d="M180.9 40.89A100 100 0 0 1 250 136"/>
                <line class="bmi-sep" x1="68.57" y1="97.68" x2="50.47" y2="89.16"/>
                <line class="bmi-sep" x1="122.19" y1="50.4" x2="116.01" y2="31.38"/>
                <line class="bmi-sep" x1="177.81" y1="50.4" x2="183.99" y2="31.38"/>
                <text class="bmi-tick" x="30" y="136">15</text>
                <text class="bmi-tick" x="33" y="88">18.5</text>
                <text class="bmi-tick" x="114.15" y="21.5">25</text>
                <text class="bmi-tick" x="185.85" y="21.5">30</text>
                <text class="bmi-tick" x="248.5" y="65.5">35</text>
                <text class="bmi-tick" x="268" y="136">40</text>
                <g id="gn" class="bmi-needle" transform="rotate(-122.7 150 136)"><line x1="150" y1="136" x2="228" y2="136" stroke="#003366" stroke-width="5" stroke-linecap="round"/></g>
                <circle class="bmi-pivot" cx="150" cy="136" r="8"/>
                <circle class="bmi-pivot-dot" cx="150" cy="136" r="3.2"/>
                <text class="bmi-gnum" id="gnum" x="150" y="176">23.0</text>
                <text class="bmi-gcap" x="150" y="193" data-i18n="bmi.thBmi">BMI</text>
              </svg>
            </div>
            <div class="bmi-legend" id="glegend">
              <span class="bz" data-z="0"><i style="background:#5b8fc9"></i><span data-calc="Underweight">Underweight</span></span>
              <span class="bz" data-z="1"><i style="background:#336600"></i><span data-calc="Normal weight">Normal weight</span></span>
              <span class="bz" data-z="2"><i style="background:#d98324"></i><span data-calc="Overweight">Overweight</span></span>
              <span class="bz" data-z="3"><i style="background:#b02a20"></i><span data-calc="Obese">Obese</span></span>
            </div>
          </div>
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
