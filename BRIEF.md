# Curio — "The Diary of a Whimsical Kid" — Build Brief

A website + portfolio + catalog for Curio, a multi-medium art business in India (paintings, crochet, clay & pottery, mixed media). Prices in INR (₹). The owner is not a developer and must be able to add artworks, shop items, workshops and journal posts herself/themselves without touching code.

## Look & feel (from the owner's mockup)
- Warm cream paper background with subtle paper grain; torn-paper section edges; watercolor blobs (soft pink, butter yellow, sage, lavender, peach); hanging vines; tiny star/sparkle doodles.
- Logo: "Curio" in a big hand-lettered font (deep plum/maroon) with a star on the "i"; tagline "The Diary of a Whimsical Kid" underneath with little dash marks.
- Nav: Home, About, Portfolio, Shop, Workshops, Journal, Contact + search icon + "order slip" bag icon with item count. Active item has a yellow highlighter-swash behind it.
- Polaroid photos with washi tape, slight rotations; doodled icons in soft watercolor bubbles; a "Hello!" sticky note in the corner with the artist doodle.
- Fonts (Google Fonts): a handwritten display font for headings (e.g. "Gochi Hand", "Patrick Hand", or "Caveat Brush" — pick the closest to the mockup), and a clean rounded body font (e.g. "Nunito"). Handwriting ONLY for headings/accents; body text must be very readable on phones.
- Primary button: coral/rose brush-stroke pill ("Explore My Work →").

## The diary concept (through-line)
Every page should feel like a different page of the same diary: washi tape, paper-clip tabs, handwritten dates in corners, notebook-tab filters, doodled arrows and underlines.

## Interactivity (inspired by the owner's reference sites — take the *ideas*, never copy their art or code)
1. **woolab.art/life** — an illustrated room you explore, with clickable objects. → Build a **"Curio's Studio Desk"** interactive illustrated SVG scene on the Home page: easel (→ Paintings), yarn basket (→ Crochet), clay pot (→ Clay & Pottery), scrapbook/collage (→ Mixed Media), open diary (→ Journal), the cat (Easter egg: it meows/stretches/purrs with a little animation + heart pops). Objects wiggle/lift and show a handwritten label on hover/tap.
2. **catcafe.juliaartstudio.com** — cute hand-drawn hero, a "Motion on/off" toggle, numbered step cards ("01 Book a slot…"), "Meet the staff" character cards. → Add a **Motion on/off toggle** in the header (also respect `prefers-reduced-motion`), use numbered illustrated step cards for the Commission process, and "meet the mediums" cards.
3. **seeingdouble.beer** — scroll-driven storytelling: pinned sections, background color shifts as you scroll, dot progress nav. → On the **About** page, tell the artist's story as scroll-driven diary chapters: background color softly shifts between the watercolor palette per chapter, side dot-progress nav, elements drift in.
Other micro-interactions: polaroids tilt/straighten on hover; stickers "peel" on hover; vines sway gently; sun mascot blinks; custom cursor (tiny paintbrush) on desktop only; "Add to order slip" makes a sticker fly to the bag icon.

**Performance is a hard requirement:** vanilla JS + CSS animations (or a small lib like GSAP ScrollTrigger only if truly needed), lazy-loaded images, responsive `srcset`/Astro `<Image>`, no heavy frameworks on the client. Everything must work and look good on mobile. Lighthouse performance 90+ on Home.

