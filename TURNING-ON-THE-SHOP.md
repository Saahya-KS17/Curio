# Turning on the shop (and workshops) later

Right now Curio is a **catalog**: people look, then message you. Selling is switched off, and all the selling code is kept aside so it never reaches the live website. When you're ready, it takes a few minutes.

## Where the switch is
`src/config/features.ts`:

```ts
export const features = {
  shop: false,                                   // ← the shop switch lives here, in code
  workshops: settings.showWorkshops === true,    // ← workshops are switched in the editor (Site settings → Show Workshops on my website)
};
```

Change the shop's `false` to `true`, save, then publish (or run `npm run build`). That's the whole switch. It works through a small alias in `astro.config.mjs`; you don't need to touch that file.

## What `shop: true` turns on
- A **price** and an **Add to order slip** button on every artwork that has a price and "Available to buy" ticked (in the editor's *Selling* box).
- A floating **order slip** button (bottom right) with the slip drawer. Visitors fill in their name and contact and choose WhatsApp, Instagram DM or email; the slip is typed out in the message. Nothing is stored on the website, the slip lives in the visitor's browser.
- The message says you'll reply with a quote and your UPI QR code, so you still take payment by hand.

Code: `src/features/shop/` (`ShopUI.astro`, `OrderSlip.astro`, `FabSlip.astro`, `BuyBlock.astro`, `shop.js`, `shop.css`).

## Workshops
Workshops no longer need code: switch them on in the editor under Site settings → **Show Workshops on my website** (see HOW-TO-UPDATE.md). The shop and workshops are independent. Workshop pages use WhatsApp, not the order slip.

## Checklist after flipping a switch
1. Run `npm run build`; it must finish without errors.
2. Open an artwork that has a price: price and button show; one without a price shows neither.
3. Add something to the slip, open the drawer, press WhatsApp and check the message reads well. Try it on a phone.
4. Delete the sample prices if they aren't real, and replace the sample workshops.
5. Check the redirects in `public/_redirects`: `/shop` currently sends visitors to `/work/`.
6. Update your wording about payment and delivery (the order slip says "UPI QR").

## Later: a real payment gateway (Razorpay)
This is a separate step, not part of the switch. The site is a static website, so taking card/UPI payments online needs a small server piece: for example Razorpay Payment Links or Checkout with a Netlify Function that creates the order and checks the payment. Plan for: a Razorpay account (business verification), a Netlify Function that holds the secret key (never in the website code), a shipping/returns page, and an order confirmation email. Ask a developer to build this as its own task.

## Turning it off again
Set the flag back to `false`. The prices stay saved in your artwork files; they just stop showing.
