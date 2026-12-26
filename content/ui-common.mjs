/* Shared English UI strings. Tool labels and group labels are generated from
   content/calculators.mjs, page-specific strings come from each page module's
   `ui` export. tools/make-en-dict.mjs merges all of it into i18n/en.js, which
   is the translation source for every other language. */
export const ui = {
  "nav.financial": "FINANCIAL",
  "nav.fitness": "FITNESS & HEALTH",
  "nav.math": "MATH",
  "nav.other": "OTHER",
  "nav.tools": "Tools",
  "nav.guides": "Guides",
  "nav.contact": "Contact",
  "nav.menu": "Menu",
  "nav.language": "Language",

  "footer.blog": "Guides",
  "footer.contact": "Contact",
  "footer.about": "About",
  "footer.privacy": "Privacy Policy",
  "footer.cookies": "Cookie Policy",
  "footer.terms": "Terms of Use",
  "footer.sitemap": "Sitemap",
  "footer.copyright": "© 2026 CalculatorPro. Estimates only — not financial advice.",

  "common.print": "Print",
  "common.banner": "Modify the values and click Calculate",
  "common.calculate": "Calculate",
  "common.clear": "Clear",
  "common.estimates": "Estimates only. Not financial advice.",
  "common.home": "Home",
  "common.aboutCalc": "About this calculator",

  "blog.lead": "Short, practical guides to the numbers behind your money and your health. Each one links to the calculator that does the arithmetic for you.",
  "blog.readMore": "Read the guide",
  "blog.related": "Related guides",
  "blog.by": "By",
  "blog.tryTools": "Put the numbers to work:",
  "blog.ctaMortgage": "Mortgage calculator",
  "blog.ctaExtra": "Extra payment calculator",
  "blog.ctaRent": "Rent vs. buy calculator",
  "blog.ctaDti": "Debt-to-income calculator",
  "blog.ctaAfford": "Home affordability calculator",

  /* The 404 page is served for any address that does not exist; its heading and
     lead are the only copy it carries beyond the category and tool labels. */
  "notfound.cats": "Browse by category",
  "notfound.h1": "Page not found",
  "notfound.lead": "The page you asked for is not here. It may have moved, or the address may contain a typo.",

  "sitemap.lead": "Every public page on CalculatorPro, in one place.",
  "sitemap.h2Home": "Home and categories",
  "sitemap.h2Calcs": "Calculators",
  "sitemap.h2Info": "Information",

  "h1.contact": "Contact Us",
  "h1.about": "About Us",
  "h1.privacy": "Privacy Policy",
  "h1.cookies": "Cookie Policy",
  "h1.terms": "Terms of Use",
  "h1.fitness": "Fitness and Health Calculators",
  "h1.math": "Math Calculators",
  "h1.other": "Other Calculators",
  "h1.blog": "Guides",
  "h1.sitemap": "Sitemap",

  /* Method and sources block on the finance and health calculators. */
  "src.h2": "Method",
  "src.sources": "Sources",
  "src.reviewed": "Last reviewed:",

  "src.method.mortgage": "Amortizes the loan monthly at the rate you enter, then adds the property tax, insurance, PMI, HOA and other costs you provide.",
  "src.method.extra": "Compares the scheduled payoff with the same loan plus your extra principal payment each month, and shows the interest saved.",
  "src.method.rentbuy": "Accumulates the cost of owning and of renting over the years you enter, including price growth, rent growth and the return you assume on invested savings.",
  "src.method.dti": "Divides your monthly housing and debt payments by gross monthly income and reports the housing ratio and the total ratio separately.",
  "src.method.afford": "Turns a target debt-to-income limit into a monthly payment, then into a home price at your rate, term, taxes, insurance and down payment.",
  "src.method.amort": "Uses the standard fixed-rate amortization formula: payment = principal × monthly rate ÷ (1 − (1 + monthly rate)^−payments).",
  "src.method.growth": "Applies the monthly equivalent of the annual return you enter and adds contributions each month; fees and taxes are not modelled.",
  "src.method.currency": "Multiplies the amount by the exchange rate you enter. Live rates are not fetched, so the result is only as current as your rate.",
  "src.method.inflation": "Compounds the average inflation rate you enter: future cost = amount × (1 + rate)^years.",
  "src.method.income": "Applies the 2026 federal brackets and standard deduction to your income after the pre-tax deductions you enter, for single or married-filing-jointly filers.",
  "src.method.salary": "Annualizes the pay you enter using hours per week × weeks per year, then divides it into each pay period.",
  "src.method.bmi": "Divides weight in kilograms by height in metres squared. The bands are the WHO adult cut-offs; the guide notes the lower action points WHO suggested for Asian populations.",
  "src.method.calorie": "Estimates resting energy with the Mifflin-St Jeor equation, then multiplies it by the activity factor you choose.",
  "src.method.bmr": "Shows the Mifflin-St Jeor estimate next to the revised Harris-Benedict estimate for comparison.",
  "src.method.bodyfat": "Uses the U.S. Navy circumference formula, which estimates body fat from neck, waist and hip measurements.",
  "src.method.macro": "Splits your daily calories by the selected ratio, counting 4 calories per gram of protein and carbohydrate and 9 per gram of fat.",
  "src.method.idealweight": "Applies the Devine, Robinson, Miller and Hamwi formulas, which assume a height of 5 ft or more.",
  "src.method.pregnancy": "Uses Naegele's rule: 280 days from the first day of your last period, adjusted for the cycle length you enter.",
  "src.method.duedate": "Adds 266 days to the conception date you enter and shows the equivalent last-period date."
};
