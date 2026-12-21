# Seun Afolayan-Imthiyaz

Personal site: https://seunafolayan.vercel.app. Static HTML on Vercel, plus one serverless function for the enquiry form.

## How it fits together

- `src/content.mjs`: all content (work entries, My world pillars, partnerships copy, links) and the functions that turn it into HTML.
- `src/page.html`: the page layout and styles, with `{{PLACEHOLDERS}}` for content.
- `build.mjs`: fills the placeholders and writes `index.html` and `llms.txt`. Run `npm run site` (or `node build.mjs`) after any change, then commit the generated files.
- `site.js`: behaviour only (tabs, swipes, timeline filter, YouTube play-in-place, enquiry form). Content is never created in the browser, so search engines and AI tools can read everything.
- `api/enquire.js`: sends enquiries by Gmail. Needs `GMAIL_USER` and `GMAIL_APP_PASSWORD` (and optionally `ENQUIRY_TO`) set in Vercel.
- `robots.txt`, `sitemap.xml`, `llms.txt`: for crawlers. The page also carries schema.org Person data.

## Media naming

Clips live in `img/` with a poster frame of the same name plus `-poster.jpg`:

- `world-*`: My world cards (money, culture, taste, good-company)
- `work-*`: cards in the Work tabs
- `partner-*`: the Partnerships swipe

Every push to `main` deploys automatically.
