# Search and advertising setup

Steps that happen outside the code, plus the one value to confirm.

## 1. Set the contact address

The public contact email lives in one place: `CONTACT_EMAIL` in
`content/site.mjs`. The contact page (address text, `mailto:` link and the
form's send action) and the privacy policy both read it from there, so no other
file needs editing.

It is currently empty, which is deliberate: the pages show a visible
`[contact email not set]` placeholder and the contact form's send button is
disabled, so no address can be published by accident. Put the real address
between the quotes, then rebuild:

```
export const CONTACT_EMAIL = "hello@example.com";
```

```
node tools/make-en-dict.mjs && node tools/build.mjs
```

The form opens the visitor's mail client with the message prepared; nothing is
sent from the page itself.

## 2. Google Search Console

1. Add the property `https://burrell001-max.github.io/calculatorpro/`
   (URL-prefix property; the repository path means the domain property will not
   cover it).
2. Verify with the HTML file method: download the verification file from Search
   Console, drop it in the repository root, commit and push, then confirm.
   (The existing HTML-tag method also works — paste the meta tag into
   `tools/build.mjs` in the `<head>` block so it survives rebuilds.)
3. Submit `sitemap.xml`, then use URL Inspection on `index.html` and request
   indexing for the four new mortgage tools and the blog index. `sitemap.xml`
   is an index over `sitemap-en.xml` … `sitemap-ar.xml`; each lists that
   language's pages with every alternate.
4. Check the "Page indexing" report after a week: every translated page
   (`/de/privacy.html` etc.) is a real page with its own canonical and the full
   hreflang block, so its own URL should be the indexed one.

## 3. Bing Webmaster Tools and IndexNow

1. Import the site from Google Search Console, or verify with the same HTML file.
2. Submit `sitemap.xml`.
3. IndexNow: the key file `c4a1f7b93e2d48b6a05c9f31d7e62b84.txt` at the
   repository root holds the key `c4a1f7b93e2d48b6a05c9f31d7e62b84`. After
   publishing changes, notify Bing (and any IndexNow partner) with:

   ```
   curl "https://api.indexnow.org/indexnow?url=https://burrell001-max.github.io/calculatorpro/index.html&key=c4a1f7b93e2d48b6a05c9f31d7e62b84&keyLocation=https://burrell001-max.github.io/calculatorpro/c4a1f7b93e2d48b6a05c9f31d7e62b84.txt"
   ```

   For several URLs at once, POST JSON:

   ```
   curl -X POST https://api.indexnow.org/indexnow \
     -H "Content-Type: application/json; charset=utf-8" \
     -d '{"host":"burrell001-max.github.io","key":"c4a1f7b93e2d48b6a05c9f31d7e62b84",
          "keyLocation":"https://burrell001-max.github.io/calculatorpro/c4a1f7b93e2d48b6a05c9f31d7e62b84.txt",
          "urlList":["https://burrell001-max.github.io/calculatorpro/index.html",
                     "https://burrell001-max.github.io/calculatorpro/blog.html"]}'
   ```

   You do not normally need to run those by hand. `.github/workflows/indexnow.yml`
   runs `tools/indexnow.mjs` on every push to `main`: it reads the URL lists
   from `sitemap-en.xml` … `sitemap-ar.xml`, keeps only the HTML files that
   changed in that push (or every sitemap URL for a manual run or a first
   push), waits for newly added pages to be served, then posts them to the
   shared endpoint. Google and Bing retired their sitemap ping endpoints in
   2023 and 2022, so IndexNow is the only live notification channel and there
   is nothing separate to ping; Google still picks up new pages from the
   sitemaps and links. Run `node tools/indexnow.mjs --dry-run` to see what a
   push would send, or start the workflow manually with `dry_run` checked.

   Rotate the key by changing `INDEXNOW_KEY` in `tools/build.mjs`, rebuilding,
   and re-verifying in Bing. The workflow reads the key from the key file at
   the repository root, so it needs no change when the key is rotated.

## 4. AdSense

Before applying:

- The site is served over HTTPS by GitHub Pages and every ad slot has a
  reserved height, so ads cannot cause layout shift.
- Policy pages are complete and linked in the header dropdown and footer:
  About, Contact, Privacy (cookies, analytics and advertising consent), Terms.
- Nothing on the site is a placeholder: every calculator listed works, and
  every guide is a full article.
- The contact form and the email address give reviewers a working way to reach
  the operator.

To go live:

1. Add the AdSense loader once, in the `<head>` block of `tools/build.mjs`, so
   all pages inherit it, then rebuild.
2. Paste each ad unit into the marked slot in the page module (or accept
   Auto ads and keep the reserved slots as fallbacks).
3. Publish, then add `ads.txt` at the repository root containing the line
   AdSense gives you (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
4. In AdSense, request review only after the site is published and the sitemap
   is submitted. A consent message (Google's own CMP or another certified CMP)
   is required for EEA/UK traffic; the privacy policy already describes it.
5. After approval, watch the Policy centre for "ads on screens without
   publisher content" warnings: the calculator pages have the most original
   content, the hub and legal pages intentionally carry fewer units.

## 5. GoatCounter

Pageviews are counted by GoatCounter for the `calculatorpro` account. The tag
is written once per page by `tools/build.mjs` in the shared `<head>` block, so
every generated page (English, the five translated folders and `404.html`) gets
one copy:

```html
<script data-goatcounter="https://calculatorpro.goatcounter.com/count"
        async src="https://gc.zgo.at/count.js"></script>
```

The query-string filter line above it keeps `?utm_source` and similar
parameters out of the counts. The script is async and adds no markup or styles,
so it does not move the layout. It sits alongside the GTM and AdSense tags and
leaves them unchanged; the site has no service worker.

To verify the tags after a build:

```
python tools/check_site.py
```

The check fails if any page has zero or more than one tag, uses another
account, moves the tag out of `<head>`, drops the filter line, or loads
`count.js` over anything other than `https://gc.zgo.at/count.js`.

## 6. Rebuild and publish

```
node tools/build.mjs
node tools/make-en-dict.mjs
node tools/extract-calc.mjs
node tools/check-i18n.mjs
git add -A && git commit -m "…" && git push
```

GitHub Pages serves the repository root from `main`, so a push publishes.
