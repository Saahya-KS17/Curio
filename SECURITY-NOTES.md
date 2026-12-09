# Security notes (plain language)

**What protects the site**
- `vercel.json` (live site on Vercel; `public/_headers` is the same for Netlify): strict Content-Security-Policy (only your own scripts/fonts/images run), no framing (clickjacking), HTTPS-only (HSTS), camera/mic/location switched off. On Vercel, `/admin` redirects to the Home page: the editor only runs on your own computer.
- No inline scripts anywhere. Fonts are self-hosted (no Google Fonts calls). Nothing is downloaded from other websites.
- There are no forms that send data. Visitors contact you through Instagram DM (and later WhatsApp for workshops and email for collaborations), so no personal data is stored or processed by the website. The only text box is the Work page search, which filters what's on screen.
- There is no cart, no payment and no tracking. Prices are not published while selling is switched off, and the shop code is not part of the built website (see TURNING-ON-THE-SHOP.md).
- Decap CMS is pinned to an exact version so a surprise update can't change it.

- `public/_redirects` sends old addresses to the closest page. The form-service address (api.web3forms.com) was removed from the security policy because it is no longer used.

**Things you must do when you go live (Vercel)**
1. Turn on two-factor login on your GitHub and Vercel accounts. Whoever controls the GitHub repository controls the website.
2. Keep the GitHub repository's collaborators to just you.
3. Change `site:` in `astro.config.mjs` and the Sitemap line in `public/robots.txt` to your real address (your `.vercel.app` address, or your domain later).

**npm audit**
3 "high" findings remain, all in `decap-server` (the optional local CMS helper used only on your computer via `npm run cms`). It is not part of the published site. Fixing it needs a breaking upgrade, so it's left alone.

**The local editor**
- `Edit my website.bat` starts the editor service (`decap-server`, port 8081) and the dev site. The service only listens on this computer (it says so on startup) and writes files in this folder. It has no login, so only run it on your own computer and close its window when you're done.
- The editor page itself loads Decap CMS from unpkg.com (pinned to an exact version). `/admin/` has its own looser security headers (see `public/_headers`) allowing exactly that, plus `localhost:8081`.
