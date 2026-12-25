/* English explanations and FAQs for the calculator pages.

   Keyed by page file stem (loan-calculator, calorie-calculator, bmi, index...).
   Each entry holds:
     html  explanatory prose (HTML fragments, no wrapper div) — optional
     faq   array of [question, answer] pairs (plain text) — optional

   tools/build.mjs injects the block into the English page and builds the
   FAQPage JSON-LD from the same faq array, so the visible FAQ and the
   structured data cannot disagree. German pages keep their own text in
   content/calc-de-extras.mjs. */

import fin from "./extras/fin.mjs";
import fit from "./extras/fit.mjs";
import math from "./extras/math.mjs";
import oth from "./extras/oth.mjs";

/* Homepage: guide index and a short directory of the other finance tools, so
   the landing page reads as a finance resource rather than a single widget.
   English only; the other languages keep the translated core page. */
const home = {
  index: {
    html: `<h2>Mortgage and money guides</h2>
<p>Plain-English guides to the numbers behind the calculators. Each one works an example and links to the tool that does the arithmetic.</p>
<ul>
  <li><a href="blog-how-mortgages-work.html">How mortgages work</a>: principal, interest, escrow and the life of a loan.</li>
  <li><a href="blog-amortization-explained.html">Amortization explained</a>: why early payments are mostly interest.</li>
  <li><a href="blog-pmi-explained.html">PMI explained</a>: what private mortgage insurance costs and how to remove it.</li>
  <li><a href="blog-rent-vs-buy-break-even.html">Rent vs. buy</a>: the break-even point and the costs on both sides.</li>
  <li><a href="blog-compound-interest-explained.html">How compound interest works</a>: growth, deposits and time.</li>
  <li><a href="blog-15-vs-30-year-mortgage.html">15-year vs. 30-year mortgage</a>: payment against total interest.</li>
  <li><a href="blog-closing-costs-explained.html">Closing costs explained</a>: what you pay at the table and why.</li>
  <li><a href="blog-how-much-house-can-you-afford.html">How much house can you afford?</a>: budget first, price second.</li>
</ul>
<h2>More finance calculators</h2>
<p>Beyond the mortgage tools above, the financial section covers borrowing, saving, pay and prices:
<a href="auto-loan-calculator.html">auto loan</a>,
<a href="payment-calculator.html">payment</a>,
<a href="interest-calculator.html">compound interest</a>,
<a href="investment-calculator.html">investment</a>,
<a href="retirement-calculator.html">retirement</a>,
<a href="currency-calculator.html">currency</a>,
<a href="inflation-calculator.html">inflation</a>,
<a href="salary-calculator.html">salary</a> and
<a href="income-tax-calculator.html">income tax</a> calculators.</p>
<p>You can also browse the <a href="fitness-and-health.html">fitness and health calculators</a>, the <a href="math-calculator.html">math calculators</a> or the <a href="other-calculator.html">everyday calculators</a>, and see every guide in the <a href="blog.html">guides index</a>.</p>`
  }
};

export const EN_EXTRA = { ...fin, ...fit, ...math, ...oth, ...home };
