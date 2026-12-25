# mohamedabourafia.com

Link-in-bio site for @abourafia.cyberai, hosted on Cloudflare Pages project "mohamedabourafia".

**Deploys are NOT automatic.** The Pages project is a direct-upload project, not linked to this repo. After changing index.html, zip index.html, en/index.html (keep the en/ folder, including en/book/), book/, ga.js, book.js, thanks.js, me.jpg, me-og.jpg, news.json, news-en.json and episodes.json and upload them under Create deployment (Production) in the Cloudflare dashboard. news.json, news-en.json and episodes.json alone need no deploy, because the page reads it from raw.githubusercontent.com.

- `index.html` — the Arabic page (main/default, at /).
- `en/index.html` — the English page (at /en/), with a language switch on both pages. Both read the same episodes.json; English text is in te/de/ke, Arabic in t/d/k. Every new episode needs both, so it appears on both pages.
- `index.html` (both languages): Its `eps` array is only a fallback copy of the episodes.
- `episodes.json` — the live episodes list, read from raw.githubusercontent.com, so adding an episode needs only a push (no Cloudflare deploy). Each episode links to its own post (`u`: instagram.com/reel/... or /p/...), never the profile; `tt` is the TikTok post. Keep the `eps` fallback in index.html in step when you next deploy.
- `news-en.json` — the same daily news in English for /en/ (tags Critical|Important|Gulf), updated by the same daily task.
- `news.json` — daily Arabic cyber news for the moving strip and «موجز اليوم» card. Updated every morning by the daily brief task. The page hides the news if `updated` is older than 4 days.
- `me.jpg`, `me-og.jpg` — profile picture and share image.
- `book/` and `en/book/` — booking landing pages for the ads test (headline, 3 proof points, one button to the Calendly 30-minute meeting). `book/thanks/` and `en/book/thanks/` are the noindex thank-you pages.
- `ga.js` — Google Analytics 4, loaded by every page. The Measurement ID is set once at the top (`G-PENDING` = nothing is sent yet).
- `book.js` — any `data-book` link opens Calendly as a popup on the site; when Calendly reports `calendly.event_scheduled`, the visitor goes to the thank-you page. Events: `book_click`, `book_time_selected`. Without JavaScript the link opens Calendly directly.
- `thanks.js` — sends the GA4 key event `booking_complete` once per real booking (arrival from the popup, or a Calendly redirect carrying `event_type_uuid`/`invitee_uuid`). Direct visits and reloads don't count. Mark `booking_complete` as a key event in GA4 and import it into Google Ads.

news.json format:
{"updated": ISO time with +03:00, "bottom_line": "...", "items": [{"tag": "حرج|مهم|الخليج", "title": "...", "source": "...", "url": "https://..."}]}
