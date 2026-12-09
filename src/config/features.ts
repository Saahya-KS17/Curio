import settings from '../data/settings.json';

/**
 * Feature switches.
 *  - workshops: controlled by the owner in the web editor: Site settings → "Show Workshops on my website".
 *  - shop: stays here in code (off). See TURNING-ON-THE-SHOP.md.
 * While a flag is false, none of that feature's code ends up in the built website.
 */
export const features = {
  shop: false,
  workshops: settings.showWorkshops === true,
};
