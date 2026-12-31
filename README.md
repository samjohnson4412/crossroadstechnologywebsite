# Crossroads Technology website

A static site served by a Cloudflare Worker. The Worker only handles the quote form.

- `content/`: one file per page. Settings (title, description, FAQ, call to action) are at the top, page text is below.
- `src/site.mjs`: phone, address, navigation, partners, reviews and other shared details.
- `src/templates.mjs`: page layouts. `public/styles.css`: design.
- `worker/index.js`: emails quote requests to `LEADS_TO`, set in `wrangler.jsonc`.

## Commands

- `npm run dev`: preview at http://localhost:8787 (form emails are simulated, not sent)
- `npm run deploy`: publish to Cloudflare

## Before the form can send email

1. In Cloudflare, go to Compute > Email Service > Email Sending and onboard `crossroadstechnology.co`.
2. On the free Workers plan, also add and verify the `LEADS_TO` address as a destination address.

Analytics and chat load only on crossroadstechnology.co, not on previews.
