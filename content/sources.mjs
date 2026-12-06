/* Method and sources for the YMYL calculators (finance and health).
   tools/build.mjs renders this after the calculator on each page, plus a
   last-reviewed date, so the page says how the number is produced and where
   the thresholds and rules come from.

   method  key in the UI dictionaries (i18n/*.js), English text in
           content/ui-common.mjs; the build bakes the translation.
   sources  only links that have been checked to load and to state the rule the
            calculator applies. Pages without a single authoritative source get
            a method note and the review date, not a padded citation list.

   The build fails if a page in the finance or health groups has no entry here,
   or if an entry points at a page that is not in those groups. */

export const REVIEWED = "2026-12-06";

const CFPB_MORTGAGES = {
  label: "Consumer Financial Protection Bureau — Mortgages",
  href: "https://www.consumerfinance.gov/consumer-tools/mortgages/"
};
const CFPB_DTI = {
  label: "Consumer Financial Protection Bureau — What is a debt-to-income ratio?",
  href: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/"
};
const FANNIE_DTI = {
  label: "Fannie Mae Selling Guide B3-6-02 — Debt-to-Income Ratios",
  href: "https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios"
};
const IRS_2026 = {
  label: "Internal Revenue Service — Revenue Procedure 2025-32 (2026 inflation adjustments, PDF)",
  href: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf"
};
const IRS_RATES = {
  label: "Internal Revenue Service — Federal income tax rates and brackets",
  href: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets"
};
const WHO_BMI = {
  label: "World Health Organization — Obesity and overweight",
  href: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight"
};
const WHO_ASIA = {
  label: "WHO Expert Consultation — Appropriate body-mass index for Asian populations (The Lancet, 2004)",
  href: "https://doi.org/10.1016/S0140-6736(03)15268-3"
};
const MIFFLIN = {
  label: "Mifflin et al. — A new predictive equation for resting energy expenditure in healthy individuals (Am J Clin Nutr, 1990)",
  href: "https://doi.org/10.1093/ajcn/51.2.241"
};
const ACOG_DUE = {
  label: "ACOG — Methods for Estimating the Due Date (Committee Opinion 700)",
  href: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date"
};

export const PAGE_SOURCES = {
  /* Financial */
  "index.html": {
    method: "src.method.mortgage",
    sources: [CFPB_MORTGAGES]
  },
  "extra-payment-calculator.html": {
    method: "src.method.extra",
    sources: [CFPB_MORTGAGES]
  },
  "rent-vs-buy-calculator.html": {
    method: "src.method.rentbuy",
    sources: [CFPB_MORTGAGES]
  },
  "dti-calculator.html": {
    method: "src.method.dti",
    sources: [CFPB_DTI, FANNIE_DTI]
  },
  "home-affordability-calculator.html": {
    method: "src.method.afford",
    sources: [CFPB_DTI, FANNIE_DTI]
  },
  "loan-calculator.html": { method: "src.method.amort", sources: [] },
  "amortization-calculator.html": { method: "src.method.amort", sources: [] },
  "payment-calculator.html": { method: "src.method.amort", sources: [] },
  "auto-loan-calculator.html": {
    method: "src.method.amort",
    sources: [{
      label: "Consumer Financial Protection Bureau — Auto loans",
      href: "https://www.consumerfinance.gov/consumer-tools/auto-loans/"
    }]
  },
  "interest-calculator.html": {
    method: "src.method.growth",
    sources: [{
      label: "U.S. Securities and Exchange Commission, Investor.gov — Compound Interest Calculator",
      href: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"
    }]
  },
  "investment-calculator.html": {
    method: "src.method.growth",
    sources: [{
      label: "U.S. Securities and Exchange Commission, Investor.gov — Compound Interest Calculator",
      href: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"
    }]
  },
  "retirement-calculator.html": {
    method: "src.method.growth",
    sources: [{
      label: "Internal Revenue Service — Retirement plans",
      href: "https://www.irs.gov/retirement-plans"
    }]
  },
  "currency-calculator.html": { method: "src.method.currency", sources: [] },
  "inflation-calculator.html": {
    method: "src.method.inflation",
    sources: [{
      label: "U.S. Bureau of Labor Statistics — Consumer Price Index",
      href: "https://www.bls.gov/cpi/"
    }]
  },
  "income-tax-calculator.html": {
    method: "src.method.income",
    sources: [IRS_2026, IRS_RATES]
  },
  "salary-calculator.html": { method: "src.method.salary", sources: [] },

  /* Fitness and health */
  "bmi.html": {
    method: "src.method.bmi",
    sources: [WHO_BMI, WHO_ASIA]
  },
  "calorie-calculator.html": {
    method: "src.method.calorie",
    sources: [MIFFLIN]
  },
  "body-fat-calculator.html": { method: "src.method.bodyfat", sources: [] },
  "bmr-calculator.html": {
    method: "src.method.bmr",
    sources: [MIFFLIN]
  },
  "macro-calculator.html": {
    method: "src.method.macro",
    sources: [{
      label: "U.S. Departments of Agriculture and Health and Human Services — Dietary Guidelines for Americans",
      href: "https://www.dietaryguidelines.gov/"
    }]
  },
  "ideal-weight-calculator.html": { method: "src.method.idealweight", sources: [] },
  "pregnancy-calculator.html": {
    method: "src.method.pregnancy",
    sources: [ACOG_DUE]
  },
  "due-date-calculator.html": {
    method: "src.method.duedate",
    sources: [ACOG_DUE]
  }
};
