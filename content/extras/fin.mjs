/* English explanations and FAQs for the financial calculator pages.
   Formula details match content/pages/calc.mjs. */

export default {
  "loan-calculator": {
    html: `<h2>How the loan calculator works</h2>
<p>This tool estimates the monthly payment on a fixed-rate loan. Enter the amount you borrow, the yearly interest rate and the term in years. It uses the standard amortizing payment formula: the monthly rate is the yearly rate divided by twelve, and the payment equals the amount times the monthly rate divided by one minus the rate compounded over the number of payments.</p>
<h2>An example</h2>
<p>Borrow $20,000 at 6.5% for 5 years. The monthly rate is about 0.54%, the term is 60 payments, and the estimated payment is roughly $391. Across the term you would pay back about $23,480, so roughly $3,480 of that is interest. Change the term to 3 years and the payment rises, while the total interest falls.</p>
<h2>What to keep in mind</h2>
<p>The result covers principal and interest only. Fees, insurance and late charges are not included. A fixed rate keeps the payment the same every month, which makes budgeting simple. Use the <a href="amortization-calculator.html">amortization calculator</a> to see how each payment splits between interest and principal, and the <a href="payment-calculator.html">payment calculator</a> to do the reverse: start from a payment and see how long it takes to clear a balance. For background on how loans are structured, read <a href="blog-how-mortgages-work.html">how mortgages work</a>. Rates change over time, so compare the result with a real quote before you commit. Figures are estimates only and not a loan offer.</p>`,
    faq: [
      ["Does the loan calculator include fees or insurance?", "No. It returns principal and interest only. Origination fees, insurance products and late charges change the real cost, so ask your lender for the annual percentage rate, which folds fees into one number."],
      ["What happens if I choose a shorter term?", "The monthly payment goes up because the same balance is spread over fewer months. Total interest falls, often by a lot, because you borrow the money for less time."],
      ["Can I use it for a personal loan or a student loan?", "Yes, for any fixed-rate loan repaid in equal monthly installments. For a mortgage with taxes and insurance, use the main mortgage calculator, and for a car, the auto loan calculator has sales tax fields."],
      ["Why is the payment different from what my bank quoted?", "Small differences come from rounding, the exact day your payment is due, and any fees financed into the loan. Treat the result as an estimate and compare it with the lender's truth-in-lending disclosure."]
    ]
  },

  "amortization-calculator": {
    html: `<h2>What amortization means</h2>
<p>Amortization is the process of paying off a loan in equal installments where part of each payment covers interest and part reduces the balance. Early in the loan most of the payment is interest; later, more goes to principal. This page lays out the split year by year so you can see the balance shrink.</p>
<h2>How the schedule is built</h2>
<p>The calculator first finds the monthly payment from the loan amount, rate and term. Each month it charges interest on the remaining balance at one twelfth of the yearly rate, subtracts that from the payment and applies the rest to principal. The annual rows add up the interest and principal paid in each year and show the ending balance. The defaults use a $250,000 loan at 6.5% over 30 years.</p>
<h2>Why the table matters</h2>
<p>Reading the schedule shows why extra payments early are so effective. Every dollar of principal removed early also removes all future interest that dollar would have generated. To test that, try the <a href="extra-payment-calculator.html">extra payment calculator</a> and compare the payoff date with the <a href="index.html">mortgage calculator</a>. Our guide to <a href="blog-amortization-explained.html">amortization</a> explains the curve in more detail, and <a href="blog-how-extra-payments-cut-interest.html">how extra payments cut interest</a> covers practical ways to pay faster. The numbers are estimates for a fixed-rate loan and ignore fees and escrow. Your lender can send a full amortization schedule for the exact loan you sign.</p>`,
    faq: [
      ["Why does interest take most of my early payments?", "Interest is charged on what you still owe. When the balance is close to the full loan amount, the interest cost of one month is large relative to the payment, leaving only a small slice for principal."],
      ["Does the annual table match my lender's statement exactly?", "Not always. Lenders differ on rounding, payment dates and whether interest accrues daily. The totals should be close, but small gaps of a few dollars can appear over a year."],
      ["Can I see how a lump-sum payment changes the schedule?", "Enter the new balance and a shorter remaining term to approximate it, or use the extra payment calculator, which reruns the schedule with a recurring additional principal amount."],
      ["Is the schedule valid for an adjustable-rate loan?", "No. It assumes one fixed rate for the whole term. An adjustable-rate mortgage resets, so each new rate needs a fresh schedule."]
    ]
  },

  "auto-loan-calculator": {
    html: `<h2>Estimating a car payment</h2>
<p>This calculator turns a vehicle price into a monthly payment. It starts with the price, adds sales tax, subtracts your down payment and trade-in value, and then amortizes the remaining loan at your rate and term in months. The default example is a $35,000 car with $5,000 down, 7% tax, a 6.9% rate and a 60-month loan.</p>
<h2>What the numbers include</h2>
<p>Sales tax is applied to the full vehicle price in this tool. Some states tax only the price minus the trade-in value, which lowers the amount financed. The total cost row adds the down payment and trade-in back in so you can compare offers on an all-in basis. Dealer fees, registration, extended warranties and gap insurance are not included unless you fold them into the price.</p>
<h2>Ways to lower the payment</h2>
<ul>
<li>Increase the down payment or trade in a car that is paid off.</li>
<li>Choose a shorter term. A 48-month loan costs more each month but far less interest than a 72-month loan.</li>
<li>Compare rates from a credit union before the dealer runs your credit.</li>
</ul>
<p>A longer term lowers the payment but keeps you in debt longer and can leave you owing more than the car is worth. Compare a car payment with your other debts using the <a href="loan-calculator.html">loan calculator</a> and check whether it fits your income with the <a href="dti-calculator.html">debt-to-income calculator</a>. Ask the lender for the total of all payments before you sign. Figures are estimates and not a financing offer.</p>`,
    faq: [
      ["Why is the amount financed larger than price minus down payment?", "Because sales tax is added to the price before the down payment and trade-in are subtracted. On the default example, tax adds $2,450 to the amount borrowed."],
      ["Is a 72-month auto loan a good idea?", "It lowers the monthly payment but raises total interest and keeps you paying long after the warranty ends. Many cars lose value faster than the loan balance falls over that term."],
      ["Does a trade-in reduce the sales tax?", "It depends on your state. This calculator applies tax to the full price. Check your state's rules, since a tax credit for trade-ins can change the amount financed."],
      ["What rate should I type in?", "Use the annual percentage rate from a real pre-approval offer. Rates depend on credit score, loan term, whether the car is new or used, and the lender."]
    ]
  },

  "interest-calculator": {
    html: `<h2>Compound interest made visible</h2>
<p>This calculator shows how a balance grows when it earns interest and you add money regularly. Enter a starting balance, a yearly rate, a time horizon, how often interest compounds and an optional monthly deposit. The tool converts the yearly rate to a monthly equivalent, then applies the compound interest formula to your starting amount and to each deposit.</p>
<h2>An example</h2>
<p>Start with $10,000 at 5% compounded monthly for 10 years and add nothing. The ending balance is about $16,470, so roughly $6,470 is interest earned. Add $100 a month and the balance climbs to about $32,000. The $10,000 start plus $12,000 of new deposits make up $22,000 of that, and the rest is interest.</p>
<h2>Why compounding frequency matters</h2>
<p>More frequent compounding pushes the annual yield slightly above the stated rate. Daily compounding at 5% gives an effective yield of about 5.13%, while annual compounding gives exactly 5%. The gap grows with the rate and the time involved. The yearly table shows how much of the balance came from deposits and how much from interest.</p>
<p>This is the same mechanism behind savings accounts, bonds and long-term investing. Explore it further with the <a href="investment-calculator.html">investment calculator</a>, which lets contributions rise each year, and the <a href="retirement-calculator.html">retirement calculator</a>. Our guide <a href="blog-compound-interest-explained.html">how compound interest works</a> covers the formula and the rule of 72 in plain language. Returns are never guaranteed, and results are estimates that ignore taxes and fees.</p>`,
    faq: [
      ["What is the difference between simple and compound interest?", "Simple interest is paid only on the original amount. Compound interest is paid on the original amount plus interest already earned, which makes the balance grow faster over time."],
      ["Which compounding option should I pick?", "Match the account or product you are modelling. Savings accounts often compound daily or monthly, while many bonds pay twice a year and some certificates compound annually."],
      ["Does the order of deposits matter in the result?", "The calculator treats deposits as happening at the end of each month. Depositing earlier in the month would add a little more interest, so real results can be slightly higher."],
      ["Why is my bank's advertised yield higher than the rate I entered?", "Banks often quote the annual percentage yield, which already reflects compounding. A 5% rate compounded daily gives an effective yield near 5.13%."]
    ]
  },

  "payment-calculator": {
    html: `<h2>From a payment to a payoff date</h2>
<p>Most loan tools ask how long you want to borrow. This one works the other way: enter a balance, a rate and the monthly payment you plan to make, and it estimates how long the debt will take to clear. It solves the amortization formula for the number of payments and rounds up to the next whole month.</p>
<h2>An example</h2>
<p>Suppose you owe $15,000 at 6% and pay $400 a month. The first month charges about $75 in interest, so most of the payment cuts the balance. The formula gives about 42 months to pay off, with total interest near $1,650. Raise the payment to $500 and the payoff drops to roughly 33 months and the interest cost falls to about $1,300.</p>
<h2>Why the payment has to clear the interest</h2>
<p>If the payment is no larger than the monthly interest, the balance never falls. The tool shows a warning when that happens, including the minimum interest amount for the balance you entered. Always pay more than that figure, and aim to pay well above it so progress is visible.</p>
<p>This view is useful for credit cards, store accounts and car loans where you decide the payment. For a payment set by the lender, use the <a href="loan-calculator.html">loan calculator</a> or the <a href="amortization-calculator.html">amortization calculator</a>. To see how extra principal shortens a mortgage, try the <a href="extra-payment-calculator.html">extra payment calculator</a>. The estimate assumes a fixed rate and no new charges added to the balance.</p>`,
    faq: [
      ["Why does the calculator round the payoff up to a whole month?", "Payments come once a month, so a fractional result is not a date you can use. The final payment is usually smaller than the regular amount because the loan ends partway through that month."],
      ["How much of my payment goes to interest each month?", "Multiply the remaining balance by one twelfth of the yearly rate. On $15,000 at 6%, that is $75 in the first month, so a $400 payment reduces the balance by about $325."],
      ["Can I use this for a credit card?", "Yes, if the rate stays fixed and you add no new purchases. Many cards have variable rates and new spending, so treat the result as a rough guide and pay more than the minimum."],
      ["What if I pay an amount that is only slightly above the interest?", "The payoff takes a very long time and small changes have a large effect. Raising the payment by even $50 can cut years off the schedule."]
    ]
  },

  "retirement-calculator": {
    html: `<h2>Projecting retirement savings</h2>
<p>This tool gives a rough picture of your nest egg at retirement. Enter your current age, the age you plan to stop working, what you have saved, what you add each month, an expected annual return and a withdrawal rate. It compounds your current savings and monthly contributions until retirement, then estimates the yearly income your balance could support.</p>
<h2>An example</h2>
<p>A 35-year-old with $50,000 saved, adding $800 a month and earning 6.5% a year until age 65 has 30 years of growth. The projected balance is roughly $1.23 million. At a 4% withdrawal rate, that supports about $49,000 a year, or a little over $4,100 a month, before taxes. The tool also splits the total into the money you contributed and the growth you earned.</p>
<h2>Assumptions that change everything</h2>
<p>The return is a guess, not a promise. Real markets fall as well as rise, and a bad decade near the end of your career hurts more than a bad decade early on. The estimate also ignores inflation, taxes, fees and Social Security, so the income figure is in today's dollars only if you pick a return that is already after inflation.</p>
<p>Try a lower return and a higher return to see the range of outcomes, then compare balances in the <a href="investment-calculator.html">investment calculator</a> and see what rising prices do in the <a href="inflation-calculator.html">inflation calculator</a>. Our guide <a href="blog-compound-interest-explained.html">how compound interest works</a> explains why starting early matters more than the amount you start with. This is an educational estimate, not financial advice.</p>`,
    faq: [
      ["What withdrawal rate should I use?", "Four percent is a common starting point from historical research, but it is not a guarantee. A lower rate is safer for a long retirement, and your mix of investments and spending pattern also matter."],
      ["Does the calculator account for inflation?", "No. The balance and income are shown in nominal terms. To see today's purchasing power, subtract expected inflation from the annual return you enter."],
      ["How much should I save each month?", "There is no single figure that fits everyone. Aim to save a meaningful share of income, capture any employer match, and check the projection every year or two against your actual progress."],
      ["Is Social Security included in the income estimate?", "No. The tool covers only your own savings. Add any pension, Social Security or other income separately when you estimate the total you will have to live on."]
    ]
  },

  "investment-calculator": {
    html: `<h2>Growing an investment over time</h2>
<p>This calculator projects how a lump sum and regular monthly contributions can grow. It differs from the simple interest tool because you can raise your contribution each year, which models pay rises or a habit of increasing savings. Enter a starting amount, a monthly contribution, a yearly increase percentage, an expected return and a number of years.</p>
<h2>How the projection is calculated</h2>
<p>Each month the balance earns one twelfth of the annual return, then the contribution for that month is added. Once a year the contribution steps up by the percentage you set. The yearly table shows how much you put in, how much came from earnings and the ending balance. The defaults assume $10,000 to start, $500 a month, a 7% return, no annual increase and 20 years.</p>
<h2>Reading the result honestly</h2>
<p>The difference between the contributed total and the ending balance is the power of compounding: earnings themselves earn more over time. But a steady 7% every year is a simplification. Real investments move up and down, fees take a slice, and taxes depend on the account. A lower return assumption, such as 5%, gives a more cautious range.</p>
<p>Use the tool to compare scenarios, not to predict the future. See the effect of inflation in the <a href="inflation-calculator.html">inflation calculator</a>, test a savings plan for retirement in the <a href="retirement-calculator.html">retirement calculator</a>, and read <a href="blog-compound-interest-explained.html">how compound interest works</a> for the underlying math. Results are illustrative and not investment advice.</p>`,
    faq: [
      ["What annual return is realistic?", "Long-run stock market returns have averaged around 7% a year before inflation in the United States, but returns vary widely from decade to decade. A range from 4% to 8% is useful for planning."],
      ["Does the calculator include fees and taxes?", "No. Fund fees and taxes reduce the real result. A fee of 0.5% a year sounds small but can cut a large share of growth over several decades, so subtract it from your return assumption."],
      ["Should I include the yearly contribution increase?", "Use it if you plan to raise your savings as income grows. Even a 2% annual increase can meaningfully lift the final balance over a long period."],
      ["Can the balance go down in real life?", "Yes. This tool shows a smooth average path. Market drops are normal, and the value of an investment can fall as well as rise."]
    ]
  },

  "currency-calculator": {
    html: `<h2>Converting with a rate you supply</h2>
<p>This calculator converts an amount from one currency to another using an exchange rate that you enter. Type the amount, the two currency codes and the rate: how many units of the second currency one unit of the first buys. It multiplies the amount by the rate and also shows the reverse rate.</p>
<h2>Why the rate is manual</h2>
<p>Exchange rates move all day. Rather than show a stale figure and pretend it is current, the tool stores no rate at all: it asks you to look up today's rate from your bank, card issuer or a currency service and type it in. The result is only as accurate as the rate you entered, and the page shows no guessed or undated rate.</p>
<h2>What a bank adds on top</h2>
<p>The rate you see on a news site is the mid-market rate. Banks, airport kiosks and card networks usually add a margin or a fixed fee, so the rate you actually get is worse. When comparing options, convert the same amount at each provider's real rate, including fees, and check the total you would receive.</p>
<p>As a hypothetical example, if you type 100 US dollars and a rate of 0.90 that you found yourself, the result is 90 euros and the reverse rate is 1 euro = 1.111111 dollars. The tool starts with an empty rate field so it never presents an old rate as today's. This tool is for quick estimates, not accounting. For planning a trip budget, compare totals with the <a href="percentage-calculator.html">percentage calculator</a> for taxes or surcharges and the <a href="tip.html">tip calculator</a> for service charges. Figures are estimates only.</p>`,
    faq: [
      ["Why can't the calculator show live exchange rates?", "Live rates need a data provider that updates continuously. This site runs entirely in your browser with no stored rates and no third-party data feed, so you enter the rate you have found and can date it yourself."],
      ["What is the difference between the mid-market rate and the rate I get?", "The mid-market rate is the midpoint between buy and sell prices on the currency market. Providers add a margin and sometimes a fee, so your actual rate is lower when buying foreign currency."],
      ["Which direction does the rate go?", "The rate means one unit of the From currency equals that many units of the To currency. If your bank quotes one US dollar as 0.90 euros, enter 0.90 to convert dollars to euros."],
      ["Are there fees for paying by card abroad?", "Many cards charge a foreign transaction fee, often a small percentage of each purchase. Check your card's terms before relying on it overseas, and always choose to be billed in the local currency."]
    ]
  },

  "inflation-calculator": {
    html: `<h2>What rising prices do to money</h2>
<p>Inflation is the rate at which prices rise over time, which means a fixed amount of money buys less each year. This calculator shows what something costing a set amount today would cost after a number of years at an average inflation rate, and what today's amount would buy in the future.</p>
<h2>How the math works</h2>
<p>The tool compounds the inflation rate: future cost equals today's amount times one plus the rate, raised to the number of years. The defaults use $1,000, 3% inflation and 10 years. The future cost is about $1,344, a 34% increase. Put another way, $1,000 in ten years would buy only about $744 worth of goods at today's prices.</p>
<h2>Why inflation matters for planning</h2>
<p>It changes long-term decisions. A salary raise below the inflation rate is a pay cut in real terms. A savings account paying less than inflation loses purchasing power even though the balance grows. Retirement plans that ignore inflation look better than they are, so it is wise to use a return after inflation or to raise expected spending each year.</p>
<p>Try different rates to see a range: 2% is a common central bank target and 3% is a useful planning figure for many decades. Compare the future cost with what savings earn in the <a href="interest-calculator.html">interest calculator</a> and model retirement with the <a href="retirement-calculator.html">retirement calculator</a>. The <a href="salary-calculator.html">salary calculator</a> helps check whether pay keeps pace. Estimates only; actual inflation varies by category and country.</p>`,
    faq: [
      ["What inflation rate should I use?", "Many planners use 2% to 3% a year for long-run estimates, since that range matches common inflation targets and recent decades in many economies. Try a higher rate as a stress test."],
      ["What is the difference between nominal and real returns?", "A nominal return is the stated percentage before inflation. A real return subtracts inflation, which shows the actual gain in purchasing power. A 5% return with 3% inflation is about 2% real."],
      ["Does inflation affect all prices equally?", "No. Food, rent, health care and electronics move at different speeds, and your personal inflation rate depends on what you spend money on. The calculator uses one average rate for simplicity."],
      ["Can inflation ever be negative?", "Yes, that is called deflation. Enter a negative rate and the calculator will show prices falling and money buying more over time."]
    ]
  },

  "income-tax-calculator": {
    html: `<h2>Estimating US federal income tax</h2>
<p>This tool estimates federal income tax for 2026 using the standard deduction and the tax brackets for single filers and married couples filing jointly. Enter your yearly income and any pre-tax deductions such as traditional 401(k) contributions. It subtracts the deduction, walks through each bracket and reports the tax, the marginal rate and the effective rate.</p>
<h2>How the brackets work</h2>
<p>The United States uses progressive brackets. Only the income inside each band is taxed at that band's rate, not your whole income. For a single filer with $85,000 of income and no deductions, the standard deduction of $16,100 leaves $68,900 of taxable income. The first $12,400 is taxed at 10%, the next band at 12%, and the remainder at 22%. The estimated tax is about $9,870, an effective rate near 11.6%, even though the marginal rate is 22%.</p>
<h2>What is left out</h2>
<p>Social Security and Medicare taxes, state income tax, credits such as the child tax credit and itemized deductions are not included. The estimate uses 2026 brackets and assumes the standard deduction. It is a planning estimate, not tax advice.</p>
<p>See how pre-tax deductions lower your bill, then convert the result into take-home pay per month with the <a href="salary-calculator.html">salary calculator</a> and see how your pay compares with living costs using the <a href="inflation-calculator.html">inflation calculator</a>. Check what a loan payment would do to your budget with the <a href="dti-calculator.html">debt-to-income calculator</a>. Tax rules can change, so confirm the brackets with the tax authority before filing.</p>`,
    faq: [
      ["Why is my marginal rate higher than my effective rate?", "The marginal rate applies only to your last dollar of income. The effective rate is total tax divided by total income, which averages the lower rates paid on earlier dollars."],
      ["Do 401(k) contributions reduce my tax here?", "Yes, pre-tax contributions lower the income used in the estimate. Roth contributions do not reduce current taxable income, so do not enter them in the deductions field."],
      ["Does this include Social Security and Medicare?", "No. Payroll taxes are separate and generally apply to wages. State income tax is also not included, and both can change your total bill noticeably."],
      ["Is this the final tax I will owe?", "No. It ignores credits, itemized deductions and other income. Use it to understand brackets and plan, then confirm with tax software or a qualified tax professional."]
    ]
  },

  "salary-calculator": {
    html: `<h2>Converting pay between periods</h2>
<p>This calculator turns a pay figure into its equivalent for other periods: hourly, daily, weekly, bi-weekly, semi-monthly, monthly, quarterly and yearly. Enter the amount, choose the period it is paid for, and set how many hours you work each week and how many weeks you work each year. It then annualizes the figure and divides it back down.</p>
<h2>An example</h2>
<p>At $25 an hour for 40 hours a week and 52 weeks a year, the annual salary is $52,000. That equals about $1,000 a week, $2,000 bi-weekly and $4,333 a month. A $60,000 salary over the same schedule works out to about $28.85 an hour. If you work 48 weeks rather than 52, the same hourly rate gives a lower annual figure.</p>
<h2>Gross versus take-home</h2>
<p>These numbers are gross pay, before tax, retirement contributions, health insurance premiums and other deductions. Your actual paycheck will be lower. Two people with the same salary can take home different amounts because of where they live and what benefits they choose.</p>
<p>Use the <a href="income-tax-calculator.html">income tax calculator</a> to estimate federal tax on the yearly figure, and the <a href="hours-calculator.html">hours calculator</a> to total time worked in a week or shift. Compare pay with rising prices using the <a href="inflation-calculator.html">inflation calculator</a>, or see whether a mortgage fits your budget with the <a href="home-affordability-calculator.html">home affordability calculator</a>. Figures are estimates, not a job offer.</p>`,
    faq: [
      ["What is the difference between bi-weekly and semi-monthly pay?", "Bi-weekly means every two weeks, giving 26 paychecks a year. Semi-monthly means twice a month, usually on the 15th and the last day, giving 24 slightly larger paychecks."],
      ["How do I convert salary to an hourly rate?", "Divide the annual salary by the hours you work in a year. For 40 hours a week over 52 weeks, that is 2,080 hours, so $52,000 a year is $25 an hour."],
      ["Should I use 52 weeks if I get unpaid vacation?", "If you are paid hourly and take unpaid time off, enter the number of weeks you actually work. For a salaried employee, 52 weeks matches how many employers set the yearly figure."],
      ["Is overtime included?", "No. The tool uses the hours per week you enter as a single rate. For overtime at a higher rate, calculate the regular pay and overtime separately, then add them."]
    ]
  }
};
