/* =====================================================================
   SITE SETTINGS — the single place the public contact email is set.
   ---------------------------------------------------------------------
   Every page that mentions an address reads it from this file:
     - the contact page (address text and the form's mailto:)
     - the privacy policy contact section

   While CONTACT_EMAIL is empty, the pages show a visible placeholder
   instead of an address and the contact form is not rendered, so no
   address that has not been chosen can be published.

   To set it, put the address between the quotes below, for example
       export const CONTACT_EMAIL = "hello@example.com";
   then rebuild:
       node tools/make-en-dict.mjs && node tools/build.mjs
   ===================================================================== */

export const CONTACT_EMAIL = "info@calculatorpro.blog";

/* Shown on the pages while CONTACT_EMAIL is empty. Not translated on
   purpose: it is a build-time placeholder, not published copy. */
export const CONTACT_EMAIL_PLACEHOLDER = "[contact email not set]";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* True once CONTACT_EMAIL looks like an address. */
export const EMAIL_SET = EMAIL_PATTERN.test(CONTACT_EMAIL);

/* What to print where the address goes. */
export const emailText = EMAIL_SET ? CONTACT_EMAIL : CONTACT_EMAIL_PLACEHOLDER;

/* A mailto: href, or null while no address is set. */
export const emailMailto = EMAIL_SET ? `mailto:${CONTACT_EMAIL}` : null;

/* Ready-to-use markup for "…at <address>", or a plain placeholder span. */
export const emailHtml = emailMailto
  ? `<a href="${emailMailto}">${emailText}</a>`
  : `<span class="email-placeholder">${emailText}</span>`;