## Pages
- **Home**: hero ("A Little World of Art, Craft & Curiosity" + subtitle "Paintings, crochet, clay, and all the creative little things in between." + Explore button) with diary/polaroid collage; medium bubbles row (Paintings, Crochet, Clay & Pottery, Mixed Media, Portfolio) connected by a doodled dotted line; Studio Desk interactive scene; Featured Works carousel; "Hello!" sticky note; upcoming workshop teaser; latest journal entries.
- **About**: scroll-story chapters (who I am, how Curio started, my mediums, my studio, fun facts sticky note, "tools I love").
- **Portfolio / Catalog**: all artworks, filterable by medium using notebook-tab filters (+ search). Masonry/polaroid grid. Each artwork has a detail page: gallery of photos, medium, materials, size, year, story behind it, status (available / sold / not for sale / made-to-order), price if for sale, and buttons "Add to order slip" (if for sale) and "Commission something like this" (pre-fills the commission form with this piece as a reference).
- **Shop**: only items for sale, with ₹ price and a "SOLD" rubber-stamp overlay when sold out. Filter by medium.
- **Commissions**: numbered illustrated step cards (1 Tell me your idea → 2 I send a quote & sketch → 3 Pay via UPI QR → 4 I make it & ship it), starting prices per medium ("from ₹…"), turnaround times, FAQ accordion, and the "Make Me Something" request form styled as a cute order slip (name, email, phone/WhatsApp, Instagram handle, medium, size, budget range in ₹, deadline, description, reference image link field).
- **Workshops**: upcoming sessions as "event ticket" cards (title, medium, date/time, venue or online, price ₹, seats, what's included) with a "Reserve a seat" button; past workshops gallery.
- **Journal**: diary-style blog list + post pages (process posts, WIP, behind the scenes).
- **Contact**: "Write me a letter" envelope-styled form, email, Instagram, WhatsApp links.
- 404 page with a doodle ("this page wandered off").

## Ordering (no payment gateway)
The owner has no Razorpay/Stripe/Shopify. Payment happens off-site via her own UPI QR code sent personally.
- **Order slip** (cart) stored in `localStorage`; the bag icon opens a drawer styled as a paper order slip listing items + ₹ total.
- "Send my order" lets the customer choose: **Email** (opens `mailto:` with a nicely formatted subject + body listing items, prices, total and their details), **WhatsApp** (`wa.me` link with prefilled text), or **Instagram DM** (copies the order text to the clipboard and opens the Instagram profile, with a "copied!" toast).
- Commission, workshop and contact forms work the same way (compose email/WhatsApp message). Structure the form code so a free form service (Web3Forms/Formspree) can be switched on later with just an access key in config.
- After sending, show a thank-you note: "I'll reply with a quote and my UPI QR code for payment ♡".
- All contact details (business email, WhatsApp number, Instagram handle) live in ONE settings file and are placeholders for now (e.g. `hello@curio-placeholder.in`).

## Owner-editable content (critical)
- Use **Astro** (static site) with content collections in Markdown/JSON: `artworks`, `shop` (or a `forSale` flag on artworks — prefer one collection with flags), `workshops`, `journal`, plus `settings` (contact details, starting prices, FAQ, hello-note text).
- Set up **Decap CMS** at `/admin` (config in `public/admin/config.yml`) mapped to those collections with friendly field labels and image upload, so once hosted on Netlify (free, with a GitHub repo) she can add content through a web dashboard. Don't do any account setup/deploy — just make it ready, and write `HOW-TO-UPDATE.md` in plain, non-technical language explaining: how to run it locally, how to add an artwork by copying a file, and the future Netlify + Decap steps.
- Images go in `src/assets/` or `public/images/` (choose what works with Decap) organized by medium. Use tasteful placeholder images for now (generated soft watercolor-blob SVG placeholders labeled with the medium — do NOT hotlink stock photos). Seed ~12 sample artworks across mediums, 4 shop items, 2 upcoming + 2 past workshops, 3 journal posts, with clearly fake sample text the owner will replace.

## Illustrations
Draw original SVG doodles in a consistent hand-drawn style (wobbly strokes, soft watercolor fills): sun mascot, cat, vines, stars, medium icons (palette, yarn ball with hook, clay pot, sprout/mixed media, portfolio folder), washi tape, paper clip, envelope, the Studio Desk scene objects. For the **artist character (girl with curly hair hugging her cheeks)** make a simple placeholder doodle and make it trivially swappable (one file) — the owner may draw her own. Keep all illustrations in `src/assets/doodles/`.

## Accessibility & quality
Semantic HTML, alt text, keyboard-usable interactive scene and drawers, visible focus, good contrast for body text, mobile nav (cute hamburger that opens like a diary page). SEO meta + Open Graph per page. No console errors.

## Deliverable / done means
- Project lives in this folder; `npm install && npm run dev` works; `npm run build` passes.
- All pages above implemented with the sample content, order slip working end to end (email/WhatsApp/Instagram compose), motion toggle working, Studio Desk interactive.
- `HOW-TO-UPDATE.md` written.
- Check every page in a browser at desktop and mobile widths and fix layout issues before reporting back.
