# mohamedabourafia.com

Link-in-bio site for @abourafia.cyberai, served by Cloudflare Pages from this repo (no build step, output = repo root).

- `index.html` — the page (episodes list is the `eps` array in the script).
- `news.json` — daily Arabic cyber news for the moving strip and «موجز اليوم» card. Updated every morning by the daily brief task. The page hides the news if `updated` is older than 4 days.
- `me.jpg`, `me-og.jpg` — profile picture and share image.

news.json format:
{"updated": ISO time with +03:00, "bottom_line": "...", "items": [{"tag": "حرج|مهم|الخليج", "title": "...", "source": "...", "url": "https://..."}]}
