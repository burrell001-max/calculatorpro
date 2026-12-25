export default {
  slug: "amortization-explained",
  title: "Amortization Explained: How Each Payment Splits",
  desc: "Amortization is why early loan payments are mostly interest. See the formula in plain words, a worked example, and how extra principal changes the schedule.",
  date: "2026-12-18",
  dateLabel: "December 18, 2026",
  author: "CalculatorPro Editorial Team",
  section: "Mortgage guides",
  tools: [["tool.amortization", "amortization-calculator.html"], ["tool.mortgage", "index.html"], ["tool.extra", "extra-payment-calculator.html"]],
  body: `<p>Amortization sounds technical, but it describes something simple: spreading a loan into equal payments so that the balance reaches zero exactly at the end of the term. Along the way, each payment is split between interest and principal, and the split changes every month. Understanding that change is the key to reading a loan schedule, judging an extra payment, and comparing offers with different rates or terms.</p>

<h2>The fixed payment formula in words</h2>
<p>For a fixed-rate loan, the monthly payment is worked out like this: multiply the loan amount by the monthly interest rate, then divide by one minus the result of dividing one by one plus the monthly rate raised to the number of payments. In symbols, the payment equals the principal times the monthly rate, divided by one minus (one plus the monthly rate) raised to the power of negative payments.</p>
<p>The monthly rate is the annual rate divided by twelve. A 6.5 percent annual rate becomes about 0.005417 per month. The formula looks intimidating, but it does one job: it finds the payment that covers this month's interest and still leaves enough principal reduction to finish the loan on time. Every loan calculator on this site uses the same formula.</p>

<h2>Interest first, principal later</h2>
<p>The reason the split shifts is that interest is charged on the balance still owed. At the start, the balance is close to the full loan amount, so interest takes a large share. As principal is paid down, the balance shrinks, interest takes a smaller share, and principal gets the rest. The payment itself does not change on a fixed-rate loan, but the mix inside it does.</p>

<h3>A worked example</h3>
<p>Take a 250,000 dollar loan at 6.5 percent over 30 years. The monthly principal-and-interest payment is about 1,580 dollars. In month one, interest is 250,000 times 0.005417, which is roughly 1,354 dollars. Only about 226 dollars goes to principal. In month two, interest is charged on the slightly smaller balance, so principal is a little higher.</p>
<p>After a full year, 12 payments of about 1,580 dollars total around 18,960 dollars, yet the balance has fallen only to roughly 247,200 dollars. Most of what was paid in year one was interest. By the middle years, the split is closer to even, and in the final years most of each payment goes to principal. Across the full 30 years, payments total about 568,900 dollars, so total interest is roughly 318,900 dollars, more than the amount borrowed. This is why the term and the rate matter so much.</p>
<p>Run your own numbers in the <a href="amortization-calculator.html">amortization calculator</a> to see the yearly table, or use the <a href="index.html">mortgage calculator</a> for a payment that includes taxes and insurance. For an auto loan with a shorter term, the <a href="auto-loan-calculator.html">auto loan calculator</a> uses the same method.</p>

<h2>Reading an amortization schedule</h2>
<p>A schedule lists each period with the payment, the interest portion, the principal portion and the ending balance. Lenders and calculators often group it by year, because month-by-month detail is long and the yearly totals show the trend clearly. When you read one, check three things:</p>
<ul>
<li><strong>The interest column should fall every year.</strong> If it does not, the rate or term is probably entered wrong.</li>
<li><strong>The balance should fall faster as time goes on.</strong> Slow progress in the first few years is normal, not a sign of an error.</li>
<li><strong>The total interest</strong> is the sum of the interest column, not the interest rate applied to the price.</li>
</ul>
<p>Seeing the slow early progress can be a useful reality check. Selling after two or three years usually builds very little equity from payments alone, which is why the <a href="blog-rent-vs-buy-break-even.html">rent vs. buy break-even guide</a> treats closing and selling costs as a major factor.</p>

<h2>How extra principal changes the schedule</h2>
<p>An extra payment goes straight to principal, so it lowers the balance immediately. Every later month then charges interest on a smaller balance. The scheduled payment stays the same, so the loan simply finishes sooner. On the same 250,000 dollar loan at 6.5 percent, adding 200 dollars a month to principal reduces the payoff time to about 22 years instead of 30 and cuts total interest to roughly 221,000 dollars, a saving of about 98,000 dollars. Try your own figure in the <a href="extra-payment-calculator.html">extra payment calculator</a> and see the schedule change in the <a href="amortization-calculator.html">amortization calculator</a>.</p>
<p>Two practical cautions apply. First, make sure the extra amount is applied to principal and shows up on the next statement; some servicers hold unexplained overpayments aside. Second, keep an emergency fund before sending large sums, because money paid to a lender is hard to get back. Our guide to <a href="blog-how-extra-payments-cut-interest.html">how extra payments cut interest</a> covers the trade-offs, and the <a href="blog-how-mortgages-work.html">mortgage overview</a> explains the surrounding costs.</p>

<h2>Other loans that amortize</h2>
<p>Auto loans, personal loans and many student loans amortize in the same way, just over shorter terms. A five-year car loan at 7 percent has much less total interest than a 30-year mortgage not only because the rate is lower but also because the balance clears quickly. Some loans are interest-only for a period or have balloon payments at the end; those are not fully amortizing, and the payment can jump later. Always check whether the quoted payment includes every required amount.</p>
<p>Whether you are comparing a 15-year and a 30-year mortgage or checking a refinance offer, the schedule tells the honest story. Compare offers with the <a href="loan-calculator.html">loan calculator</a>, confirm the term effect with the <a href="blog-15-vs-30-year-mortgage.html">15 vs. 30 year guide</a>, and remember that these examples are estimates, not financial advice.</p>`
};
