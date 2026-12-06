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
      { key: "tool.loan", label: "Loan Calculator", href: "calc.html?c=loan" },
      { key: "tool.auto", label: "Auto Loan Calculator", href: "calc.html?c=auto" },
      { key: "tool.interest", label: "Interest Calculator", href: "calc.html?c=interest" },
      { key: "tool.payment", label: "Payment Calculator", href: "calc.html?c=payment" },
      { key: "tool.amortization", label: "Amortization Calculator", href: "calc.html?c=amortization" },
      { key: "tool.investment", label: "Investment Calculator", href: "calc.html?c=investment" },
      { key: "tool.retirement", label: "Retirement Calculator", href: "calc.html?c=retirement" },
      { key: "tool.currency", label: "Currency Calculator", href: "calc.html?c=currency" },
      { key: "tool.inflation", label: "Inflation Calculator", href: "calc.html?c=inflation" },
      { key: "tool.income", label: "Income Tax Calculator", href: "calc.html?c=income" },
      { key: "tool.salary", label: "Salary Calculator", href: "calc.html?c=salary" }
    ]
  },
  {
    id: "fit",
    label: "Fitness & Health",
    labelKey: "grp.fitness",
    landing: "fitness-and-health.html",
    items: [
      { key: "tool.bmi", label: "BMI Calculator", href: "bmi.html" },
      { key: "tool.calorie", label: "Calorie Calculator", href: "calc.html?c=calorie" },
      { key: "tool.bodyfat", label: "Body Fat Calculator", href: "calc.html?c=bodyfat" },
      { key: "tool.bmr", label: "BMR Calculator", href: "calc.html?c=bmr" },
      { key: "tool.macro", label: "Macro Calculator", href: "calc.html?c=macro" },
      { key: "tool.idealweight", label: "Ideal Weight Calculator", href: "calc.html?c=idealweight" },
      { key: "tool.pregnancy", label: "Pregnancy Calculator", href: "calc.html?c=pregnancy" },
      { key: "tool.duedate", label: "Due Date Calculator", href: "calc.html?c=duedate" }
    ]
  },
  {
    id: "math",
    label: "Math",
    labelKey: "grp.math",
    landing: "math-calculator.html",
    items: [
      { key: "tool.scientific", label: "Scientific Calculator", href: "calc.html?c=scientific" },
      { key: "tool.fraction", label: "Fraction Calculator", href: "calc.html?c=fraction" },
      { key: "tool.percentage", label: "Percentage Calculator", href: "calc.html?c=percentage" },
      { key: "tool.triangle", label: "Triangle Calculator", href: "calc.html?c=triangle" },
      { key: "tool.volume", label: "Volume Calculator", href: "calc.html?c=volume" },
      { key: "tool.stddev", label: "Standard Deviation Calculator", href: "calc.html?c=stddev" },
      { key: "tool.random", label: "Random Number Generator", href: "calc.html?c=random" }
    ]
  },
  {
    id: "oth",
    label: "Other",
    labelKey: "grp.other",
    landing: "other-calculator.html",
    items: [
      { key: "tool.age", label: "Age Calculator", href: "calc.html?c=age" },
      { key: "tool.datecalc", label: "Date Calculator", href: "calc.html?c=datecalc" },
      { key: "tool.timecalc", label: "Time Calculator", href: "calc.html?c=timecalc" },
      { key: "tool.hours", label: "Hours Calculator", href: "calc.html?c=hours" },
      { key: "tool.gpa", label: "GPA Calculator", href: "calc.html?c=gpa" },
      { key: "tool.grade", label: "Grade Calculator", href: "calc.html?c=grade" },
      { key: "tool.height", label: "Height Calculator", href: "calc.html?c=height" },
      { key: "tool.concrete", label: "Concrete Calculator", href: "calc.html?c=concrete" },
      { key: "tool.tip", label: "Tip Calculator", href: "tip.html" },
      { key: "tool.password", label: "Password Generator", href: "calc.html?c=password" }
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
