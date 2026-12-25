# mohamedabourafia.com

Link-in-bio site for @abourafia.cyberai, hosted on Cloudflare Pages project "mohamedabourafia".

**Deploys:** `.github/workflows/deploy.yml` deploys every push to main to the Pages project with Wrangler, once the repository secrets CLOUDFLARE_API_TOKEN (permission "Cloudflare Pages: Edit") and CLOUDFLARE_ACCOUNT_ID are set. Without them, deploy by hand: after changing index.html, zip index.html, en/index.html (keep the en/ folder, including en/book/ and en/news/), book/, news/, _redirects, briefs.json, ga.js, book.js, thanks.js, me.jpg, me-og.jpg, news.json, news-en.json and episodes.json and upload them under Create deployment (Production) in the Cloudflare dashboard. news.json, news-en.json and episodes.json alone need no deploy, because the page reads it from raw.githubusercontent.com.

- `index.html` — the Arabic page (main/default, at /).
- `en/index.html` — the English page (at /en/), with a language switch on both pages. Both read the same episodes.json; English text is in te/de/ke, Arabic in t/d/k. Every new episode needs both, so it appears on both pages.
- `index.html` (both languages): Its `eps` array is only a fallback copy of the episodes.
- `episodes.json` — the live episodes list, read from raw.githubusercontent.com, so adding an episode needs only a push (no Cloudflare deploy). Each episode links to its own post (`u`: instagram.com/reel/... or /p/...), never the profile; `tt` is the TikTok post. Keep the `eps` fallback in index.html in step when you next deploy.
- `news-en.json` — the same daily news in English for /en/ (tags Critical|Important|Gulf), updated by the same daily task.
- `news.json` — daily Arabic cyber news for the moving strip and «موجز اليوم» card. Updated every morning by the daily brief task. The page hides the news if `updated` is older than 4 days.
- `me.jpg`, `me-og.jpg` — profile picture and share image.
- `book/` and `en/book/` — booking landing pages for the ads test (headline, 3 proof points, one button to the Calendly 30-minute meeting). `book/thanks/` and `en/book/thanks/` are the noindex thank-you pages.
- `news/` and `en/news/` — the news & advisory section: a list of briefs from the last 4 days (older ones drop off the list but keep their page, marked as older, so ad links never break).
- `news/brief/` and `en/news/brief/` — the page for one brief. Each brief has a stable address `/news/a/<id>/` (and `/en/news/a/<id>/`), served by `_redirects`; `/news/brief/?id=<id>` works too, and the home pages forward `/news/a/...` there if the rewrite isn't active.
- `briefs.json` — the briefs, read live from raw.githubusercontent.com (so new briefs need only a push, no deploy), with `/briefs.json` as the deployed fallback. Shape: {"updated", "briefs": [{"id": "YYYY-MM-DD-short-slug", "date": "YYYY-MM-DD", "tag": "critical|important|gulf", "ar": {"title","summary","happened":[...],"affected","steps":[...]}, "en": {same}, "sources": [{"name","url"}]}]}. Written by the daily brief task; keep at most 60 briefs; never change an existing id.
- `_redirects` — Cloudflare Pages rewrite for the brief addresses.
- `ga.js` — Google Analytics 4, loaded by every page. The Measurement ID is set once at the top (G-545C18M134, property 'mohamedabourafia.com').
- `book.js` — any `data-book` link opens Calendly as a popup on the site; when Calendly reports `calendly.event_scheduled`, the visitor goes to the thank-you page. Events: `book_click`, `book_time_selected`. Without JavaScript the link opens Calendly directly.
- `thanks.js` — sends the GA4 key event `booking_complete` once per real booking (arrival from the popup, or a Calendly redirect carrying `event_type_uuid`/`invitee_uuid`). Direct visits and reloads don't count. Mark `booking_complete` as a key event in GA4 and import it into Google Ads.

news.json format:
{"updated": ISO time with +03:00, "bottom_line": "...", "items": [{"tag": "حرج|مهم|الخليج", "title": "...", "source": "...", "url": "https://..."}]}
