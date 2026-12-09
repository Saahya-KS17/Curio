# AGENTS.md: context for AI assistants working on the Curio website

Read this first. It explains what the site is, who it's for, what has been decided and why, how the code is laid out, and how to make changes safely. The owner is not a developer: explain things in plain language, and keep their double-click workflow working.

## 1. What this is
- **Curio, "The Diary of a Whimsical Kid"**: the portfolio and catalog of a multi-medium artist in India. They make paintings (acrylic, Tanjore style), crochet amigurumi, polymer-clay miniatures and hand-painted wearables.
- **Who visits:** mostly people on phones, coming from Instagram. The site is also a **pitch portfolio** the owner sends to cafés and brands.
- **What it is not (yet):** a shop. Nothing is sold through the site and no prices are shown. Visitors browse, then DM on Instagram.
- **Live:** hosted on **Vercel** from the GitHub repo `Saahya-KS17/Curio` (branch `main`). No custom domain yet. `site:` in `astro.config.mjs` and `public/robots.txt` still have a placeholder: update both once the real address is known.

## 2. Owner decisions (don't reverse these without asking)
1. **Four core pages**, phone-first: **Home, Work (catalog), About, Contact**, plus **Workshops** (currently ON, showing "coming soon"). Phones get a bottom tab bar.
2. **Contact channels, in this order:**
   - **Instagram DM** (`@curio.whimsylog`) is the main channel: questions about a piece, commissions, hellos. Every general "message me" button goes here.
   - **WhatsApp** is **only for workshops**: a WhatsApp *community invite link* (preferred) or a business number. It appears only in workshop spots, the Contact page and the footer.
   - **Email** is for **brands, cafés and collaborations**.
   - WhatsApp and email are **empty on purpose** until the owner gets a business SIM and email. Empty means hidden everywhere. Never put placeholder contact details back on the live site.
3. **"Ask about this piece"** opens the Instagram DM (`https://ig.me/m/<handle>`) and copies a ready-made message (piece name and link) to the clipboard, because Instagram can't prefill messages.
4. **No selling yet.** The shop is a dormant feature behind a code flag (section 5).
5. **The cottage/studio landing page was dropped** (v2/v3). Its code is in `archive/` and `before-art/`. Don't bring it back.
6. **Art style:** the original **Curio cat** mascot, a white kawaii cat with a coral ear patch, yellow forehead star, lavender beret and blue-dipped tail. Thick, wobbly hand-drawn outlines with "crayon" and "grain" SVG filters. The approved reference is `design-samples/cat-approved.html`. The owner disliked anything that looked "robotic" or "system drawn": keep things fuzzy and hand-made.
7. **Copyright:** the owner's inspiration images (in a local `design-inspo/` folder, git-ignored) are other artists' work. Never copy, trace or ship them. The owner's own artwork photos are in `public/images/uploads/`.
8. **Readable fonts everywhere:** Nunito for all body text (16px and up). The handwritten Gochi Hand font is only for big headings and the logo.
9. **Security matters** to the owner (free hosting): no inline scripts, strict CSP, self-hosted fonts, no tracking, no forms that send data.

## 3. Tech stack
- **Astro 7**, static output (`npm run build` → `dist/`). No adapter or server code.
- **Content collections** (`src/content.config.ts`) using the `glob` loader: `artworks`, `mediums`, `pages`, `workshops`.
- **Site settings** in `src/data/settings.json` (contact details, button words, nav labels, the Workshops switch).
- **Decap CMS** at `/admin`, served by `src/pages/admin/index.astro`, configured in `public/admin/config.yml`. It uses `local_backend: true` with `decap-server` (`npm run cms`, port 8081) and edits files on the owner's computer.
- **Hosting:** Vercel, configured in `vercel.json`: security headers, old-URL redirects, and **`/admin` redirects to `/`** on the live site. The editor is local-only. `public/_headers` and `public/_redirects` are Netlify equivalents, kept in case the site moves.
- **Fonts:** `@fontsource/nunito`, `@fontsource/gochi-hand` (self-hosted).
- **Photos:** resized to at most 1600px JPEG (quality 80) with sharp, which also strips EXIF/GPS. Do the same for any new photos you add by hand.

## 4. Where things live
```
src/
  content/artworks/*.md    one file per artwork (frontmatter: title, medium, images[{image, alt, caption?}], materials, year, size, featured, date; body = optional description)
  content/mediums/*.md     categories (name, order, icon, blurb). Mediums with no artworks are hidden automatically (src/lib/art.ts)
  content/pages/*.md       ALL page wording (home, about, work, contact, workshops, notfound). Fields are listed in public/admin/config.yml
  content/workshops/       workshop entries (empty → "coming soon")
  data/settings.json       contact details, button words, nav labels, showWorkshops switch
  config/features.ts       feature flags: shop (code, false), workshops (from settings.json)
  lib/contact.ts           ALL contact links: igDm, workshopContact(), hasWhatsApp, waCommunity, hasEmail, mailLink. Change channels here
  lib/art.ts, mediums.ts, pages.ts, site.ts   data helpers
  components/              ArtCard, ArtImage, ContactButtons (Instagram + email), Header, TabBar (phone bottom bar), Footer
  pages/                   index, about, contact, work/index (filters + search), work/[slug] (detail + lightbox), work/print (portfolio PDF), workshops/[...slug], 404, admin
  features/workshops/      Workshops page + Home section (only built when the switch is on)
  features/shop/           dormant shop (order slip). Aliased to features/off.astro when off, so none of it ships
  assets/doodles/          hand-drawn SVG art; cat/CatBase.astro is the master cat, other files are poses
  layouts/Base.astro       page shell + the shared SVG filters (crayon, grain, soft)
  scripts/main.js          filters/search, copy-to-clipboard for "Ask about this piece". Vanilla JS, no deps
  scripts/lightbox.js      full-screen photo viewer
  styles/global.css → v2.css → v3.css → v4.css   layered in that order; v4 = current catalog styles, v3 = phone layout
public/images/uploads/     artwork photos (the CMS uploads here)
public/admin/config.yml    the editor's forms
vercel.json                hosting: headers, redirects, /admin blocked
archive/, before-art/, before-after/, design-samples/   history and references, not part of the build
```

