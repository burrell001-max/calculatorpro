/* Method, formula, assumptions, a worked example and sources for the money,
   tax and health calculators (the finance and health groups).
   tools/build.mjs renders this after the calculator on each page, plus a
   last-reviewed date, so the page says how the number is produced and where
   the thresholds and rules come from.

   method        key in the UI dictionaries (i18n/*.js), English text in
                 content/ui-common.mjs; the build bakes the translation.
   formula       English formula text, shown on the English page.
   assumptions   English list of assumptions, shown on the English page.
   example       English worked example, shown on the English page.
   sources       only links that have been checked to load and to state the rule
                 the calculator applies. Pages without a single authoritative
                 source get a method note and the review date, not a padded
                 citation list.

   The build fails if a page in the finance or health groups has no entry here,
   or if an entry points at a page that is not in those groups. */

/* Real date of the latest review of these pages (today's date when they were
   checked against the formulas and sources below). */
export const REVIEWED = "2026-12-26";

const CFPB_MORTGAGES = {
  label: "Consumer Financial Protection Bureau — Mortgages",
  href: "https://www.consumerfinance.gov/consumer-tools/mortgages/"
};
const CFPB_AMORT = {
  label: "Consumer Financial Protection Bureau — How does paying down a mortgage work?",
  href: "https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-does-it-affect-my-loan-en-1943/"
};
const CFPB_PAYMENT = {
  label: "Consumer Financial Protection Bureau — How do mortgage lenders calculate monthly payments?",
  href: "https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/"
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
const IRS_RETIREMENT = {
  label: "Internal Revenue Service — Retirement plans",
  href: "https://www.irs.gov/retirement-plans"
};
const SEC_COMPOUND = {
  label: "U.S. Securities and Exchange Commission, Investor.gov — Compound Interest Calculator",
  href: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"
};
const BLS_CPI = {
  label: "U.S. Bureau of Labor Statistics — Consumer Price Index",
  href: "https://www.bls.gov/cpi/"
};
const ECB_RATES = {
  label: "European Central Bank — Euro foreign exchange reference rates (published each working day, dated)",
  href: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"
};
const DOL_HOURS = {
  label: "U.S. Department of Labor, Wage and Hour Division — Fact Sheet #22: Hours Worked Under the Fair Labor Standards Act",
  href: "https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked"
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
const HODGDON = {
  label: "Hodgdon & Beckett (1984) — Prediction of Percent Body Fat for U.S. Navy Men from Body Circumferences and Height (Naval Health Research Center report, PDF)",
  href: "https://apps.dtic.mil/sti/tr/pdf/ADA143890.pdf"
};
const BODYFAT_REVIEW = {
  label: "Circumference-Based Predictions of Body Fat Revisited: Preliminary Results From a US Marine Corps Body Composition Survey (Frontiers in Physiology, 2022)",
  href: "https://doi.org/10.3389/fphys.2022.868627"
};
const PAI_IDEAL = {
  label: "Pai & Paloucek — The origin of the \"ideal\" body weight equations (Ann Pharmacother, 2000)",
  href: "https://doi.org/10.1345/aph.19381"
};
const DGA = {
  label: "U.S. Departments of Agriculture and Health and Human Services — Dietary Guidelines for Americans",
  href: "https://www.dietaryguidelines.gov/"
};
const ACOG_DUE = {
  label: "ACOG — Methods for Estimating the Due Date (Committee Opinion 700)",
  href: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date"
};

export const PAGE_SOURCES = {
  /* Financial */
  "index.html": {
    method: "src.method.mortgage",
    formula: "Monthly principal and interest = P × r ÷ (1 − (1 + r)^−n), where P is the loan amount, r is the annual interest rate ÷ 12 and n is the term in months. Each month interest = balance × r and the rest of the payment reduces the balance. Property tax, insurance, PMI, HOA and other costs are added as monthly amounts.",
    assumptions: [
      "Fixed interest rate for the whole term; no prepayment penalty or late fees.",
      "Property tax, insurance, PMI, HOA and other costs stay constant; escrow changes are not modelled.",
      "The scheduled payment pays off the loan exactly at the end of the term unless extra payments shorten it.",
      "Figures are estimates, not a loan offer."
    ],
    example: "$400,000 price with 20% down gives a $320,000 loan at 6.5% for 30 years (360 months). r = 0.065 ÷ 12 = 0.0054167. Payment = 320,000 × 0.0054167 ÷ (1 − 1.0054167^−360) ≈ $2,022.62 a month.",
    sources: [CFPB_MORTGAGES, CFPB_AMORT, CFPB_PAYMENT]
  },
  "extra-payment-calculator.html": {
    method: "src.method.extra",
    formula: "Start from the scheduled monthly payment on the loan. Each month interest = balance × r and the rest of the payment, plus your extra amount, reduces the balance. The tool compares the number of payments and total interest with and without the extra payment.",
    assumptions: [
      "Fixed interest rate and the same extra payment every month for the life of the loan.",
      "Extra money goes to principal only; no fees or prepayment penalty.",
      "No new borrowing is added to the balance."
    ],
    example: "$320,000 at 6.5% for 30 years has a scheduled payment of $2,022.62. Paying $200 extra each month clears the loan in 281 payments (23 years and 5 months) instead of 360, and saves about $105,429 in interest.",
    sources: [CFPB_MORTGAGES, CFPB_AMORT]
  },
  "rent-vs-buy-calculator.html": {
    method: "src.method.rentbuy",
    formula: "Monthly ownership cost = principal and interest + property tax + insurance + HOA + maintenance. Net cost of buying = down payment + total ownership costs over the years − (home value − 6% selling cost − remaining loan balance). Net cost of renting = rent for each year, rising by the rent growth rate.",
    assumptions: [
      "Home value grows at the appreciation rate you enter; rent rises once a year at the rent growth rate.",
      "Selling costs are assumed at 6% of the final home value.",
      "Maintenance is a yearly percentage of the original purchase price.",
      "Investment return is used only to show growth lost on the down payment; it is not added to the rent side of the comparison.",
      "Tax rates and local costs vary by location."
    ],
    example: "On the default $400,000 home with 20% down, 6.5% for 30 years, 1.2% property tax, $1,500 insurance, 1% maintenance, $2,200 rent rising 3% a year and 3% appreciation over 10 years, the tool compares the net cost of buying after selling with the total rent paid.",
    sources: [CFPB_MORTGAGES]
  },
  "dti-calculator.html": {
    method: "src.method.dti",
    formula: "Front-end ratio = monthly housing payment ÷ gross monthly income × 100. Back-end ratio = (monthly housing payment + other monthly debt payments) ÷ gross monthly income × 100.",
    assumptions: [
      "Uses gross monthly income before tax and other deductions.",
      "Housing includes principal, interest, property tax, homeowners insurance and HOA dues.",
      "Other debts use minimum monthly payments; living costs such as food and utilities are excluded."
    ],
    example: "Income $7,000, housing $1,900, other debts $450: front-end = 1,900 ÷ 7,000 = 27.1%; back-end = 2,350 ÷ 7,000 = 33.6%.",
    sources: [CFPB_DTI, FANNIE_DTI]
  },
  "home-affordability-calculator.html": {
    method: "src.method.afford",
    formula: "Maximum monthly payment = monthly income × DTI limit. Solve for price from: max payment = (price − down payment) × k + price × property tax rate ÷ 12 + insurance ÷ 12 + HOA + other debts, where k is the monthly payment factor r ÷ (1 − (1 + r)^−n).",
    assumptions: [
      "Fixed rate and term; property tax, insurance and HOA stay constant.",
      "Uses gross income and the back-end debt-to-income limit you choose.",
      "PMI, closing costs and maintenance are not included."
    ],
    example: "$120,000 income, $500 other debts, $60,000 down, 6.5% for 30 years, 1.2% property tax, $1,500 insurance and a 36% limit: maximum monthly payment before other debts is $3,600, giving a maximum home price of about $458,187 and a total housing payment of about $3,100 (plus $500 other debts).",
    sources: [CFPB_DTI, FANNIE_DTI, CFPB_MORTGAGES]
  },
  "loan-calculator.html": {
    method: "src.method.amort",
    formula: "Payment = P × r ÷ (1 − (1 + r)^−n), where P is the loan amount, r is the annual interest rate ÷ 12 and n is the term in months. Total paid = payment × n; total interest = total paid − P.",
    assumptions: [
      "Fixed interest rate for the whole term.",
      "Equal monthly payments; fees, insurance and late charges are not included.",
      "No extra payments or changes to the rate."
    ],
    example: "Borrow $20,000 at 6.5% for 5 years (60 payments). r = 0.065 ÷ 12 = 0.0054167. Payment = 20,000 × 0.0054167 ÷ (1 − 1.0054167^−60) ≈ $391.32. Total paid ≈ $23,479.38; total interest ≈ $3,479.38.",
    sources: [CFPB_AMORT, CFPB_PAYMENT]
  },
  "amortization-calculator.html": {
    method: "src.method.amort",
    formula: "Monthly payment = P × r ÷ (1 − (1 + r)^−n). Each month interest = remaining balance × r and principal = payment − interest. Annual rows add the interest and principal paid in that year and show the ending balance.",
    assumptions: [
      "Fixed interest rate for the whole term.",
      "Monthly payments are equal; interest is charged monthly on the remaining balance.",
      "No fees, escrow or extra payments."
    ],
    example: "$250,000 at 6.5% for 30 years (360 payments): monthly payment ≈ $1,580.17, total paid ≈ $568,861.22 and total interest ≈ $318,861.22.",
    sources: [CFPB_AMORT, CFPB_PAYMENT]
  },
  "payment-calculator.html": {
    method: "src.method.amort",
    formula: "Number of payments = −ln(1 − i × balance ÷ payment) ÷ ln(1 + i), where i = annual interest rate ÷ 12. The result is rounded up to the next whole payment. Total paid = payment × exact number of payments; total interest = total paid − balance.",
    assumptions: [
      "Fixed interest rate and the same payment every month.",
      "No new charges or purchases are added to the balance.",
      "The payment must be larger than the first month's interest."
    ],
    example: "$15,000 balance at 6% with $400 a month: i = 0.06 ÷ 12 = 0.005; n = −ln(1 − 0.005 × 15,000 ÷ 400) ÷ ln(1.005) ≈ 41.63, rounded up to 42 payments. Total paid ≈ $16,652.64; total interest ≈ $1,652.64.",
    sources: [CFPB_AMORT, CFPB_PAYMENT]
  },
  "auto-loan-calculator.html": {
    method: "src.method.amort",
    formula: "Loan amount = vehicle price × (1 + sales tax rate) − down payment − trade-in value. Monthly payment = loan amount × r ÷ (1 − (1 + r)^−n), where r is the annual rate ÷ 12 and n is the term in months.",
    assumptions: [
      "Sales tax is applied to the full vehicle price, not to the price minus the trade-in.",
      "Dealer fees, registration, warranties and add-ons are not included unless you add them to the price.",
      "Fixed interest rate for the term."
    ],
    example: "$35,000 vehicle, $5,000 down, no trade-in, 7% sales tax, 6.9% rate, 60 months: loan = 35,000 × 1.07 − 5,000 = $32,450; payment ≈ $641.02; total paid ≈ $38,461.14; total interest ≈ $6,011.14.",
    sources: [{
      label: "Consumer Financial Protection Bureau — Auto loans",
      href: "https://www.consumerfinance.gov/consumer-tools/auto-loans/"
    }, CFPB_AMORT]
  },
  "interest-calculator.html": {
    method: "src.method.growth",
    formula: "Monthly rate i = (1 + annual rate ÷ compounding periods)^(compounding periods ÷ 12) − 1. Balance = P × (1 + i)^months + deposit × ((1 + i)^months − 1) ÷ i.",
    assumptions: [
      "Deposits are made at the end of each month and stay constant.",
      "The interest rate stays constant; taxes and fees are not deducted.",
      "Compounding frequency is converted to an equivalent monthly rate."
    ],
    example: "$10,000 at 5% compounded monthly for 10 years: i = 0.05 ÷ 12 = 0.0041667, months = 120, balance ≈ $16,470.09 (interest earned ≈ $6,470.09). Adding $100 a month gives ≈ $31,998.32, of which $22,000 is deposits.",
    sources: [SEC_COMPOUND]
  },
  "investment-calculator.html": {
    method: "src.method.growth",
    formula: "Each month: balance = balance × (1 + annual return ÷ 12) + contribution. The contribution rises once a year by the yearly contribution increase percentage.",
    assumptions: [
      "The annual return is applied as an equal monthly rate and stays constant.",
      "Contributions happen at the end of each month.",
      "Fees, taxes and inflation are not modelled."
    ],
    example: "$10,000 start, $500 a month, no yearly increase, 7% return, 20 years: ending balance ≈ $300,850.72; total contributed $130,000; total earnings ≈ $170,850.72.",
    sources: [SEC_COMPOUND]
  },
  "retirement-calculator.html": {
    method: "src.method.growth",
    formula: "Balance = current savings × (1 + i)^n + monthly contribution × ((1 + i)^n − 1) ÷ i, where i = annual return ÷ 12 and n = months until retirement. Income per year = balance × withdrawal rate; income per month = income per year ÷ 12.",
    assumptions: [
      "The return is constant; real markets rise and fall.",
      "Ignores inflation, taxes, fees and Social Security.",
      "Contributions are made monthly at the end of each month."
    ],
    example: "Age 35 retiring at 65 (360 months), $50,000 saved, $800 a month, 6.5% return: savings at retirement ≈ $1,234,532. At a 4% withdrawal rate, income ≈ $49,381 a year (≈ $4,115 a month) before taxes.",
    sources: [IRS_RETIREMENT, SEC_COMPOUND]
  },
  "currency-calculator.html": {
    method: "src.method.currency",
    formula: "Converted amount = amount × exchange rate. Reverse rate = 1 ÷ exchange rate.",
    assumptions: [
      "The site stores and fetches no exchange rates; the result uses only the rate you type.",
      "The rate means units of the To currency for one unit of the From currency.",
      "Bank margins, card fees and transaction costs are not included."
    ],
    example: "Hypothetical example, not a live quote: enter 100 USD, EUR and a rate of 0.90 that you looked up yourself. Converted amount = 100 × 0.90 = 90 EUR; reverse rate = 1 ÷ 0.90 ≈ 1.111111 USD per EUR.",
    sources: [ECB_RATES]
  },
  "inflation-calculator.html": {
    method: "src.method.inflation",
    formula: "Future cost = amount × (1 + annual inflation rate)^years. What today's money will buy in the future = amount ÷ (1 + rate)^years.",
    assumptions: [
      "One constant average inflation rate for the whole period.",
      "All prices move at the same rate; actual categories differ.",
      "This is a calculation from your rate, not a forecast."
    ],
    example: "$1,000 at 3% inflation for 10 years: future cost = 1,000 × 1.03^10 ≈ $1,343.92. The same $1,000 in ten years buys about $744.09 of today's goods.",
    sources: [BLS_CPI]
  },
  "income-tax-calculator.html": {
    method: "src.method.income",
    formula: "Taxable income = gross income − pre-tax deductions − standard deduction. Tax = sum over each bracket of (income in that bracket × bracket rate). Effective rate = tax ÷ gross income; marginal rate = rate on the last dollar of taxable income.",
    assumptions: [
      "Tax year 2026 federal brackets and standard deduction (single $16,100; married filing jointly $32,200) from IRS Revenue Procedure 2025-32; these generally apply to returns filed in 2027.",
      "Only single and married-filing-jointly statuses; no state income tax, Social Security or Medicare, credits or itemized deductions.",
      "Pre-tax deductions lower taxable income. This is a planning estimate, not tax advice."
    ],
    example: "$85,000 single, no deductions: taxable income = 85,000 − 16,100 = 68,900. Tax = 10% × 12,400 + 12% × 38,000 + 22% × 18,500 = $9,870.00; effective rate ≈ 11.6%, marginal rate 22%.",
    sources: [IRS_2026, IRS_RATES]
  },
  "salary-calculator.html": {
    method: "src.method.salary",
    formula: "Annual pay = amount × hours per week × weeks per year for hourly pay; amount × weeks per year for weekly; amount × weeks per year ÷ 2 for bi-weekly; amount × 12 for monthly; as entered for annual. Each other period = annual pay ÷ periods per year (2,080 hours for 40 hours × 52 weeks).",
    assumptions: [
      "Gross pay before tax, retirement contributions, insurance and other deductions.",
      "Uses the hours per week and weeks per year you enter; no overtime premium.",
      "Daily pay assumes 5 working days per week."
    ],
    example: "$25 an hour, 40 hours a week, 52 weeks a year: annual = 25 × 40 × 52 = $52,000.00; weekly $1,000.00; bi-weekly $2,000.00; monthly $4,333.33; hourly $25.00; daily = 52,000 ÷ 260 = $200.00.",
    sources: [DOL_HOURS]
  },

  /* Fitness and health */
  "bmi.html": {
    method: "src.method.bmi",
    formula: "BMI = weight in kilograms ÷ (height in metres)². US units: kilograms = pounds × 0.45359237; metres = inches × 0.0254.",
    assumptions: [
      "Adult cut-offs from the WHO: under 18.5 underweight; 18.5–24.9 normal weight; 25–29.9 overweight; 30 and over obese.",
      "BMI does not measure muscle or body fat and is not for children, pregnancy or diagnosis.",
      "The healthy weight range is the weight for BMI 18.5 to 24.9 at your height."
    ],
    example: "5 ft 10 in = 70 in = 1.778 m; 160 lb = 72.5748 kg. BMI = 72.5748 ÷ 1.778² ≈ 23.0 (normal weight).",
    sources: [WHO_BMI, WHO_ASIA]
  },
  "calorie-calculator.html": {
    method: "src.method.calorie",
    formula: "Mifflin-St Jeor resting energy (BMR) = 10 × kg + 6.25 × cm − 5 × age + 5 (men) or − 161 (women). Daily calories = BMR × activity factor (1.2 to 1.9).",
    assumptions: [
      "Adult Mifflin-St Jeor equation; not for children, pregnancy or people with very high muscle mass.",
      "The activity factor is an estimate from your usual weekly activity.",
      "The 500-calorie offset uses the rough 3,500-calorie-per-pound rule and is not a promise."
    ],
    example: "Man, age 30, 70 in (177.8 cm), 170 lb (77.11 kg): BMR = 10 × 77.11 + 6.25 × 177.8 − 5 × 30 + 5 ≈ 1,737 calories. At light activity (1.375), maintain ≈ 1,737 × 1.375 ≈ 2,389 calories a day.",
    sources: [MIFFLIN]
  },
  "bmr-calculator.html": {
    method: "src.method.bmr",
    formula: "Mifflin-St Jeor = 10 × kg + 6.25 × cm − 5 × age + 5 (men) or − 161 (women). Revised Harris-Benedict = 88.362 + 13.397 × kg + 4.799 × cm − 5.677 × age (men) or 447.593 + 9.247 × kg + 3.098 × cm − 4.33 × age (women).",
    assumptions: [
      "Adult equations; the result is resting energy, not total daily needs.",
      "Uses sex, age, height and weight; body composition is not measured.",
      "Harris-Benedict is an older equation shown for comparison."
    ],
    example: "Man, age 30, 70 in (177.8 cm), 170 lb (77.11 kg): Mifflin-St Jeor ≈ 1,737 calories a day; revised Harris-Benedict ≈ 1,804 calories a day.",
    sources: [MIFFLIN]
  },
  "body-fat-calculator.html": {
    method: "src.method.bodyfat",
    formula: "Men: body fat % = 86.01 × log10(waist − neck) − 70.041 × log10(height) + 36.76. Women: 163.205 × log10(waist + hip − neck) − 97.684 × log10(height) − 78.387. Measurements are in inches.",
    assumptions: [
      "Uses the U.S. Navy circumference formula with a base-10 logarithm.",
      "Tape measurements are easy to get wrong; one inch can move the result by about a point.",
      "Estimates body fat for adults; not a diagnosis and not for children or pregnancy."
    ],
    example: "Man, 70 in tall, 15 in neck, 34 in waist, 170 lb: 86.01 × log10(34 − 15) − 70.041 × log10(70) + 36.76 ≈ 17.5% body fat (fitness band). Fat mass ≈ 29.8 lb; lean mass ≈ 140.2 lb.",
    sources: [HODGDON, BODYFAT_REVIEW]
  },
  "macro-calculator.html": {
    method: "src.method.macro",
    formula: "Protein grams = calories × protein % ÷ 400; carbohydrate grams = calories × carbohydrate % ÷ 400; fat grams = calories × fat % ÷ 900. This uses 4 calories per gram of protein and carbohydrate and 9 calories per gram of fat.",
    assumptions: [
      "Splits the calorie total you enter by the selected ratio; it does not set your calorie target.",
      "Uses the standard 4/4/9 calories per gram values shown on food labels.",
      "General information only; special diets need a doctor or dietitian."
    ],
    example: "2,200 calories on the balanced 30/40/30 plan: protein = 2,200 × 0.30 ÷ 4 = 165 g; carbohydrate = 2,200 × 0.40 ÷ 4 = 220 g; fat = 2,200 × 0.30 ÷ 9 ≈ 73 g.",
    sources: [DGA]
  },
  "ideal-weight-calculator.html": {
    method: "src.method.idealweight",
    formula: "Let h be inches over 5 ft (60 in). Men: Devine 50 + 2.3h kg; Robinson 52 + 1.9h kg; Miller 56.2 + 1.41h kg; Hamwi 48 + 2.7h kg. Women: Devine 45.5 + 2.3h kg; Robinson 49 + 1.7h kg; Miller 53.1 + 1.36h kg; Hamwi 45.5 + 2.2h kg.",
    assumptions: [
      "Four adult formulas that assume a height of 5 ft or more.",
      "Kilogram results are converted to pounds and rounded to whole pounds.",
      "These formulas were built for clinical dosing references, not personal weight targets."
    ],
    example: "Man 5 ft 8 in (h = 8): Devine = 50 + 2.3 × 8 = 68.4 kg (151 lb); Robinson = 52 + 1.9 × 8 = 67.2 kg (148 lb); Miller = 56.2 + 1.41 × 8 = 67.48 kg (149 lb); Hamwi = 48 + 2.7 × 8 = 69.6 kg (153 lb).",
    sources: [PAI_IDEAL]
  },
  "pregnancy-calculator.html": {
    method: "src.method.pregnancy",
    formula: "Due date = first day of last period + 280 days + (cycle length − 28) days. Days pregnant = days since the last period; weeks = days ÷ 7; trimester: first through week 12, second through week 27, third from week 28.",
    assumptions: [
      "Naegele's rule, which assumes a regular cycle and that conception happened about 14 days after the last period.",
      "An early ultrasound can change the estimated date.",
      "Planning estimate only, not medical advice."
    ],
    example: "Last period September 1, 2026 with a 28-day cycle: due date = September 1, 2026 + 280 days = June 8, 2027. On December 26, 2026 that is 116 days, or 16 weeks 4 days (second trimester).",
    sources: [ACOG_DUE]
  },
  "due-date-calculator.html": {
    method: "src.method.duedate",
    formula: "Due date = conception date + 266 days. Equivalent last-period date = conception date − 14 days. Days pregnant = days since that equivalent last-period date.",
    assumptions: [
      "Assumes conception happened 14 days after the last period and a 28-day cycle.",
      "A conception date can be uncertain because sperm can survive for several days.",
      "Planning estimate only, not medical advice."
    ],
    example: "Conception date September 1, 2026: due date = September 1, 2026 + 266 days = May 25, 2027; equivalent last-period date = August 18, 2026.",
    sources: [ACOG_DUE]
  }
};
