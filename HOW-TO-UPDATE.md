# How to update your website

**The whole routine: double-click → edit → Save → see the change.**

## The daily routine
1. Double-click **`Edit my website.bat`** in this folder. (The first time it installs things; that takes a minute or two. Two black windows open and stay open: that's normal, they are the engine.)
2. Your browser opens the editor at <http://localhost:4321/admin/>. Press **Login** if you see it.
3. Choose what to edit from the list on the left (see below), change it, then press **Publish → Publish now**. That is "Save".
4. Look at your website at <http://localhost:4321/>. The change is already there. (To only look at the site, double-click **`Preview my website.bat`**.)
5. When you're finished, close the two black windows.
6. Happy with it? Double-click **`Publish my website.bat`** to put it online.

Everything you save is stored as files in this folder, right on your computer. To put it on the live website, double-click **`Publish my website.bat`** (see *Putting your changes online* below).

## What you can edit
- **Artworks**: add a piece (title, category, photos with a short description of each, optional description, year, size, materials). Tick *Show on the Home page?* to feature it. A collapsed *Selling (not live yet)* box holds price and availability for later.
- **Categories (mediums)**: Paintings, Crochet… Add a new one (e.g. Embroidery) and it shows up in the filters, on the Home page and in the artwork list. No code.
- **Page wording**: every sentence on the pages: Home, About (your whole story, with bold/italic/links), Work, Contact, Workshops, and the "page not found" page. Each page also has a *Browser tab / Google title* and *Google description*.
- **Workshops**: add workshops any time (name, date, time, place, optional price, what's included). They show on the website only when you switch Workshops on.
- **Site settings**: your Instagram handle, WhatsApp community link and number, email (see *How people reach you* below), other social links, the words on the contact buttons, menu names, footer words, the short about, and the **Show Workshops on my website** switch.

## Switching Workshops on
Site settings → turn on **Show Workshops on my website** → Publish. A Workshops tab appears in the menu and bottom bar (5 tabs), a Workshops section appears on the Home page, and the `/workshops/` page exists. With no upcoming workshops it says "Workshops coming soon" (you can edit that wording under *Page wording → Workshops page and Home section*) with an "Ask about workshops" button. Until you add WhatsApp, that button opens your Instagram DMs; once you add your WhatsApp community link, it becomes a green "Join my WhatsApp community" button. Turn the switch off and every trace of Workshops disappears again. Prices on workshops are optional: leave the box empty and no price shows.

## How people reach you
| What they want | Where it goes | Shows on the website |
|---|---|---|
| Ask about a piece, commissions, say hi | **Instagram DM** (@curio.whimsylog) | Everywhere: the main button |
| Workshops | **WhatsApp** community (or business number) | Only on Workshops spots, the Contact page and the footer |
| Brands, cafés, collaborations | **Email** | Contact page, About, Home, and a small "Brand or café?" link on each artwork |

**WhatsApp and email are hidden until you fill them in.** Nothing breaks while they're empty.

### Adding your business WhatsApp and email (when you get the new SIM)
Do this once. It takes about 5 minutes.

**1. Make the WhatsApp community link** (on your phone, in WhatsApp Business):
- Communities tab → **New community** → name it (e.g. *Curio Workshops*) → create.
- Open the community → **Invite members** → **Copy link**. It looks like `https://chat.whatsapp.com/AbC123xyz`.
- Send that link to yourself (e.g. email it to yourself) so you can paste it on the computer.

**2. Put everything in the website:**
1. Double-click **`Edit my website.bat`**.
2. Click **Site settings → Contact, menu & switches**.
3. Open **Contact details** and fill in:
   - **WhatsApp community invite link**: paste the `https://chat.whatsapp.com/...` link.
   - **WhatsApp business number**: country code + number, digits only. India is 91, so `98765 43210` becomes `919876543210`. No `+`, no spaces. (Optional if you added the community link. The community link wins.)
   - **Email**: your new email, e.g. `hello@yourdomain.com`.
4. Press **Publish → Publish now**.
5. Check: open <http://localhost:4321/contact/>. You'll see a green **Workshops** box and an **Email** box under the Instagram one. Tap each to test it.

That's all. To hide one again later, empty its box and Publish.

**Tip:** the words on the buttons ("Join my WhatsApp community", "Email me") are under *Contact button words* on the same screen, and the box headings and text on the Contact page are under *Page wording → Contact page*.

## Download your portfolio (PDF)
A ready-to-send PDF of your work for cafés and brands. **Only you can use it:** it works on your computer only. On the live website, `/work/print/` just goes to the Work page, so visitors never see it.

1. Double-click **`Preview my website.bat`** (or `Edit my website.bat`), then open <http://localhost:4321/work/print/>. Bookmark it.
2. On the left, **tick the pieces** you want and use **↑ ↓** to change their order. **All / None / Reset** help too. The pages on the right change as you go.
3. Optional: **click the text on the cover** to change it just for this one download (for example, add the café's name).
4. Press **Save as PDF**. In the print window, set the printer to **Save as PDF**, then save.

Your choices are remembered on that computer for next time. **Reset** goes back to your defaults.

**Changing the defaults** (in the editor):
- Each artwork has a **Put in my portfolio PDF?** tick box. Ticked pieces are chosen automatically. If none are ticked, your *Show on the Home page* pieces are used.
- *Page wording → Portfolio PDF (download page)*: the cover text, headings, the "What I can make for you" list, the contact text, and whether artwork descriptions are shown.

## Add an artwork
1. Editor → **Artworks → New Artwork**.
2. Title, Category, then **Photos → Add**: upload a photo and describe it in a few words (for people using screen readers, e.g. "Blue teapot with a wobbly spout"). The first photo is the cover; add process or finished shots too with a label.
3. Optional: description, year, size, materials, *Show on the Home page?*.
4. Publish. It appears on the Work page with an "Ask about this piece" button that opens your Instagram DMs. The piece's name and link are copied for the visitor, so they just paste it in the chat.

## Add a new category
Editor → **Categories (mediums) → New Category**: name, a little picture (or upload your own), optional short description, and an *Order* number (small numbers first). Publish.

## Where each drawing lives (cat)
Files in `src/assets/doodles/cat/` (`CatBase.astro` is the master; `Waving.astro`, `Painting.astro`… are poses). The approved look is `design-samples/cat-approved.html`. Filters (`crayon`, `grain`, `soft`) are defined once in `src/layouts/Base.astro`. To use your own picture for a pose, replace the pose file with an `<img>` of a transparent PNG (about 800 × 720 px).

## Fonts
Everything small uses Nunito (rounded, easy to read, 16px and up). The handwritten font (`--display` in `src/styles/global.css`) is only for big headings and the logo.

## Selling (later)
See `TURNING-ON-THE-SHOP.md`.

---

## If the launcher doesn't work
- **"Node.js is not installed"**: install the LTS version from nodejs.org, then double-click again.
- **The editor page is blank or says it can't load**: it needs an internet connection to load the editor itself. Check the connection and refresh.
- **"Failed to load config" or login problems**: make sure the black window titled *Curio editor service* is still open.
- **Port already in use**: close all black windows from before and double-click again.
- **An error after you added something**: a required box is probably empty (every photo needs its description; every artwork needs a title and category).

---

## Putting your changes online (Vercel)

Your website lives in three places:
- **This folder** on your computer: where you edit.
- **GitHub** (github.com/Saahya-KS17/Curio): the online copy of this folder.
- **Vercel**: takes the GitHub copy and shows it as the live website. It updates by itself whenever GitHub changes.

**The routine:**
1. Double-click **`Edit my website.bat`**, make your changes, press **Publish → Publish now** in the editor. (This only changes your computer.)
2. Check it at <http://localhost:4321/>.
3. Double-click **`Publish my website.bat`**. It checks nothing is broken, then sends your changes to GitHub. About a minute later, the live website shows them.

The first time, a GitHub sign-in window may appear. Sign in once and Windows remembers it.

The editor (`/admin`) only works on your computer. On the live website `/admin` just goes to the Home page, so nobody else can even see an editor.

### Your own domain (later)
When you buy one: Vercel → your project → **Settings → Domains → Add**, and follow the steps it shows for your domain seller. Then change `site:` in `astro.config.mjs` to your address (it helps Google and link previews) and publish.

### Old links
`vercel.json` sends old addresses (/studio, /shop, /commissions, /portfolio, /journal) to the closest page and adds the security settings. (`public/_headers` and `public/_redirects` do the same if you ever move to Netlify.)

---

## If something looks broken
- **A new category doesn't show up**: check the file is in `src/content/mediums/` and has a `name`.
- **WhatsApp button doesn't appear**: the community link must start with `https://chat.whatsapp.com/` (copy it from WhatsApp, don't type it). A number needs the country code and at least 10 digits.
- **Email button doesn't appear**: check the email has no spaces and looks like `name@something.com`.
- **Instagram button opens the wrong account**: the handle in Site settings must be just the name, without @ or the link (e.g. `curio.whimsylog`).
