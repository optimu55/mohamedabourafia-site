# mohamedabourafia.com

Link-in-bio site for @abourafia.cyberai, hosted on Cloudflare Pages project "mohamedabourafia".

**Deploys are NOT automatic.** The Pages project is a direct-upload project, not linked to this repo. After changing index.html, zip index.html, en/index.html (keep the en/ folder), me.jpg, me-og.jpg, news.json, news-en.json and episodes.json and upload them under Create deployment (Production) in the Cloudflare dashboard. news.json, news-en.json and episodes.json alone need no deploy, because the page reads it from raw.githubusercontent.com.

- `index.html` — the Arabic page (main/default, at /).
- `en/index.html` — the English page (at /en/), with a language switch on both pages. Both read the same episodes.json; English text is in te/de/ke, Arabic in t/d/k. Every new episode needs both, so it appears on both pages.
- `index.html` (both languages): Its `eps` array is only a fallback copy of the episodes.
- `episodes.json` — the live episodes list, read from raw.githubusercontent.com, so adding an episode needs only a push (no Cloudflare deploy). Each episode links to its own post (`u`: instagram.com/reel/... or /p/...), never the profile; `tt` is the TikTok post. Keep the `eps` fallback in index.html in step when you next deploy.
- `news-en.json` — the same daily news in English for /en/ (tags Critical|Important|Gulf), updated by the same daily task.
- `news.json` — daily Arabic cyber news for the moving strip and «موجز اليوم» card. Updated every morning by the daily brief task. The page hides the news if `updated` is older than 4 days.
- `me.jpg`, `me-og.jpg` — profile picture and share image.

news.json format:
{"updated": ISO time with +03:00, "bottom_line": "...", "items": [{"tag": "حرج|مهم|الخليج", "title": "...", "source": "...", "url": "https://..."}]}
