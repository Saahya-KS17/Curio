# What this website uses

A plain-language list of everything that makes the Curio website work, and why each piece was picked.

## The big picture
- **Static website.** The site is built once into plain web pages (HTML, CSS, a little JavaScript). There is no server or database, so there is very little that can break or be hacked, and hosting is free.
- **Phone-first.** Most visitors come from Instagram on their phones, so every page is designed for a phone screen first. On phones the menu is a bottom tab bar, the Work page shows two pieces side by side, and buttons are big enough to tap.
- **A portfolio, not a shop.** People browse your work and message you. Selling and workshops are built in but switched off (see *Switches* below).

## The tools

| What | Used for | Why |
|---|---|---|
| **Astro** (v7) | Builds the website from your content files | Fast, simple, makes plain pages that load quickly on phones |
| **Content collections** (part of Astro) | Artworks, categories, page wording, workshops are each small text files in `src/content/` | You (or the editor) change words and photos without touching code |
| **Decap CMS** | The editor at `localhost:4321/admin` | A friendly form for editing, with photo uploads and a Publish button. It saves straight into the content files |
| **decap-server** | Lets the editor save files on your computer | Only runs while `Edit my website.bat` is open |
| **Nunito** font (self-hosted) | All normal text | Rounded, friendly and easy to read |
| **Gochi Hand** font (self-hosted) | Big headings and the logo | The handwritten "diary" feel |
| **Hand-drawn SVG art** | The Curio cat and doodles (`src/assets/doodles/`) | An original character drawn in code, with "crayon" and "paper grain" effects so it looks hand-drawn |
| **sharp** | Shrinking your photos before they go on the site | Fast loading, and it removes hidden photo details like location |
| **@astrojs/sitemap** | A list of pages for Google | Helps people find you in search |
| **GitHub** | Stores the website online (github.com/Saahya-KS17/Curio) | Keeps a history of every change and feeds Vercel |
| **Vercel** | Hosts the live website (free) | Updates the site by itself whenever GitHub changes |

## The double-click files
- **`Edit my website.bat`**: opens the editor in your browser.
- **`Preview my website.bat`**: just shows the website on your computer.
- **`Publish my website.bat`**: checks nothing is broken, then sends your changes to GitHub, and Vercel puts them live.

## Portfolio PDF
A private page at `/work/print/` (it only works on your computer; on the live site it goes to the Work page) turns your chosen pieces into an A4 portfolio you can save as a PDF and send to cafés and brands. You pick and order the pieces on the page. See *Download your portfolio* in `HOW-TO-UPDATE.md`.

## Switches
- **Workshops**: on, showing "Workshops coming soon". Change it in the editor: *Site settings → Show Workshops on my website*.
- **Shop**: off, and none of its code is on the website. See `TURNING-ON-THE-SHOP.md`.

## How people reach you
- **Instagram DM** (@curio.whimsylog): the main way, for pieces, commissions and hellos.
- **WhatsApp**: workshops only. Hidden until you add your business number or community link.
- **Email**: brands, cafés and collaborations. Hidden until you add it.

## Safety
- Strict security settings in `vercel.json`: only the site's own files can run, it can't be put inside another site's frame, and it is HTTPS only.
- No forms that collect data, no tracking, no cookies, no payments.
- The editor is not on the live website (`/admin` goes to Home), so only you, on your computer, can change anything.
- More detail: `SECURITY-NOTES.md`.

## Other guides in this folder
- `HOW-TO-UPDATE.md`: step-by-step editing and publishing.
- `AGENTS.md`: full context for an AI assistant working on this site.
- `SECURITY-NOTES.md`, `TURNING-ON-THE-SHOP.md`.
- `BRIEF.md`, `DESIGN-V2.md`, `DESIGN-V3.md`, `DESIGN-V4.md`: the design history (V4 is the current one).
