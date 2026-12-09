# Curio — Design v3: phone-first restructure + hand-drawn art

This extends `BRIEF.md` and `DESIGN-V2.md`. Where they conflict, this file wins.

## Why
Most visitors will be on phones, and the site doubles as a pitch portfolio sent to cafés and brands for collaborations and workshops. The owner found the pages overlapping and the navigation confusing. She also feels the cat and the house look "system drawn", too clean and robotic, instead of fuzzy and hand-drawn.

## 1. Information architecture: 5 destinations, nothing overlapping
| Tab | Route | Contents |
|---|---|---|
| Home | `/` | Cottage scene → featured work → "What I make" → short about → "Work with me" call to action |
| Work | `/work/` | THE gallery. Medium filters (All, Paintings, Crochet, Clay & Pottery, Mixed Media) + an **"Available to buy"** filter chip. Detail pages at `/work/[slug]/` with price, "Add to order slip" and "Commission something like this" |
| Workshops | `/workshops/` | Upcoming ticket cards + past sessions |
| About | `/about/` | The scroll-story chapters (keep, but tighten) |
| Work With Me | `/work-with-me/` | One page for commissions, collaborations and contact (see section 3) |

- **Remove:** `/shop/` (merged into the Work filter), `/journal/` and the journal collection (from Decap config too), `/commissions/` and `/contact/` (merged into Work With Me), and the medium-bubble row that just duplicated the filters (Home's "What I make" section replaces it).
- Add **redirects** in `public/_redirects`: `/portfolio/*` → `/work/:splat`, `/shop` → `/work/?available=1`, `/commissions` and `/contact` → `/work-with-me/`, `/journal/*` → `/`. Make the filters read and write the URL query (`?medium=crochet&available=1`), so filtered views can be shared.
- **`/studio/`** stays as an optional fun room, linked from the cottage door and from Home. It is never required to reach any content.
- Update the "Where to?" key-rack menu to the 5 destinations + Studio. Keep it on **desktop only**.
- Clean up the internal links everywhere, plus the sitemap, HOW-TO-UPDATE.md and SECURITY-NOTES.md.

## 2. Phone-first navigation & layout (design at 375px first, then scale up)
- **Bottom tab bar on screens under 768px:** 5 tabs, each a small hand-drawn icon + label (cottage, palette, sprout, cat face, envelope). Fixed, safe-area aware (`env(safe-area-inset-bottom)`), 56–64px tall, with a clear active state (a highlighter swash under the icon) and `aria-current`. Hide the top nav links on mobile; the top bar shows only the logo + day/night.
- **Order slip:** a floating box-cat button bottom-right, above the tab bar, visible only when the slip has items, with a count badge. Its drawer opens as a bottom sheet on mobile.
- **Cottage on mobile:** a true portrait composition, not a cropped landscape. A separate portrait SVG layout (or a portrait viewBox with repositioned groups): the tall house centred and filling about 70% of the viewport height, the cat by the door, and the mailbox + chalkboard + shop awning arranged *below or in front of* the house. Hotspots at least 48px. Under the scene: one big "See my work →" button.
- **Studio on mobile:** no sideways swiping. Present it as a vertical scroll of room "corners" (gallery wall, desk, armchair & yarn, clay shelf, pinboard), each a cropped vignette with its link.
- **Page transitions:** one soft cross-fade (View Transitions). No other movement between pages.
- Content pages use a single, clean, readable column on mobile: generous spacing, large tap targets, no overlapping decorations covering text. Decorative doodles sit in margins and must never overlap text or controls (`pointer-events: none` on all decoration).
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95 on `/` and `/work/`.

## 3. Work With Me page (written for cafés & brands; she has no past collabs yet)
- Hero: a two-line pitch (sample text she will edit), e.g. "I'm Curio — a multi-medium artist making paintings, crochet and clay that make spaces feel cozy and a little magical. Let's make something together."
- **"What I can make for you"** cards: Café walls & murals · Menu boards & signage art · Custom merch & illustrations (stickers, prints, coasters) · Crochet & clay pieces for décor or gifting · Creative workshops for cafés, teams & events · Personal commissions.
- **"How it works"**: the 4 numbered step cards (kept from Commissions).
- **Starting prices + FAQ** (kept).
- **One inquiry form** with a "What are you looking for?" chooser (Commission / Collaboration / Workshop / Just saying hi). The fields adapt to the choice (business name + city for collaborations). It sends the same way as now (email / WhatsApp / Instagram compose), with a honeypot, validation and the privacy note.
- A **"Collaborations" section placeholder** that is hidden until a `collaborations` collection has entries (add the collection to the content config + Decap), so it appears automatically when she lands her first café.
- **Downloadable portfolio PDF:** add a print stylesheet + a `/work/print/` page. It shows a clean A4 layout of her featured works with contact details and no animations, so she can "Save as PDF" and attach it to pitches. Link it as "Download my portfolio (PDF)".
- **Share-friendly:** good Open Graph image and description for `/work/` and `/work-with-me/`, since those are the links she'll send.

## 4. Art: make everything look hand-drawn and fuzzy, not vector-perfect
The inspo cats in `design-inspo/` belong to another artist and must NOT be used, traced or embedded. Keep our own cat, but redraw it to feel genuinely hand-made, and give the cottage the same treatment:
- **Wobbly, imperfect linework:** no perfect circles or straight lines. Draw paths with slight irregularities (hand-placed points), varying stroke width (thicker on curves and at the bottom, thinner at the ends), and some strokes that don't quite close.
- **A crayon / colored-pencil texture:** one shared SVG filter: `feTurbulence` (fractal noise, baseFrequency ~0.8–1.2) + `feDisplacementMap` (scale 1.5–3) on outlines for a fuzzy edge, and a grain texture multiplied over fills (a small tiling noise PNG or `feTurbulence` + `feColorMatrix`, opacity ~0.25–0.35) so the fills look colored-in with pencil, with slight unevenness and a little colour going over the lines.
- **Softer palette in the fills:** slightly desaturated, warm pastels; a light inner shading stroke on one side of shapes (a colored-pencil hatch feel); and pink blush done as a soft, fuzzy blur.
- **Cat:** rounder, squishier and more expressive. Bigger head-to-body ratio, chunkier and softer outline, slightly uneven ears, tiny "ω" mouth, dot eyes placed low and wide, blush ovals, and small motion/sparkle marks. Keep the identity marks (coral ear splash, yellow forehead star, lavender beret, blue-dipped tail). Redo all the poses.
- **Cottage + studio:** apply the same filter and texture. Make the roof scallops, window frames and bricks irregular, and add pencil-hatch shadows under the eaves and window boxes.
- Performance: put the filter on whole scene groups, not per element. Check that scrolling stays smooth on mobile (if a filter is too heavy, pre-render the texture as a small tiling PNG instead).
- Keep every illustration a separate swappable file. The owner may later replace the cat poses and the house with her own hand-drawn PNGs, so document in HOW-TO-UPDATE.md exactly which file each drawing lives in and the recommended canvas sizes.

## Done means
- The five-tab structure, redirects, bottom tab bar, portrait cottage, vertical mobile studio, Work With Me page, print portfolio page and the redrawn hand-drawn art are all live in dev. Journal and Shop pages are removed.
- `npm run build` passes, there are no console errors, and the Decap config matches the collections.
- Checked in the browser at 375px FIRST, then at desktop: every page, the tab bar, the order slip bottom sheet, the form chooser, and keyboard navigation. Screenshot the cat and cottage before and after, and iterate on them until they genuinely look hand-drawn.
- Report: what changed, what was simplified, Lighthouse mobile scores for `/` and `/work/`.
