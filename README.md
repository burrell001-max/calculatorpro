# CalculatorPro

Static calculator site published with GitHub Pages at
<https://burrell001-max.github.io/calculatorpro/>.

Plain HTML, CSS and JavaScript. No framework, no bundle step, no runtime
dependencies. Everything runs in the visitor's browser.

## What is on the site

| Area | Pages |
| --- | --- |
| Financial | `index.html` (mortgage), `extra-payment-calculator.html`, `rent-vs-buy-calculator.html`, `dti-calculator.html`, `home-affordability-calculator.html`, `calc.html?c=…` (34 calculators), `bmi.html`, `tip.html` |
| Hubs | `fitness-and-health.html`, `math-calculator.html`, `other-calculator.html` |
| Guides | `blog.html` plus ten `blog-*.html` articles |
| Trust | `about.html`, `contact.html`, `privacy.html`, `terms.html`, `sitemap.html` |

Every page carries canonical, `hreflang` alternates (including `x-default`),
Open Graph/Twitter tags and JSON-LD (`WebSite`, `WebPage`, `BreadcrumbList`,
`WebApplication`, `FAQPage`, `Article`), all generated from one template.

## Editing pages

The HTML at the repository root is generated. Edit the source modules instead,
then rebuild:

```
node tools/build.mjs        # writes all HTML, sitemap.xml, robots.txt, IndexNow key file
node tools/make-en-dict.mjs # rewrites i18n/en.js from the page modules
node tools/extract-calc.mjs # rewrites i18n/calc-en.js from T("…") strings
node tools/check-i18n.mjs   # verifies every language covers every key
```

- `content/pages/*.mjs` — one module per page: metadata, body HTML, inline
  script, JSON-LD and the English `ui` strings for its `data-i18n` keys.
- `content/blog/*.mjs` — the ten guides (front matter plus article body).
- `content/site.mjs` — the public contact email (`CONTACT_EMAIL`), the only
  place an address is set. The contact page and the privacy policy both read
  it; while it is empty they show a `[contact email not set]` placeholder and
  the contact form cannot send.
- `content/calculators.mjs` — the single registry that feeds the Tools
  dropdown, sidebars, footer links and sitemaps. Add a calculator here once.
- `content/ui-common.mjs` — shared chrome strings (nav, footer, ads, blog).

Generated pages are committed, so the live site needs no build step. If you
edit a generated `.html` directly, the next build overwrites it.

## Calculator regression tests

Every calculator in `calc.html?c=…` and the five mortgage tool pages are covered
by fixtures that run each page's real inline script in a stub DOM with the clock
frozen, then compare the rendered result:

```
node tools/test-calculators.mjs
```

- `tools/fixtures/calculators.json` — inputs and expected rendered output for all
  34 calculators: default values, zeroed, doubled and tripled numbers, fixed
  dates, and every branch of every select.
- `tools/fixtures/mortgage-tools.json` — the same for `index.html`, the extra
  payment, rent vs. buy, debt-to-income and affordability pages.

A failure names the page, case and element, and prints the expected string next
to what the page rendered. The password generator and the random number
calculator are checked by shape, because their output cannot be pinned.

After an intentional change to a formula or a formatter, regenerate the
expectations and review the diff:

```
node tools/test-calculators.mjs --update
```

The update rewrites every expectation from the current code, so it blesses
regressions as readily as intended changes.

## Local preview

```
node tools/serve.mjs 8123
```

Then open <http://127.0.0.1:8123/>. Query parameters such as
`index.html?c=loan` and `?lang=es` work exactly as they do in production.

## Localization

Six languages: English, Spanish, French, German, Portuguese and Arabic (RTL).

| File | Contents |
| --- | --- |
| `i18n/<lang>.js` | UI strings and per-page `<title>`/description |
| `i18n/calc-<lang>.js` | strings used by calculator scripts via `T()` |
| `i18n/blog-<lang>.js` | translated article bodies, loaded only on article pages |

`i18n-boot.js` runs synchronously in `<head>`, reads `?lang=`, then
`localStorage`, then the browser language, sets `<html lang dir>` and loads the
dictionary before first paint, so translated pages never flash English.
`i18n.js` applies strings, updates the title, description, Open Graph tags,
canonical URL and JSON-LD `inLanguage`, and builds the language menu.

Arabic sets `dir="rtl"`; layout rules are written with logical properties so
the whole site mirrors.

To add a language: add it to `SUPPORTED` in `i18n-boot.js` and in
`content/calculators.mjs`, create the three `i18n/*-xx.js` files from the
English masters, rebuild, and run `node tools/check-i18n.mjs`.

## Advertising

Ad spaces are reserved, fixed-size slots (`.ad-slot` with `.ad-leaderboard`
728×90, `.ad-rectangle` 300×250, `.ad-halfpage` 300×600) so ads cannot shift the
layout. Paste the AdSense unit inside the slot markup — the comment in each
slot marks the place. Slots never sit inside the header, next to the primary
navigation or directly under a Calculate button.

## Indexing

`robots.txt` allows every crawler, including CSS and JS. `sitemap.xml` lists all
pages with `hreflang` alternates. See `SEO-SETUP.md` for Google Search Console,
Bing Webmaster Tools and IndexNow steps.
