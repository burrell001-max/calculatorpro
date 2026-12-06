/* Privacy policy: explicit about cookies, analytics, advertising status,
   language storage and data rights. The contact address comes from
   content/site.mjs (CONTACT_EMAIL) — the single site setting — and shows a
   visible placeholder there while it is empty. */
import { emailHtml } from "../site.mjs";

export const ui = {
  "privacy.updated": "Last updated: December 6, 2026",
  "privacy.h2Calc": "Your calculations stay in your browser",
  "privacy.pCalc": "Everything you type into a calculator is processed on your device by JavaScript. We do not collect, transmit or store your numbers, and there is no account or login.",
  "privacy.h2Collect": "Information we do collect",
  "privacy.pCollect": "We do not ask for names, email addresses or payment details to use the site. The pages are served by GitHub Pages, which may keep standard technical logs such as IP address, browser type and requested URL for security and reliability. If you email us, we keep that message so we can reply.",
  "privacy.h2Local": "Language preference",
  "privacy.pLocal": "The language you choose is saved in your browser's local storage under a single key so the site opens in that language next time. It never leaves your device, contains no personal data, and you can clear it at any time through your browser settings. Choosing a language also adds a ?lang= parameter to the page address.",
  "privacy.h2Cookies": "Cookies",
  "privacy.pCookies": "CalculatorPro sets no cookies. The pages load no advertising, analytics or other third-party services, so nothing else sets or reads cookies while you use the site.",
  "privacy.h2Ads": "Advertising",
  "privacy.pAds": "No advertising is shown on CalculatorPro today, and no advertising or measurement script is loaded. That is also why you see no cookie banner: there is nothing non-essential to agree to. If advertising such as Google AdSense is added later, Google and its partners may use cookies to show ads based on earlier visits to this and other websites, you will be able to opt out of personalised advertising in Google's Ads Settings or at aboutads.info and youronlinechoices.eu, this page will be updated before the change goes live, and where the law requires it, including in the EEA, the UK and Switzerland, a consent message will ask for your choice before any non-essential cookie is used.",
  "privacy.h2Analytics": "Analytics",
  "privacy.pAnalytics": "We currently do not run an analytics or session-recording product. If aggregate analytics are added later, they will be configured to avoid advertising profiles, IP addresses will be truncated, and this page will be updated with the provider, the purpose and how to opt out before the change takes effect.",
  "privacy.h2Third": "Third parties",
  "privacy.pThird": "The site is hosted on GitHub Pages, and links to other sites are provided for reference; their privacy practices are their own. No advertising network or other third-party service is embedded in the pages today.",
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
  desc: "How CalculatorPro handles your data: calculations stay in the browser, your language choice stays on your device, and the site sets no cookies and loads no advertising or analytics.",
  h1: "Privacy Policy",
  crumbs: [["Home", "index.html"], ["Privacy Policy", null]],
  nav: "none",
  group: "guides",
  ads: { sidebar: false },
  body: `<div class="txt">
        <p data-i18n="privacy.updated">Last updated: December 6, 2026</p>
        <h2 data-i18n="privacy.h2Calc">Your calculations stay in your browser</h2>
        <p data-i18n="privacy.pCalc">Everything you type into a calculator is processed on your device by JavaScript. We do not collect, transmit or store your numbers, and there is no account or login.</p>
        <h2 data-i18n="privacy.h2Collect">Information we do collect</h2>
        <p data-i18n="privacy.pCollect">We do not ask for names, email addresses or payment details to use the site. The pages are served by GitHub Pages, which may keep standard technical logs such as IP address, browser type and requested URL for security and reliability. If you email us, we keep that message so we can reply.</p>
        <h2 data-i18n="privacy.h2Local">Language preference</h2>
        <p data-i18n="privacy.pLocal">The language you choose is saved in your browser's local storage under a single key so the site opens in that language next time. It never leaves your device, contains no personal data, and you can clear it at any time through your browser settings. Choosing a language also adds a ?lang= parameter to the page address.</p>
        <h2 data-i18n="privacy.h2Cookies">Cookies</h2>
        <p data-i18n="privacy.pCookies">CalculatorPro sets no cookies. The pages load no advertising, analytics or other third-party services, so nothing else sets or reads cookies while you use the site.</p>
        <h2 data-i18n="privacy.h2Ads">Advertising</h2>
        <p data-i18n="privacy.pAds">No advertising is shown on CalculatorPro today, and no advertising or measurement script is loaded. That is also why you see no cookie banner: there is nothing non-essential to agree to. If advertising such as Google AdSense is added later, Google and its partners may use cookies to show ads based on earlier visits to this and other websites, you will be able to opt out of personalised advertising in Google's Ads Settings or at aboutads.info and youronlinechoices.eu, this page will be updated before the change goes live, and where the law requires it, including in the EEA, the UK and Switzerland, a consent message will ask for your choice before any non-essential cookie is used.</p>
        <h2 data-i18n="privacy.h2Analytics">Analytics</h2>
        <p data-i18n="privacy.pAnalytics">We currently do not run an analytics or session-recording product. If aggregate analytics are added later, they will be configured to avoid advertising profiles, IP addresses will be truncated, and this page will be updated with the provider, the purpose and how to opt out before the change takes effect.</p>
        <h2 data-i18n="privacy.h2Third">Third parties</h2>
        <p data-i18n="privacy.pThird">The site is hosted on GitHub Pages, and links to other sites are provided for reference; their privacy practices are their own. No advertising network or other third-party service is embedded in the pages today.</p>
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
