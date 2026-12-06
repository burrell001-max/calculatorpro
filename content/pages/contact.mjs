/* Contact page with a validated, mobile-friendly form. The site is static, so
   the form composes an email in the visitor's mail client (mailto:) — no data
   leaves the browser until they send it. The address is NOT set here: it comes
   from content/site.mjs (CONTACT_EMAIL), the single site setting. While that is
   empty this page shows a visible placeholder and the form cannot be sent. */
import { CONTACT_EMAIL, EMAIL_SET, emailHtml } from "../site.mjs";

export const ui = {
  "contact.lead": "Questions about a calculator, a correction, or a partnership request? Send a message and we will reply within two business days.",
  "contact.formTitle": "Send us a message",
  "contact.name": "Your name",
  "contact.email": "Your email",
  "contact.topic": "What is this about?",
  "contact.topicGeneral": "General question",
  "contact.topicCorrection": "Correction or error in a calculator",
  "contact.topicBug": "Something is not working",
  "contact.topicPrivacy": "Privacy or data request",
  "contact.topicOther": "Something else",
  "contact.message": "Message",
  "contact.hint": "Include the page name and the values you entered if you are reporting a number that looks wrong.",
  "contact.consent": "I understand this form opens my email app and that nothing is sent until I press send there.",
  "contact.send": "Open email and send",
  "contact.reset": "Clear",
  "contact.required": "Please fill in your name, a valid email address, a message and the consent box.",
  "contact.badEmail": "That email address does not look right.",
  "contact.opening": "Opening your email app with the message filled in. If nothing happens, email us directly at",
  "contact.direct": "Prefer email? Write to",
  "contact.h2Privacy": "What happens to your message",
  "contact.pPrivacy": "This page does not store or transmit anything. When you submit, your browser composes an email in your own mail app; the text only leaves your device if you press send there. We use your address only to answer you.",
  "contact.h2Response": "Response times",
  "contact.pResponse": "We aim to reply within two business days. Corrections to a calculator are reviewed against the published formula and, if confirmed, fixed and noted in the page copy.",
  "contact.h2Editorial": "Corrections and editorial standards",
  "contact.pEditorial": "Every calculator page explains its formula and assumptions. If a number looks wrong, include the page name, the values you entered and what you expected, and we can reproduce it quickly.",
  "contact.note": "We do not sell or share contact details, and we never ask for account numbers, Social Security numbers or other sensitive financial data."
};

/* Shown on the page while CONTACT_EMAIL in content/site.mjs is empty. */
const PLACEHOLDER_NOTE =
  `<p class="note" role="note"><strong>Placeholder:</strong> the site's contact email has not been set, ` +
  `so this form cannot send yet. Set <code>CONTACT_EMAIL</code> in <code>content/site.mjs</code> ` +
  `and rebuild to enable it.</p>`;

const script = `document.addEventListener("DOMContentLoaded", function () {
  var T = function (s) { return window.CP ? window.CP.T(s) : s; };
  var form = document.getElementById("contactform");
  if (!form) return;
  var status = document.getElementById("cstatus");
  var MAIL = ${JSON.stringify(EMAIL_SET ? CONTACT_EMAIL : "")};
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cname").value.trim();
    var email = document.getElementById("cemail").value.trim();
    var topic = document.getElementById("ctopic");
    var msg = document.getElementById("cmsg").value.trim();
    var consent = document.getElementById("cconsent").checked;
    var okEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email);
    if (!name || !msg || !consent) {
      status.className = "status bad";
      status.textContent = T("Please fill in your name, a valid email address, a message and the consent box.");
      return;
    }
    if (!okEmail) {
      status.className = "status bad";
      status.textContent = T("That email address does not look right.");
      return;
    }
    var subject = "[CalculatorPro] " + topic.options[topic.selectedIndex].text + " - " + name;
    var body = msg + "\\n\\n---\\n" + name + "\\n" + email;
    status.className = "status ok";
    status.textContent = T("Opening your email app with the message filled in. If nothing happens, email us directly at") + " " + MAIL;
    window.location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
  form.addEventListener("reset", function () { status.className = "status"; status.textContent = ""; });
});`;

