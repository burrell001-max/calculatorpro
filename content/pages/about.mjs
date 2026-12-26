/* About page: who runs the site, how the calculators are built and checked. */
export const ui = {
  "about.lead": "CalculatorPro is a free collection of online calculators for money, health, math and everyday tasks. No accounts, no paywalls, no clutter: enter your numbers and get a clear answer.",
  "about.h2Author": "Who writes CalculatorPro",
  "about.pAuthor": "CalculatorPro is written and maintained by Kent Williams. The calculators and guides give general information and estimates only. They are not financial, tax or medical advice, and no professional qualifications are claimed.",
  "about.h2What": "What you can do here",
  "about.liMortgage": "Estimate a mortgage payment, the costs of owning a home, and a full payoff schedule",
  "about.liExtra": "See how an extra principal payment changes interest and the payoff date",
  "about.liCompare": "Compare renting with buying over a chosen number of years",
  "about.liDti": "Check the debt-to-income ratio lenders use before approving a loan",
  "about.liAfford": "Work out the home price that fits a monthly budget and a down payment",
  "about.liOther": "Use the health, math and everyday calculators, from BMI to percentages",
  "about.h2Method": "How the calculators are built",
  "about.pMethod": "Each calculator is plain JavaScript that runs in your browser. A page explains the formula and the assumptions behind it, and the defaults are ordinary, realistic values so the result makes sense before you change anything. Where a calculation relies on a rule of thumb, the page says so.",
  "about.h2Check": "How we check the numbers",
  "about.pCheck": "Every formula is written out and tested against a hand calculation with simple inputs, such as a one-year loan with a round interest rate. When a result depends on a published rule, like amortization or the standard deduction, the rule is applied literally and the page states which version is used.",
  "about.h2Standards": "Editorial standards",
  "about.pStandards": "Guides are written for the site, dated, and kept free of invented statistics. Examples are labelled as illustrations. If a reader reports a wrong number, we reproduce it with the same inputs, compare it with the published formula, and correct the page or explain the assumption.",
  "about.h2Privacy": "What we do not do",
  "about.pPrivacy": "We do not ask for an account, a name or an email address to use a calculator. The numbers you type stay in your browser and are never sent to us. Read the privacy policy for the details, including how advertising and language preferences are handled.",
  "about.h2Access": "Accessibility and languages",
  "about.pAccess": "Pages are keyboard navigable, labelled for screen readers and readable on small screens. The site is available in several languages, and right-to-left layouts are supported for Arabic. The language menu sits in the header on every page.",
  "about.h2Contact": "Get in touch",
  "about.pContact": "Corrections, questions and privacy requests are welcome through the contact page. We aim to reply within two business days.",
  "about.linkContact": "Contact the team",
  "about.linkPrivacy": "Privacy policy",
  "about.linkTerms": "Terms of use",
  "about.linkSitemap": "Browse the sitemap",
  "about.note": "Our calculators give estimates for general information only. They are not financial, medical or professional advice. Check important numbers with a qualified professional."
};

export default {
  file: "about.html",
  page: "about",
  title: "About Us | CalculatorPro",
  desc: "CalculatorPro builds free, browser-based calculators with published formulas, tested numbers and no sign-up. Learn who runs the site and how results are checked.",
  h1: "About Us",
  crumbs: [["Home", "index.html"], ["About", null]],
  nav: "none",
  group: "guides",
  ads: { sidebar: false },
  body: `<div class="txt">
        <p data-i18n="about.lead">CalculatorPro is a free collection of online calculators for money, health, math and everyday tasks. No accounts, no paywalls, no clutter: enter your numbers and get a clear answer.</p>
        <h2 data-i18n="about.h2Author">Who writes CalculatorPro</h2>
        <p data-i18n="about.pAuthor">CalculatorPro is written and maintained by Kent Williams. The calculators and guides give general information and estimates only. They are not financial, tax or medical advice, and no professional qualifications are claimed.</p>
        <h2 data-i18n="about.h2What">What you can do here</h2>
        <ul>
          <li><a href="index.html" data-i18n="about.liMortgage">Estimate a mortgage payment, the costs of owning a home, and a full payoff schedule</a></li>
          <li><a href="extra-payment-calculator.html" data-i18n="about.liExtra">See how an extra principal payment changes interest and the payoff date</a></li>
          <li><a href="rent-vs-buy-calculator.html" data-i18n="about.liCompare">Compare renting with buying over a chosen number of years</a></li>
          <li><a href="dti-calculator.html" data-i18n="about.liDti">Check the debt-to-income ratio lenders use before approving a loan</a></li>
          <li><a href="home-affordability-calculator.html" data-i18n="about.liAfford">Work out the home price that fits a monthly budget and a down payment</a></li>
          <li><a href="fitness-and-health.html" data-i18n="about.liOther">Use the health, math and everyday calculators, from BMI to percentages</a></li>
        </ul>
        <h2 data-i18n="about.h2Method">How the calculators are built</h2>
        <p data-i18n="about.pMethod">Each calculator is plain JavaScript that runs in your browser. A page explains the formula and the assumptions behind it, and the defaults are ordinary, realistic values so the result makes sense before you change anything. Where a calculation relies on a rule of thumb, the page says so.</p>
        <h2 data-i18n="about.h2Check">How we check the numbers</h2>
        <p data-i18n="about.pCheck">Every formula is written out and tested against a hand calculation with simple inputs, such as a one-year loan with a round interest rate. When a result depends on a published rule, like amortization or the standard deduction, the rule is applied literally and the page states which version is used.</p>
        <h2 data-i18n="about.h2Standards">Editorial standards</h2>
        <p data-i18n="about.pStandards">Guides are written for the site, dated, and kept free of invented statistics. Examples are labelled as illustrations. If a reader reports a wrong number, we reproduce it with the same inputs, compare it with the published formula, and correct the page or explain the assumption.</p>
        <h2 data-i18n="about.h2Privacy">What we do not do</h2>
        <p data-i18n="about.pPrivacy">We do not ask for an account, a name or an email address to use a calculator. The numbers you type stay in your browser and are never sent to us. Read the privacy policy for the details, including how advertising and language preferences are handled.</p>
        <h2 data-i18n="about.h2Access">Accessibility and languages</h2>
        <p data-i18n="about.pAccess">Pages are keyboard navigable, labelled for screen readers and readable on small screens. The site is available in several languages, and right-to-left layouts are supported for Arabic. The language menu sits in the header on every page.</p>
        <h2 data-i18n="about.h2Contact">Get in touch</h2>
        <p data-i18n="about.pContact">Corrections, questions and privacy requests are welcome through the contact page. We aim to reply within two business days.</p>
        <p><a href="contact.html" data-i18n="about.linkContact">Contact the team</a> &middot; <a href="privacy.html" data-i18n="about.linkPrivacy">Privacy policy</a> &middot; <a href="terms.html" data-i18n="about.linkTerms">Terms of use</a> &middot; <a href="sitemap.html" data-i18n="about.linkSitemap">Browse the sitemap</a></p>
        <p class="note" data-i18n="about.note">Our calculators give estimates for general information only. They are not financial, medical or professional advice. Check important numbers with a qualified professional.</p>
      </div>`,
  jsonld: [{
    "@type": "AboutPage",
    "@id": "https://calculatorpro.blog/about.html#about",
    name: "About CalculatorPro",
    description: "Who runs CalculatorPro, how the calculators are built and how the numbers are checked.",
    inLanguage: "en"
  }]
};
