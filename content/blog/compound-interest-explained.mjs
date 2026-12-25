export default {
  slug: "compound-interest-explained",
  title: "How Compound Interest Works (With Examples)",
  desc: "Compound interest pays interest on your interest. See the formula, how compounding frequency works, the rule of 72, and how the same math works against borrowers.",
  date: "2026-12-16",
  dateLabel: "December 16, 2026",
  author: "CalculatorPro Editorial Team",
  section: "Money guides",
  tools: [["tool.interest", "interest-calculator.html"], ["tool.investment", "investment-calculator.html"], ["tool.retirement", "retirement-calculator.html"]],
  body: `<p>Compound interest is interest paid on interest. When a balance earns a return, that return is added to the balance, and the next period's interest is calculated on the larger amount. Over short periods the effect is modest. Over decades it can matter more than the amount you originally put in. The same mechanism works against you when you borrow at a high rate and do not pay the balance down.</p>

<h2>Simple interest versus compound interest</h2>
<p>With simple interest, the interest is calculated only on the original amount. At 5 percent simple interest, 10,000 dollars earns 500 dollars a year, or 5,000 dollars over ten years, for a total of 15,000 dollars. With compound interest, each year's interest joins the balance and starts earning too. At 5 percent compounded yearly, 10,000 dollars grows to about 16,289 dollars after ten years. The extra 1,289 dollars came from interest earning interest.</p>

<h2>The compound interest formula</h2>
<p>The basic formula is A equals P times (1 plus r divided by n) raised to the power of n times t. Here A is the final amount, P is the starting principal, r is the annual rate as a decimal, n is how many times interest is added each year, and t is the number of years. For monthly compounding, n is 12. Daily compounding uses 365.</p>
<h3>A monthly example</h3>
<p>Put 10,000 dollars at 5 percent for 10 years with monthly compounding. The monthly rate is 0.05 divided by 12, about 0.004167, and there are 120 months. The balance grows to 10,000 times (1.004167) to the power 120, which is about 16,467 dollars. More frequent compounding adds a little more than annual compounding, but the rate and the time matter far more than the frequency. Changing the frequency mainly matters when the rate is high or the time is long. Doubling the rate roughly doubles the growth; doubling the time does much more.</p>
<p>The <a href="interest-calculator.html">interest calculator</a> lets you change the rate, the time, the compounding frequency and a monthly deposit to see the yearly balance.</p>

<h2>Adding regular deposits</h2>
<p>Most real savings plans are not a single lump sum. Money goes in every month, and each deposit has its own years to grow. In the same example, adding 100 dollars a month to the 10,000 dollars at 5 percent for 10 years lifts the ending balance to roughly 32,000 dollars. That is 22,000 dollars of your own money (the 10,000 start plus 12,000 of deposits) and about 10,000 dollars of interest.</p>
<p>This is why starting early is so powerful. A deposit made in year one has ten years to compound, while a deposit made in year nine has only one. The <a href="investment-calculator.html">investment calculator</a> shows the yearly split between contributions and earnings, and the <a href="retirement-calculator.html">retirement calculator</a> projects a long-term savings plan to retirement.</p>

<h2>The rule of 72</h2>
<p>A handy shortcut estimates how long money takes to double. Divide 72 by the annual percentage return. At 6 percent, 72 divided by 6 is 12 years. At 9 percent it is about 8 years. The rule is approximate, and it works less well at very high rates, but it gives a quick sense of scale when comparing scenarios. It also shows the cost of fees: a 1 percent fee that lowers a 7 percent return to 6 percent stretches the doubling time from about 10.3 years to 12 years, which over a career is a large difference.</p>

<h2>When compounding works against you</h2>
<p>Borrowing at a high rate is compound interest in reverse. Credit card interest is typically calculated on the unpaid balance, so any interest not paid becomes part of the balance that interest is charged on next month. As an illustration, a 5,000 dollar balance at a 22 percent annual rate, with no payments, grows to about 6,218 dollars after one year with monthly compounding. That is 1,218 dollars of interest in a single year. Minimum payments slow the growth but can still leave most of the payment covering interest for a long time.</p>
<p>Mortgages and auto loans are also amortized, but the payment is set so the balance clears on schedule. Their interest is still calculated on the remaining balance, which is why early payments are mostly interest and why extra principal has an outsized effect. The <a href="payment-calculator.html">payment calculator</a> shows how long a fixed payment takes to clear a balance, and the <a href="blog-amortization-explained.html">amortization guide</a> explains the payment split.</p>

<h2>Time, contributions and inflation</h2>
<p>When people compare saving plans, they often focus on the return. In practice, the amount contributed and the number of years contribute at least as much. Raising a monthly contribution by 100 dollars early in a 30-year plan can outweigh a small difference in return. That said, higher returns usually come with more risk and volatility, and a calculator assumes a smooth average that no real market delivers.</p>
<p>It also helps to think in today's money. If inflation runs at 3 percent, a dollar in twenty years buys much less than a dollar today. Our <a href="inflation-calculator.html">inflation calculator</a> shows how purchasing power changes, and subtracting inflation from a nominal return gives a rough real return. A 7 percent nominal return with 3 percent inflation is about 4 percent in real terms, which is the number that matters for long-term plans.</p>
<p>The <a href="blog-how-mortgages-work.html">mortgage overview</a> explains the other side of long-term borrowing, and comparing growth with loan costs is the core of the <a href="blog-refinancing-when-it-pays-off.html">refinancing break-even guide</a>. All examples here are illustrative estimates, not predictions or financial advice.</p>`
};
