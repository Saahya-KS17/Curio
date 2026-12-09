# Curio — Design v2: "Curio's Cottage"

This extends `BRIEF.md`. Where they conflict, this file wins.

Reference images are in `design-inspo/`. That folder is git-ignored and is NOT part of the site. They show other artists' work: match the *style and mood*. Never trace, copy or embed them. Every illustration must be original SVG.

## Art style (applies to every illustration on the site)
- Thick, slightly wobbly hand-drawn outlines in warm near-black brown (`#3b2a2a`), 3–5px at display size, round caps and joins. Lines are a little uneven, like a felt-tip pen.
- Flat pastel fills with a very subtle paper-grain/watercolor texture (one shared SVG filter, or a light noise overlay; keep it cheap).
- Palette: cream paper `#faf3e7`, coral roof `#ec7a5c`, blush pink `#f6b5c0`, butter yellow `#f7d774`, sage `#a8c69a`, lavender `#c7b8e6`, sky `#bfe0ef`, kraft/wood `#c98f5a`. Keep the existing plum `#5a1f3c` for headings.
- Pink oval blush on all faces; little sparkle stars (✦) and motion ticks ( ' ' ' ) around things that move.
- Two families that must look like one world:
  - **Kawaii doodles** (mascot and small stickers): `cat-*.jpg`. Chunky outline, very simple shapes, white bodies.
  - **Cozy scenes** (house and rooms): `house-main-cottage.jpg`, `interior-cozy-room.jpg`, `interior-desk-watercolor.jpg`. Same outline weight, more detail, flat fills.

## The mascot: "Curio the cat" (the artist's alter ego)
Design an ORIGINAL cat. The inspo cats are someone else's character, so ours must be clearly different:
- A round white loaf body with a thick black outline, dot eyes, a `ω` mouth and pink blush (shared kawaii vibe).
- **Distinct features:** a **coral paint-splash patch over the left ear** (not grey forehead stripes), a **tiny yellow star mark on the forehead** (echoes the star on the "i" of the Curio logo), and a **lavender painter's beret**. The tail tip is dipped in blue paint.
- One master SVG with swappable arms, face and prop parts, plus pose variants, each a separate file in `src/assets/doodles/cat/`:
  | Pose | Used on |
  |---|---|
  | waving | cottage landing (standing by the door), "Hello!" note |
  | painting with a big brush | Paintings / Portfolio header |
  | holding a love-letter envelope | Contact page, "message sent" state |
  | peeking out of a cardboard box | Order slip drawer (empty and with items), Shop |
  | writing in a diary with a pencil | Journal |
  | typing on a laptop with a "…" bubble | Commissions ("I'll send a quote") |
  | hugging a heart, winking | thank-you states, footer |
  | sprout on head with sparkles | Workshops ("let's grow together") |
  | grumpy shouting, with an anger mark | 404 page |
  | sunglasses, peace sign | Easter egg (click the cat 5 times) |
- Replace the girl character everywhere with the cat. Keep each pose a single swappable file, so the owner can later drop in her own drawn PNGs.

## Landing page: "Curio's Cottage" (replaces the current home hero)
A full-viewport illustrated scene, based on `house-main-cottage.jpg` (main) with touches from `house-shop-awning.jpg` and `house-landscape-trees.jpg`:
- A cream-walled cottage with a **coral scalloped tile roof**, a brick chimney puffing little cloud puffs (animated), and a dormer window with a heart above it. Curio the cat occasionally peeks out of the dormer window.
- An **arched wooden front door** with a round window, a lantern above it (it glows at night) and a hanging "OPEN ✿" sign.
- Arched windows with flower boxes. On one side is a **shop window with a scalloped peach awning** showing tiny artworks.
- Garden: round trees, a flower bush, tulips, a picket fence, stepping stones, and a cream sky with soft clouds.
- Curio the cat (waving) stands by the door. "Curio" is painted on a wooden sign above the door, with the tagline below it.
- **Clickable hotspots** (wiggle on hover, with a handwritten label tooltip; keyboard focusable, with `aria-label`s):
  - **Front door** → plays the door-open animation: the door swings inward, the camera zooms through the doorway, and a soft cross-fade leads into **the Studio** (see below). This is the main action. Add a gentle bouncing "knock knock ↓" hint near the door after about 3 seconds.
  - **Mailbox** (red, by the fence, styled after `prop-mailbox.jpg` with letters poking out) → Contact
  - **Shop window with awning** → Shop
  - **Chalkboard A-frame sign** by the path ("Workshops this month!") → Workshops
  - **Dormer window / peeking cat** → About ("Meet me")
  - **Chimney puffs** → small Easter egg (puffs turn into hearts)
- **Day/night toggle** (a sun/moon button in the header): night uses a dusky purple-pink gradient sky, lit windows, a glowing lantern and stars. Default is day, with the choice remembered in `localStorage`.
- **Sound toggle**: OFF by default. If turned on, plays a soft door creak, a meow and page-turn sounds. These must be tiny self-made or CC0 files, under 30 KB each, loaded only after the toggle is turned on.
- A small **"skip to the studio →"** text link, plus the normal header nav, always available.
- Mobile: the scene is composed for portrait (house centered, hotspots larger, no hover-only info; labels show on tap first).
- Below the scene, the page still scrolls into the existing home sections (medium bubbles, featured works, workshop teaser, journal), restyled to the new art style. That keeps it useful for SEO and for visitors who scroll.

## The Studio (inside the house)
Opens after the door animation. It is also reachable directly at `/studio/`, with its own URL so it can be shared and the back button works.
- Redraw the current Studio Desk as a cozy room in the style of `interior-cozy-room.jpg` + `interior-desk-watercolor.jpg`:
  - an **armchair with a yarn basket**, where the cat sometimes knits → Crochet
  - a **desk with an open watercolor palette, brushes, an ink jar and an angled lamp** → Paintings
  - a **shelf of clay pots** → Clay & Pottery
  - a **pinboard with colorful pinned notes/collage** → Mixed Media
  - a **gallery wall of framed art** → full Portfolio
  - a **diary on the floor** → Journal
  - a **window with plants and mushrooms**, showing the day/night sky
  - a **door back outside** → returns to the cottage
- Same hotspot behaviour as outside. Curio the cat sits on the rug, and clicking her plays a little animation.

## "Where can I go?" menu (inspired by the idea of a place-list, NOT a copy of woolab's hanging tags)
- A header button styled as a **little keyring with a key** that says "Where to?".
- It opens a full-screen overlay: a **wooden key rack / pegboard** on the cottage wall. Each destination is a **key on a hook with a kraft luggage tag**, holding a doodle icon and a handwritten label: Meet Me, Gallery, Shop, Workshops, Commission Me, Journal, Write to Me, Studio, Cottage (home).
- Tags sway gently when the overlay opens and lift on hover. Clicking one makes the key jiggle, then navigates.
- Fully keyboard accessible: focus trap, Esc closes, arrow keys move between tags, and it is announced as a navigation dialog.
- This replaces the hamburger menu on mobile.

## Transitions
- Use the View Transitions API (Astro `<ClientRouter />` / view transitions) for soft page changes: a page-turn or iris-wipe in the cream paper color. Fall back gracefully where it isn't supported.
- Everything respects the Motion toggle and `prefers-reduced-motion`, with simple fades only.

## Performance budget
- Cottage + studio SVGs: each under 60 KB gzipped. Use inline SVG with `<symbol>` reuse for flowers and leaves.
- Animate only with CSS transforms and opacity. No animation libraries unless one is truly needed (under 15 KB). Lighthouse performance 90+ on mobile for `/`.
- The landing scene must be interactive in under 2 s on a mid-range phone.

## Security & good engineering (the site will run on a free host, Netlify)
- The site stays fully static: no server code, no database, and no customer data stored anywhere on the site.
- Add `public/_headers` with:
  - a strict **Content-Security-Policy** (`default-src 'self'`; allow only what's needed, e.g. Google Fonts or self-hosted fonts. Prefer **self-hosting the fonts** via `@fontsource` so there are no third-party requests). Allow `/admin/*` a separate, looser CSP that only covers what Decap CMS needs.
  - `X-Frame-Options: DENY` (or `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, a `Permissions-Policy` that disables camera, mic, geolocation etc., and HSTS.
- Put no inline `<script>` blocks that would need `unsafe-inline`; bundle the scripts. If any inline script remains, use hashes.
- Never use `set:html` / `innerHTML` with anything a visitor typed. Build order-slip and email text with `textContent` and `encodeURIComponent`. Validate and length-limit every form field on the client, and trim/strip control characters.
- Forms: add a honeypot field and a minimum time-to-submit check. If a form service is enabled later, its access key comes from an environment variable at build time (`PUBLIC_FORM_KEY`), never hard-coded. Document this.
- `localStorage` order slip: validate its shape when reading it back (guard against tampered or corrupted data), and cap the item count.
- External links get `rel="noopener noreferrer"`.
- Decap CMS: configure it for Netlify Identity + Git Gateway, invite-only registration, and document turning on 2FA. `/admin` gets `noindex`.
- Add a `robots.txt` and a sitemap (`@astrojs/sitemap`).
- Run `npm audit` and fix what can be fixed. Pin dependency versions with the lockfile.
- Add a short **privacy note** on Contact and Order Slip: "Your details go straight to my inbox / WhatsApp and are only used for your order."
- Add a `SECURITY-NOTES.md` explaining all of the above in plain language for the owner, including the Netlify settings to turn on.

## Done means
- The cottage landing, door → studio transition, `/studio/` page, key-rack menu, cat mascot poses across pages, day/night, sound toggle (off by default) and security hardening are all done.
- `npm run build` passes, and there are no console errors.
- Desktop and 375px mobile have both been checked in the browser, including keyboard-only navigation of the cottage, studio and menu.
- The final report lists anything simplified, plus the gzipped sizes of the two scene SVGs.
