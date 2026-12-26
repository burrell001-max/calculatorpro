/* Privacy policy: explicit about cookies, analytics, advertising status,
   language storage and data rights. The contact address comes from
   content/site.mjs (CONTACT_EMAIL) — the single site setting — and shows a
   visible placeholder there while it is empty. */
import { emailHtml } from "../site.mjs";

export const ui = {
  "privacy.updated": "Last updated: December 26, 2026",
  "privacy.h2Calc": "Your calculations stay in your browser",
  "privacy.pCalc": "Everything you type into a calculator is processed on your device by JavaScript. We do not collect, transmit or store your numbers, and there is no account or login.",
  "privacy.h2Collect": "Information we do collect",
  "privacy.pCollect": "We do not ask for names, email addresses or payment details to use the site. The pages are served by GitHub Pages, which may keep standard technical logs such as IP address, browser type and requested URL for security and reliability. If you email us, we keep that message so we can reply.",
  "privacy.h2Local": "Language",
  "privacy.pLocal": "Every translation has its own address: English at the root, and Spanish, French, German, Portuguese and Arabic under /es/, /fr/, /de/, /pt/ and /ar/. The language you pick is part of the address itself, so the site does not store your choice in your browser and nothing about your language follows you around. You can switch at any time with the menu in the header.",
  "privacy.h2Cookies": "Cookies",
  "privacy.pCookies": "CalculatorPro does not set first-party cookies of its own. Google AdSense and Google Tag Manager load on the pages. Google and its partners may set cookies such as __gads, __gpi and IDE to serve ads, limit repeated ads and measure advertising. GoatCounter, the pageview counter, sets no cookies.",
  "privacy.h2Ads": "Advertising",
  "privacy.pAds": "CalculatorPro is free and funded by ads served through Google AdSense (publisher ID ca-pub-5783852883880667), and ads appear on the pages now. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet. In the EEA, the UK and Switzerland, a Google-certified consent message from Google Privacy & messaging (Funding Choices) asks for your consent before advertising cookies are used. Advertising and analytics storage default to denied in those regions under Google Consent Mode v2, and you can change or withdraw your choice at any time through the privacy settings control in that message. Blocking cookies does not stop the calculators working. Your inputs are processed only in your browser and are never sent to us.",
  "privacy.h2Analytics": "Analytics",
  "privacy.pAnalytics": "Pageviews are counted with GoatCounter, a small analytics service that uses no cookies. It sets no cookie and no identifier that could follow you to other sites, and it stores no personal data: your IP address and browser details are used only in memory and never saved, and nothing you type into a calculator is sent. What is kept are anonymous daily totals: which pages were opened, how often a BMI result was calculated, the referring site, browser name, screen width and country. GoatCounter itself needs no consent choice, and blocking it does not affect any calculator. Google Tag Manager also loads on the site and loads the Google tags described above; advertising cookies set by Google and its partners are covered by the Google consent message.",
  "privacy.h2Third": "Third parties",
  "privacy.pThird": "The site is hosted on GitHub Pages and embeds Google AdSense, Google Tag Manager and the GoatCounter pageview counter loaded from gc.zgo.at. Links to other sites are provided for reference; their privacy practices are their own.",
  "privacy.h2Children": "Children",
  "privacy.pChildren": "The site is not directed at children under 13, and we do not knowingly collect their personal information. If you believe a child has sent us personal data, contact us and we will delete it.",
  "privacy.h2Rights": "Your rights",
  "privacy.pRights": "Depending on where you live, you may have the right to access, correct or delete personal data we hold, to object to processing, and to withdraw consent. Because we hold almost nothing, most requests are answered immediately. Email us and we will respond within the time the law allows, normally 30 days. You also have the right to complain to your local data protection authority.",
  "privacy.h2Changes": "Changes to this policy",
  "privacy.pChanges": "We may update this policy as the site changes, and we will change the date at the top when we do. Material changes, such as adding a new advertising or analytics provider, will be described here before they take effect.",
  "privacy.h2Contact": "Contact",
  "privacy.pContact": "Questions about this policy or a data request can be sent through the contact page or by email at",
  "privacy.linkContact": "Contact page"
};