export default {
  file: "contact.html",
  page: "contact",
  dict: "calc",
  title: "Contact Us | CalculatorPro",
  desc: "Contact the CalculatorPro team about a calculator, a correction, a bug or a privacy request. We reply within two business days.",
  h1: "Contact Us",
  crumbs: [["Home", "index.html"], ["Contact", null]],
  nav: "none",
  group: "guides",
  ads: { sidebar: false },
  body: `<p data-i18n="contact.lead">Questions about a calculator, a correction, or a partnership request? Send a message and we will reply within two business days.</p>
      ${EMAIL_SET ? "" : PLACEHOLDER_NOTE}
      <h2 data-i18n="contact.formTitle">Send us a message</h2>
      <form class="form" id="contactform" novalidate>
        <div class="row">
          <label for="cname" data-i18n="contact.name">Your name</label>
          <input id="cname" name="name" type="text" autocomplete="name" required>
        </div>
        <div class="row">
          <label for="cemail" data-i18n="contact.email">Your email</label>
          <input id="cemail" name="email" type="email" autocomplete="email" required>
        </div>
        <div class="row">
          <label for="ctopic" data-i18n="contact.topic">What is this about?</label>
          <select id="ctopic" name="topic">
            <option data-i18n="contact.topicGeneral">General question</option>
            <option data-i18n="contact.topicCorrection">Correction or error in a calculator</option>
            <option data-i18n="contact.topicBug">Something is not working</option>
            <option data-i18n="contact.topicPrivacy">Privacy or data request</option>
            <option data-i18n="contact.topicOther">Something else</option>
          </select>
        </div>
        <div class="row">
          <label for="cmsg" data-i18n="contact.message">Message</label>
          <textarea id="cmsg" name="message" required></textarea>
          <span class="hint" data-i18n="contact.hint">Include the page name and the values you entered if you are reporting a number that looks wrong.</span>
        </div>
        <div class="row">
          <label><input type="checkbox" id="cconsent" style="width:auto"> <span data-i18n="contact.consent">I understand this form opens my email app and that nothing is sent until I press send there.</span></label>
        </div>
        <div class="status" id="cstatus" role="status" aria-live="polite"></div>
        <div class="btns">
          <button class="go" type="submit"${EMAIL_SET ? "" : " disabled"} data-i18n="contact.send">Open email and send</button>
          <button class="clr" type="reset" data-i18n="contact.reset">Clear</button>
        </div>
      </form>
      <p data-i18n="contact.direct">Prefer email? Write to</p>
      <p>${emailHtml}</p>
      <div class="txt">
        <h2 data-i18n="contact.h2Privacy">What happens to your message</h2>
        <p data-i18n="contact.pPrivacy">This page does not store or transmit anything. When you submit, your browser composes an email in your own mail app; the text only leaves your device if you press send there. We use your address only to answer you.</p>
        <h2 data-i18n="contact.h2Response">Response times</h2>
        <p data-i18n="contact.pResponse">We aim to reply within two business days. Corrections to a calculator are reviewed against the published formula and, if confirmed, fixed and noted in the page copy.</p>
        <h2 data-i18n="contact.h2Editorial">Corrections and editorial standards</h2>
        <p data-i18n="contact.pEditorial">Every calculator page explains its formula and assumptions. If a number looks wrong, include the page name, the values you entered and what you expected, and we can reproduce it quickly.</p>
        <p class="note" data-i18n="contact.note">We do not sell or share contact details, and we never ask for account numbers, Social Security numbers or other sensitive financial data.</p>
      </div>`,
  script,
  jsonld: [{
    "@type": "ContactPage",
    "@id": "https://burrell001-max.github.io/calculatorpro/contact.html#contact",
    name: "Contact CalculatorPro",
    description: "Contact form and email address for questions, corrections and privacy requests.",
    inLanguage: "en"
  }]
};
