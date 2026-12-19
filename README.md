# mohamedabourafia.com

Link-in-bio site for @abourafia.cyberai, hosted on Cloudflare Pages project "mohamedabourafia".

**Deploys are NOT automatic.** The Pages project is a direct-upload project, not linked to this repo. After changing index.html, zip index.html, me.jpg, me-og.jpg and news.json and upload them under Create deployment (Production) in the Cloudflare dashboard. news.json alone needs no deploy, because the page reads it from raw.githubusercontent.com.

- `index.html` — the page (episodes list is the `eps` array in the script).
- `news.json` — daily Arabic cyber news for the moving strip and «موجز اليوم» card. Updated every morning by the daily brief task. The page hides the news if `updated` is older than 4 days.
- `me.jpg`, `me-og.jpg` — profile picture and share image.

news.json format:
{"updated": ISO time with +03:00, "bottom_line": "...", "items": [{"tag": "حرج|مهم|الخليج", "title": "...", "source": "...", "url": "https://..."}]}