## 4b. Portfolio PDF (/work/print/)
- **Owner-only:** `vercel.json` and `_redirects` redirect `/work/print` to `/work/` on the live site, so it only works locally (dev server). It is also noindex, not in nav or sitemap. It is a standalone A4 layout (cover, works grid 2 per row, "what I can make" and contact page), then the browser's Save as PDF.
- Files: `src/pages/work/print.astro`, `src/styles/portfolio.css`, `src/scripts/portfolio.js`, wording in `src/content/pages/portfolio.md`.
- Default pieces: artworks with `portfolio: true`, or `featured` if none are ticked. On the page the owner ticks and reorders pieces; this is saved in localStorage (`curio-portfolio-v1`). Cover text is `contenteditable` for one-off tweaks.
- Print CSS uses `@page { margin: 12mm }` and square, contain-fit photos so 4 pieces fit per page. Phone styles are `screen`-only so they never affect printing. Check changes by printing to PDF (e.g. headless Edge `--print-to-pdf`).
- Keep the `/work/print` redirect in `vercel.json` and `_redirects`: the owner wants this page private.

## 5. Feature switches
- **Workshops:** `settings.json → showWorkshops` (editable in the CMS). When off, there's no tab, page or Home section, and nothing ships.
- **Shop:** `src/config/features.ts → shop: false`. The full steps to turn it on are in `TURNING-ON-THE-SHOP.md`. Artworks already have a dormant `selling` field (price, available).

## 6. Owner workflow (keep these working)
1. `Edit my website.bat`: starts `npm run cms` and `npm run dev`, then opens `http://localhost:4321/admin/`.
2. `Preview my website.bat`: dev server only.
3. `Publish my website.bat`: runs `npm run build` (stops if it fails), then `git add -A`, commit and `git push`. Vercel auto-deploys from `main`.
- These are Windows batch files: use `>nul`, never `>/dev/null`.
- Step-by-step guide for the owner: `HOW-TO-UPDATE.md`. If you change how something is edited, update that file in plain language.

## 7. How to make common changes
- **Add an artwork:** prefer the CMS. By hand: put a resized photo in `public/images/uploads/`, then create `src/content/artworks/<slug>.md`, where `medium` is a medium file id (e.g. `painting`, `crochet`, `clay`, `wearable`, `mixed`) and every image needs `alt`.
- **Change wording:** edit `src/content/pages/<page>.md`. If you add a field, also add it to `public/admin/config.yml` so the owner can edit it.
- **Add contact details:** `settings.json → contact.{whatsappCommunity, whatsapp, email}`. The UI appears automatically (validated in `lib/contact.ts`).
- **Add a page:** add it under `src/pages/`, its wording in `src/content/pages/`, its fields in `config.yml`, and its tab in `lib/site.ts` (nav).
- **Styling:** add rules to `src/styles/v4.css`. Check at 375px width.

## 8. Rules and gotchas
- Check every change at **375px** (phone): no sideways scrolling, tap targets of 44px or more, readable text.
- Keep the **CSP** strict: no inline `<script>`, no external scripts, fonts or images on public pages. If you must allow something, update both `vercel.json` and `public/_headers`.
- **Never** add the `/workshops` redirect back in `vercel.json` or `_redirects`: Vercel redirects run before files and would hide the Workshops page.
- The dev server sometimes keeps stale content after big file changes. Restart it if a page looks wrong but `npm run build` output is right.
- An empty `src/content/workshops/` gives a harmless build warning.
- `npm audit` findings in `decap-server` are dev-only (local editor); they are not in the built site.
- Don't commit secrets, `.env` files or the `design-inspo/` folder.
- When the owner shares new photos: resize them (sharp, 1600px max, strips location data), write alt text, and leave titles and descriptions for the owner to confirm.

## 9. History (short)
- **v1:** a multi-page site with a shop and order slips.
- **v2:** a cottage landing with a door into a studio, the cat mascot and security hardening.
- **v3:** phone-first, 5 tabs, hand-drawn art.
- **v4 (current):** a simple catalog. The cottage was removed, selling made dormant, Workshops added back as a switch.
- **Real photos:** the owner's real photos were added, Instagram became the main contact, the site moved to Vercel and GitHub, and publishing became one click.

Specs: `BRIEF.md` (v1), `DESIGN-V2.md`, `DESIGN-V3.md`, `DESIGN-V4.md` (current). Where they disagree with this file, this file wins.

## 10. Still to do
- Add the real WhatsApp (community link and number) and email once the owner has them.
- Set the real site address in `astro.config.mjs` (`site`) and `public/robots.txt` after the first Vercel deploy or once a domain is bought.
- Change the City in Site settings (currently a placeholder: "Somewhere sunny, India").
- Get a closer photo for "Little Bear".
- Confirm the artwork titles and descriptions, which were written as placeholders.