export default {
  file: "privacy.html",
  page: "privacy",
  title: "Privacy Policy | CalculatorPro",
  desc: "How CalculatorPro handles your data: calculations stay in the browser, every language has its own page address, and cookies from Google AdSense and Google Tag Manager plus the GoatCounter analytics are explained with opt-out links.",
  h1: "Privacy Policy",
  crumbs: [["Home", "index.html"], ["Privacy Policy", null]],
  nav: "none",
  group: "guides",
  ads: { sidebar: false },
  body: `<div class="txt">
        <p data-i18n="privacy.updated">Last updated: December 26, 2026</p>
        <h2 data-i18n="privacy.h2Calc">Your calculations stay in your browser</h2>
        <p data-i18n="privacy.pCalc">Everything you type into a calculator is processed on your device by JavaScript. We do not collect, transmit or store your numbers, and there is no account or login.</p>
        <h2 data-i18n="privacy.h2Collect">Information we do collect</h2>
        <p data-i18n="privacy.pCollect">We do not ask for names, email addresses or payment details to use the site. The pages are served by GitHub Pages, which may keep standard technical logs such as IP address, browser type and requested URL for security and reliability. If you email us, we keep that message so we can reply.</p>
        <h2 data-i18n="privacy.h2Local">Language</h2>
        <p data-i18n="privacy.pLocal">Every translation has its own address: English at the root, and Spanish, French, German, Portuguese and Arabic under /es/, /fr/, /de/, /pt/ and /ar/. The language you pick is part of the address itself, so the site does not store your choice in your browser and nothing about your language follows you around. You can switch at any time with the menu in the header.</p>
        <h2 data-i18n="privacy.h2Cookies">Cookies</h2>
        <p data-i18n="privacy.pCookies">CalculatorPro does not set first-party cookies of its own. Google AdSense and Google Tag Manager load on the pages. Google and its partners may set cookies such as __gads, __gpi and IDE to serve ads, limit repeated ads and measure advertising. GoatCounter, the pageview counter, sets no cookies.</p>
        <p><a href="cookies.html" data-i18n="footer.cookies">Cookie Policy</a></p>
        <h2 data-i18n="privacy.h2Ads">Advertising</h2>
        <p data-i18n="privacy.pAds">CalculatorPro is free and funded by ads served through Google AdSense (publisher ID ca-pub-5783852883880667), and ads appear on the pages now. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet. In the EEA, the UK and Switzerland, a Google-certified consent message from Google Privacy & messaging (Funding Choices) asks for your consent before advertising cookies are used. Advertising and analytics storage default to denied in those regions under Google Consent Mode v2, and you can change or withdraw your choice at any time through the privacy settings control in that message. Blocking cookies does not stop the calculators working. Your inputs are processed only in your browser and are never sent to us.</p>
        <p><a href="https://adssettings.google.com" rel="noopener">Ads Settings</a> &middot; <a href="https://www.aboutads.info" rel="noopener">aboutads.info</a> &middot; <a href="https://www.youronlinechoices.eu" rel="noopener">youronlinechoices.eu</a> &middot; <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information from sites that use its services</a></p>
        <h2 data-i18n="privacy.h2Analytics">Analytics</h2>
        <p data-i18n="privacy.pAnalytics">Pageviews are counted with GoatCounter, a small analytics service that uses no cookies. It sets no cookie and no identifier that could follow you to other sites, and it stores no personal data: your IP address and browser details are used only in memory and never saved, and nothing you type into a calculator is sent. What is kept are anonymous daily totals: which pages were opened, how often a BMI result was calculated, the referring site, browser name, screen width and country. GoatCounter itself needs no consent choice, and blocking it does not affect any calculator. Google Tag Manager also loads on the site and loads the Google tags described above; advertising cookies set by Google and its partners are covered by the Google consent message.</p>
        <h2 data-i18n="privacy.h2Third">Third parties</h2>
        <p data-i18n="privacy.pThird">The site is hosted on GitHub Pages and embeds Google AdSense, Google Tag Manager and the GoatCounter pageview counter loaded from gc.zgo.at. Links to other sites are provided for reference; their privacy practices are their own.</p>
        <h2 data-i18n="privacy.h2Children">Children</h2>
        <p data-i18n="privacy.pChildren">The site is not directed at children under 13, and we do not knowingly collect their personal information. If you believe a child has sent us personal data, contact us and we will delete it.</p>
        <h2 data-i18n="privacy.h2Rights">Your rights</h2>
        <p data-i18n="privacy.pRights">Depending on where you live, you may have the right to access, correct or delete personal data we hold, to object to processing, and to withdraw consent. Because we hold almost nothing, most requests are answered immediately. Email us and we will respond within the time the law allows, normally 30 days. You also have the right to complain to your local data protection authority.</p>
        <h2 data-i18n="privacy.h2Changes">Changes to this policy</h2>
        <p data-i18n="privacy.pChanges">We may update this policy as the site changes, and we will change the date at the top when we do. Material changes, such as adding a new advertising or analytics provider, will be described here before they take effect.</p>
        <h2 data-i18n="privacy.h2Contact">Contact</h2>
        <p><span data-i18n="privacy.pContact">Questions about this policy or a data request can be sent through the contact page or by email at</span> ${emailHtml} &middot; <a href="contact.html" data-i18n="privacy.linkContact">Contact page</a></p>
      </div>`
};
