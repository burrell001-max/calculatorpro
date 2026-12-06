/* Registry of every calculator and guide link on CalculatorPro.
   Used by tools/build.mjs to render the header Tools dropdown, the sidebar
   lists, the sitemap page and sitemap.xml. Add a tool here once and it shows
   up everywhere. */

export const groups = [
  {
    id: "fin",
    label: "Financial",
    labelKey: "grp.financial",
    landing: "index.html",
    items: [
      { key: "tool.mortgage", label: "Mortgage Calculator", href: "index.html" },
      { key: "tool.extra", label: "Extra Payment Calculator", href: "extra-payment-calculator.html" },
      { key: "tool.rentbuy", label: "Rent vs. Buy Calculator", href: "rent-vs-buy-calculator.html" },
      { key: "tool.dti", label: "Debt-to-Income Calculator", href: "dti-calculator.html" },
      { key: "tool.afford", label: "Home Affordability Calculator", href: "home-affordability-calculator.html" },
      { key: "tool.loan", label: "Loan Calculator", href: "loan-calculator.html" },
      { key: "tool.auto", label: "Auto Loan Calculator", href: "auto-loan-calculator.html" },
      { key: "tool.interest", label: "Interest Calculator", href: "interest-calculator.html" },
      { key: "tool.payment", label: "Payment Calculator", href: "payment-calculator.html" },
      { key: "tool.amortization", label: "Amortization Calculator", href: "amortization-calculator.html" },
      { key: "tool.investment", label: "Investment Calculator", href: "investment-calculator.html" },
      { key: "tool.retirement", label: "Retirement Calculator", href: "retirement-calculator.html" },
      { key: "tool.currency", label: "Currency Calculator", href: "currency-calculator.html" },
      { key: "tool.inflation", label: "Inflation Calculator", href: "inflation-calculator.html" },
      { key: "tool.income", label: "Income Tax Calculator", href: "income-tax-calculator.html" },
      { key: "tool.salary", label: "Salary Calculator", href: "salary-calculator.html" }
    ]
  },
  {
    id: "fit",
    label: "Fitness & Health",
    labelKey: "grp.fitness",
    landing: "fitness-and-health.html",
    items: [
      { key: "tool.bmi", label: "BMI Calculator", href: "bmi.html" },
      { key: "tool.calorie", label: "Calorie Calculator", href: "calorie-calculator.html" },
      { key: "tool.bodyfat", label: "Body Fat Calculator", href: "body-fat-calculator.html" },
      { key: "tool.bmr", label: "BMR Calculator", href: "bmr-calculator.html" },
      { key: "tool.macro", label: "Macro Calculator", href: "macro-calculator.html" },
      { key: "tool.idealweight", label: "Ideal Weight Calculator", href: "ideal-weight-calculator.html" },
      { key: "tool.pregnancy", label: "Pregnancy Calculator", href: "pregnancy-calculator.html" },
      { key: "tool.duedate", label: "Due Date Calculator", href: "due-date-calculator.html" }
    ]
  },
  {
    id: "math",
    label: "Math",
    labelKey: "grp.math",
    landing: "math-calculator.html",
    items: [
      { key: "tool.scientific", label: "Scientific Calculator", href: "scientific-calculator.html" },
      { key: "tool.fraction", label: "Fraction Calculator", href: "fraction-calculator.html" },
      { key: "tool.percentage", label: "Percentage Calculator", href: "percentage-calculator.html" },
      { key: "tool.triangle", label: "Triangle Calculator", href: "triangle-calculator.html" },
      { key: "tool.volume", label: "Volume Calculator", href: "volume-calculator.html" },
      { key: "tool.stddev", label: "Standard Deviation Calculator", href: "standard-deviation-calculator.html" },
      { key: "tool.random", label: "Random Number Generator", href: "random-number-generator.html" }
    ]
  },
  {
    id: "oth",
    label: "Other",
    labelKey: "grp.other",
    landing: "other-calculator.html",
    items: [
      { key: "tool.age", label: "Age Calculator", href: "age-calculator.html" },
      { key: "tool.datecalc", label: "Date Calculator", href: "date-calculator.html" },
      { key: "tool.timecalc", label: "Time Calculator", href: "time-calculator.html" },
      { key: "tool.hours", label: "Hours Calculator", href: "hours-calculator.html" },
      { key: "tool.gpa", label: "GPA Calculator", href: "gpa-calculator.html" },
      { key: "tool.grade", label: "Grade Calculator", href: "grade-calculator.html" },
      { key: "tool.height", label: "Height Calculator", href: "height-calculator.html" },
      { key: "tool.concrete", label: "Concrete Calculator", href: "concrete-calculator.html" },
      { key: "tool.tip", label: "Tip Calculator", href: "tip.html" },
      { key: "tool.password", label: "Password Generator", href: "password-generator.html" }
    ]
  },
  {
    id: "guides",
    label: "Guides & Site",
    labelKey: "grp.guides",
    landing: "blog.html",
    items: [
      { key: "tool.blog", label: "Mortgage Guides", href: "blog.html" },
      { key: "tool.contact", label: "Contact", href: "contact.html" },
      { key: "tool.about", label: "About Us", href: "about.html" },
      { key: "tool.sitemap", label: "Sitemap", href: "sitemap.html" }
    ]
  }
];

export const LANGS = ["en", "es", "fr", "de", "pt", "ar"];
export const LANG_LABEL = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  ar: "العربية"
};
export const OG_LOCALE = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  pt: "pt_BR",
  ar: "ar_AR"
};
