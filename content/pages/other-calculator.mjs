/* Other calculators hub. */
export const ui = {
  "other.lead": "Everyday tools for dates, hours, grades, measurements and quick conversions. All of them run in your browser and none of them ask for an account.",
  "other.h2Time": "Date and time",
  "other.h2Money": "Money and pay",
  "other.h2Everyday": "Everyday utility",
  "other.h2Building": "Housing and building",
  "other.h2Web": "Internet and privacy"
};

export default {
  file: "other-calculator.html",
  page: "other",
  title: "Other Calculators | CalculatorPro",
  desc: "Free everyday calculators: age, date, time, hours worked, GPA, grades, height, concrete, tip and a password generator that never leaves your browser.",
  h1: "Other Calculators",
  crumbs: [["Home", "index.html"], ["Other", null]],
  nav: "oth",
  group: "oth",
  ads: { sidebar: false },
  body: `<p data-i18n="other.lead">Everyday tools for dates, hours, grades, measurements and quick conversions. All of them run in your browser and none of them ask for an account.</p>
      <div class="lists">
        <div>
          <h2 data-i18n="other.h2Time">Date and time</h2>
          <ul>
            <li><a href="age-calculator.html" data-i18n="tool.age">Age Calculator</a></li>
            <li><a href="date-calculator.html" data-i18n="tool.datecalc">Date Calculator</a></li>
            <li><a href="time-calculator.html" data-i18n="tool.timecalc">Time Calculator</a></li>
            <li><a href="hours-calculator.html" data-i18n="tool.hours">Hours Calculator</a></li>
          </ul>
          <h2 data-i18n="other.h2Everyday">Everyday utility</h2>
          <ul>
            <li><a href="gpa-calculator.html" data-i18n="tool.gpa">GPA Calculator</a></li>
            <li><a href="grade-calculator.html" data-i18n="tool.grade">Grade Calculator</a></li>
            <li><a href="height-calculator.html" data-i18n="tool.height">Height Calculator</a></li>
            <li><a href="tip.html" data-i18n="tool.tip">Tip Calculator</a></li>
          </ul>
        </div>
        <div>
          <h2 data-i18n="other.h2Money">Money and pay</h2>
          <ul>
            <li><a href="salary-calculator.html" data-i18n="tool.salary">Salary Calculator</a></li>
            <li><a href="income-tax-calculator.html" data-i18n="tool.income">Income Tax Calculator</a></li>
            <li><a href="currency-calculator.html" data-i18n="tool.currency">Currency Calculator</a></li>
            <li><a href="inflation-calculator.html" data-i18n="tool.inflation">Inflation Calculator</a></li>
          </ul>
          <h2 data-i18n="other.h2Building">Housing and building</h2>
          <ul>
            <li><a href="concrete-calculator.html" data-i18n="tool.concrete">Concrete Calculator</a></li>
          </ul>
          <h2 data-i18n="other.h2Web">Internet and privacy</h2>
          <ul>
            <li><a href="password-generator.html" data-i18n="tool.password">Password Generator</a></li>
          </ul>
        </div>
      </div>`
};
