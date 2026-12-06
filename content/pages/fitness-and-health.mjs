/* Fitness and health hub. Only calculators that exist are listed, so the page
   is never a placeholder. */
export const ui = {
  "fitness.lead": "Body composition, calorie and pregnancy calculators that use published formulas. Each page explains the method and where its limits are.",
  "fitness.h2Popular": "Start here",
  "fitness.h2All": "All fitness and health calculators",
  "fitness.cardBmi": "Height and weight against standard bands",
  "fitness.cardCalorie": "Daily burn and a target intake",
  "fitness.cardBodyfat": "US Navy tape-measure method",
  "fitness.cardBmr": "Calories burned at rest",
  "fitness.h2Body": "Body composition",
  "fitness.h2Pregnancy": "Pregnancy and dates",
  "fitness.pExplain": "BMI is a screening number and body fat methods are estimates. Read the note on each page before drawing conclusions, and speak to a clinician about your own health."
};

export default {
  file: "fitness-and-health.html",
  page: "fitness",
  title: "Fitness and Health Calculators | CalculatorPro",
  desc: "Free fitness and health calculators for BMI, calories, body fat, BMR, macros, ideal weight, pregnancy and due dates, with the formula explained on each page.",
  h1: "Fitness and Health Calculators",
  crumbs: [["Home", "index.html"], ["Fitness & Health", null]],
  nav: "fit",
  group: "fit",
  ads: { sidebar: false },
  body: `<p data-i18n="fitness.lead">Body composition, calorie and pregnancy calculators that use published formulas. Each page explains the method and where its limits are.</p>
      <h2 data-i18n="fitness.h2Popular">Start here</h2>
      <div class="toolgrid">
        <a class="tool primary" href="bmi.html"><b data-i18n="tool.bmi">BMI Calculator</b><span data-i18n="fitness.cardBmi">Height and weight against standard bands</span></a>
        <a class="tool" href="calorie-calculator.html"><b data-i18n="tool.calorie">Calorie Calculator</b><span data-i18n="fitness.cardCalorie">Daily burn and a target intake</span></a>
        <a class="tool" href="body-fat-calculator.html"><b data-i18n="tool.bodyfat">Body Fat Calculator</b><span data-i18n="fitness.cardBodyfat">US Navy tape-measure method</span></a>
        <a class="tool" href="bmr-calculator.html"><b data-i18n="tool.bmr">BMR Calculator</b><span data-i18n="fitness.cardBmr">Calories burned at rest</span></a>
      </div>
      <div class="lists">
        <div>
          <h2 data-i18n="fitness.h2Body">Body composition</h2>
          <ul>
            <li><a href="bmi.html" data-i18n="tool.bmi">BMI Calculator</a></li>
            <li><a href="calorie-calculator.html" data-i18n="tool.calorie">Calorie Calculator</a></li>
            <li><a href="body-fat-calculator.html" data-i18n="tool.bodyfat">Body Fat Calculator</a></li>
            <li><a href="bmr-calculator.html" data-i18n="tool.bmr">BMR Calculator</a></li>
            <li><a href="macro-calculator.html" data-i18n="tool.macro">Macro Calculator</a></li>
            <li><a href="ideal-weight-calculator.html" data-i18n="tool.idealweight">Ideal Weight Calculator</a></li>
          </ul>
          <h2 data-i18n="fitness.h2Pregnancy">Pregnancy and dates</h2>
          <ul>
            <li><a href="pregnancy-calculator.html" data-i18n="tool.pregnancy">Pregnancy Calculator</a></li>
            <li><a href="due-date-calculator.html" data-i18n="tool.duedate">Due Date Calculator</a></li>
          </ul>
        </div>
        <div>
          <h2 data-i18n="fitness.h2All">All fitness and health calculators</h2>
          <ul>
            <li><a href="calorie-calculator.html" data-i18n="tool.calorie">Calorie Calculator</a></li>
            <li><a href="body-fat-calculator.html" data-i18n="tool.bodyfat">Body Fat Calculator</a></li>
            <li><a href="macro-calculator.html" data-i18n="tool.macro">Macro Calculator</a></li>
            <li><a href="pregnancy-calculator.html" data-i18n="tool.pregnancy">Pregnancy Calculator</a></li>
          </ul>
          <p data-i18n="fitness.pExplain">BMI is a screening number and body fat methods are estimates. Read the note on each page before drawing conclusions, and speak to a clinician about your own health.</p>
        </div>
      </div>`
};
