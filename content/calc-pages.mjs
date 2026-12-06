/* One entry per calculator that used to live only at calc.html?c=<key>.
   tools/build.mjs renders a real page for each entry (loan-calculator.html,
   gpa-calculator.html, ...) with its own title, description, H1 and canonical
   URL, and keeps calc.html?c=<key> working for links already in the wild.

   key   the calculator key in content/pages/calc.mjs (calc.html?c=<key>)
   slug  the dedicated page, without ".html"; must not clash with an existing
         page such as math-calculator.html or dti-calculator.html
   name  the English title, exactly the first T("...") in calc.mjs
   desc  the English description, exactly the second T("...") in calc.mjs
   cat   fin | fit | math | oth, the calculator's group

   The build fails if a name or description here drifts from calc.mjs, or if a
   calculator is missing from this list, so the two cannot disagree. */

export const CALCULATORS = [
  /* Financial */
  { key: "loan", slug: "loan-calculator", name: "Loan Calculator", desc: "Estimate the monthly payment, total cost and interest for a fixed-rate loan.", cat: "fin" },
  { key: "amortization", slug: "amortization-calculator", name: "Amortization Calculator", desc: "See how each loan payment splits between interest and principal, year by year.", cat: "fin" },
  { key: "auto", slug: "auto-loan-calculator", name: "Auto Loan Calculator", desc: "Estimate a monthly car payment after sales tax, down payment and trade-in.", cat: "fin" },
  { key: "interest", slug: "interest-calculator", name: "Interest Calculator", desc: "Find out how a balance grows with compound interest and regular deposits.", cat: "fin" },
  { key: "payment", slug: "payment-calculator", name: "Payment Calculator", desc: "See how long it takes to pay off a balance with a fixed monthly payment.", cat: "fin" },
  { key: "retirement", slug: "retirement-calculator", name: "Retirement Calculator", desc: "Project your savings at retirement and a rough income from them.", cat: "fin" },
  { key: "investment", slug: "investment-calculator", name: "Investment Calculator", desc: "Project the growth of an investment with monthly contributions that can rise each year.", cat: "fin" },
  { key: "currency", slug: "currency-calculator", name: "Currency Calculator", desc: "Convert an amount using an exchange rate you enter.", cat: "fin" },
  { key: "inflation", slug: "inflation-calculator", name: "Inflation Calculator", desc: "See how rising prices change what money can buy over time.", cat: "fin" },
  { key: "income", slug: "income-tax-calculator", name: "Income Tax Calculator", desc: "Estimate U.S. federal income tax for 2026 using the standard deduction.", cat: "fin" },
  { key: "salary", slug: "salary-calculator", name: "Salary Calculator", desc: "Convert pay between hourly, weekly, monthly and yearly amounts.", cat: "fin" },

  /* Fitness and health */
  { key: "calorie", slug: "calorie-calculator", name: "Calorie Calculator", desc: "Estimate how many calories you burn each day and what to eat to lose or gain weight.", cat: "fit" },
  { key: "bmr", slug: "bmr-calculator", name: "BMR Calculator", desc: "Calculate the calories your body burns at rest.", cat: "fit" },
  { key: "bodyfat", slug: "body-fat-calculator", name: "Body Fat Calculator", desc: "Estimate body fat percentage with the U.S. Navy tape-measure method.", cat: "fit" },
  { key: "macro", slug: "macro-calculator", name: "Macro Calculator", desc: "Split your daily calories into protein, carbs and fat.", cat: "fit" },
  { key: "idealweight", slug: "ideal-weight-calculator", name: "Ideal Weight Calculator", desc: "Compare four common formulas for an ideal body weight.", cat: "fit" },
  { key: "pregnancy", slug: "pregnancy-calculator", name: "Pregnancy Calculator", desc: "Find your due date and how far along you are from the first day of your last period.", cat: "fit" },
  { key: "duedate", slug: "due-date-calculator", name: "Due Date Calculator", desc: "Estimate a due date from a conception date.", cat: "fit" },

  /* Math */
  { key: "scientific", slug: "scientific-calculator", name: "Scientific Calculator", desc: "Type an expression. Supports + - * / ^ ( ) and sin, cos, tan, asin, acos, atan, sqrt, log, ln, exp, abs, pi, e.", cat: "math" },
  { key: "fraction", slug: "fraction-calculator", name: "Fraction Calculator", desc: "Add, subtract, multiply or divide two fractions.", cat: "math" },
  { key: "percentage", slug: "percentage-calculator", name: "Percentage Calculator", desc: "Three common percentage questions in one place.", cat: "math" },
  { key: "triangle", slug: "triangle-calculator", name: "Triangle Calculator", desc: "Enter three side lengths to find the area, perimeter, angles and type.", cat: "math" },
  { key: "volume", slug: "volume-calculator", name: "Volume Calculator", desc: "Volume and surface area of common shapes. Cube uses Dimension 1; sphere uses radius (1); cylinder and cone use radius (1) and height (2); box uses all three.", cat: "math" },
  { key: "stddev", slug: "standard-deviation-calculator", name: "Standard Deviation Calculator", desc: "Enter numbers separated by commas or spaces.", cat: "math" },
  { key: "random", slug: "random-number-generator", name: "Random Number Generator", desc: "Pick random numbers in a range. Press Calculate for a new set.", cat: "math" },

  /* Other */
  { key: "age", slug: "age-calculator", name: "Age Calculator", desc: "Find an exact age in years, months and days.", cat: "oth" },
  { key: "datecalc", slug: "date-calculator", name: "Date Calculator", desc: "Add or subtract years, months and days from a date.", cat: "oth" },
  { key: "timecalc", slug: "time-calculator", name: "Time Calculator", desc: "Add or subtract two lengths of time.", cat: "oth" },
  { key: "hours", slug: "hours-calculator", name: "Hours Calculator", desc: "Work out hours worked between a start and end time.", cat: "oth" },
  { key: "gpa", slug: "gpa-calculator", name: "GPA Calculator", desc: "Add your courses to find your GPA. Leave credits at 0 for unused rows.", cat: "oth" },
  { key: "grade", slug: "grade-calculator", name: "Grade Calculator", desc: "Find the score you need on a final exam to reach a target grade.", cat: "oth" },
  { key: "height", slug: "height-calculator", name: "Height Calculator", desc: "Predict a child's adult height from the parents' heights (mid-parental method).", cat: "oth" },
  { key: "concrete", slug: "concrete-calculator", name: "Concrete Calculator", desc: "Estimate concrete for a slab, patio or footing.", cat: "oth" },
  { key: "password", slug: "password-generator", name: "Password Generator", desc: "Create a strong random password in your browser. Nothing is sent or stored.", cat: "oth" }
];

export const CALC_BY_KEY = Object.fromEntries(CALCULATORS.map((c) => [c.key, c]));

/* key -> dedicated page file, used by the build and by calc.html to point old
   ?c= links at the page that should be indexed. */
export const CALC_SLUGS = Object.fromEntries(CALCULATORS.map((c) => [c.key, c.slug + ".html"]));
