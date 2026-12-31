# Crossroads Technology website

A static site served by a Cloudflare Worker. The Worker only handles the quote form.

- `content/`: one file per page. Settings (title, description, FAQ, call to action) are at the top, page text is below.
- `src/site.mjs`: phone, address, navigation, partners, reviews and other shared details.
- `src/templates.mjs`: page layouts. `public/styles.css`: design.
- `worker/index.js`: emails quote requests to `LEADS_TO`, set in `wrangler.jsonc`.

Page settings can include `updated` (a date), which goes in the sitemap. Change it when the
page text changes. Business hours are in `src/site.mjs` twice: `hours` is what people see,
`opens`/`closes` is what search engines read.

## Commands

- `npm run dev`: preview at http://localhost:8787 (the form shows an error unless a Resend key is set, see below)
- `npm run deploy`: publish to Cloudflare

## Form email

Quote requests are sent with [Resend](https://resend.com).

1. In Resend, add and verify the domain `crossroadstechnology.co`.
2. Create an API key with sending access only.
3. In Cloudflare, open this Worker's settings and add the key as a secret named `RESEND_API_KEY`.

Never put the key in this repository. To send real email from a local preview,
put `RESEND_API_KEY=...` in a `.dev.vars` file, which Git ignores.

Analytics and chat load only on crossroadstechnology.co, not on previews.
