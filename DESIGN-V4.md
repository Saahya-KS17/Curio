# Curio — Design v4: a simple, accessible catalog

This supersedes the page structure in BRIEF.md, DESIGN-V2.md and DESIGN-V3.md. The **art style stays**: the approved crayon/grain cat (`design-samples/cat-approved.html`), the readable Nunito body text, and handwriting only for large headings.

## What the owner wants now
- A catalog/portfolio, not a shop. She is not ready to handle sales or delivery.
- No interactive house or studio. Visitors should get straight to the work.
- People ask about prices or buying by **messaging** her (WhatsApp / Instagram DM first; email is secondary).
- Very easy to add **new medium categories** and **new artworks** (with an optional description).
- Selling must be easy to switch back on later without rebuilding.

## Pages (4)
| Page | Route | Contents |
|---|---|---|
| Home | `/` | A simple hero (logo, tagline, waving cat, one-line intro, "See my work →" and "Message me" buttons) → "Selected work" (featured pieces) → "What I make" (one card per medium, generated from the mediums collection) → short about snippet → contact strip with WhatsApp / Instagram / email buttons |
| About | `/about/` | Her story. Keep it simple and readable: drop the scroll-jacking and colour-shifting chapters for a calm single column with a cat illustration or two |
| Work | `/work/` + `/work/[slug]/` | The catalog. Medium filter chips generated from the mediums collection, search, large images. Detail page: photos (lightbox), title, medium, optional description, optional year/size/materials, and an "Ask about this piece" button that opens WhatsApp with a prefilled message naming the piece (+ Instagram / email alternatives) |
| Contact | `/contact/` | "Message me" first: big WhatsApp button, Instagram DM button, then email. An optional short form that **composes a WhatsApp message** (name + message → `wa.me` link); no data is stored. Instagram handle and other socials shown clearly |

Navigation: the mobile bottom tab bar gets 4 tabs (Home, Work, About, Contact). On desktop, a simple top nav. Remove the key-rack menu.

## Remove now
- The cottage landing scene, `/studio/`, hotspots, door transition, day/night toggle and sound toggle. Keep the motion toggle only if anything still animates; otherwise remove it.
- Workshops page and nav entry. Keep the `workshops` collection files but hide them; see "Dormant features".
- **All commerce from the visible site and the shipped JS:** order slip (drawer, floating button, localStorage), "Add to order slip", prices, "Available to buy" filter, SOLD stamps, UPI copy, starting prices, and the commission steps that mention payment.
- Work With Me becomes **Contact** (simpler). Keep a short "Open to commissions & collaborations, message me" line on Contact and Home.
- Redirects in `public/_redirects`: `/studio`, `/shop`, `/workshops`, `/commissions`, `/work-with-me` → the closest page (`/work/` or `/contact/`). Remove the dead routes from the sitemap.

## Dormant features (switch back on later in minutes)
- Create `src/config/features.ts`: `export const features = { shop: false, workshops: false }`.
- Move all shop code (order slip component + script, price display, available filter, add-to-slip buttons, order compose logic) into `src/features/shop/`, and the workshops page + components into `src/features/workshops/`. Pages/components import them **only** when the flag is true, so with the flags off nothing from them ends up in the built HTML/JS (verify by grepping `dist/` for "order slip" / "UPI").
- Keep the optional `price` and `available` fields in the artwork schema (and in Decap, inside a collapsed "Selling (not live yet)" group with a hint), so she can start filling them in any time without it showing.
- Write `TURNING-ON-THE-SHOP.md`: the exact steps to enable shop/workshops (flip the flag, what each turns on, what to check), plus a note on adding a real payment gateway later (Razorpay) as a separate step.

## Easy content editing
- **Mediums are content, not code:** a `mediums` collection (`src/content/mediums/*.md` or JSON) with `name`, `slug`, `order`, an optional `icon` (choose from the existing doodle icons or upload an image), and an optional short `blurb`. Filters, Home cards, nav and artwork dropdowns all read from it. Adding a new medium (e.g. "Embroidery") = one new file or one Decap entry, no code.
- **Artworks:** `title` (required), `medium` (Decap relation widget to mediums; required), `images` (at least 1; optional caption each), `cover` (defaults to the first image), `description` (optional, markdown), `year` / `size` / `materials` (optional), `featured` (bool, shows on Home), `date added` (for sorting newest first), plus the dormant selling group.
- Decap config: friendly labels and hints, and the mediums and settings collections editable. Settings hold the WhatsApp number (with country code), Instagram handle, email, other socials, the intro line and the about text.
- Update `HOW-TO-UPDATE.md` with short, plain steps and screenshots-in-words for: add an artwork, add a medium, change contact details, mark a piece featured.

## Accessibility & quality
- WCAG AA contrast, 16px+ body, 44px+ tap targets, visible focus, alt text required on every image in the schema, semantic headings, skip link, `prefers-reduced-motion` respected, no hover-only information. The lightbox is keyboard and screen-reader friendly.
- Contact links: `https://wa.me/<number>?text=<encoded>`, `https://ig.me/m/<handle>` (Instagram DM) with a fallback to the profile, and `mailto:`. All have clear labels ("Message me on WhatsApp").
- Keep the security setup (headers/CSP, no inline scripts, sanitizing, `noindex` on admin). Update SECURITY-NOTES.md to match the removals.
- Lighthouse mobile ≥ 95 in every category on `/` and `/work/`.

## Done means
- 4 pages live, everything listed above removed, dormant features behind flags and absent from `dist/`, mediums driven by content, and the docs updated.
- Test: add a new medium file and a new artwork file locally, confirm both appear in the filters, the Home cards and the catalog with no code changes, then delete the test files.
- `npm run build` passes with no console errors. Checked at 375px first, then desktop, including keyboard-only.
- Report what changed and the Lighthouse scores.
