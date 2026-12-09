import { site } from './site';

// How people reach Curio (set in Site settings → Contact):
//   Instagram DM → the main way: questions about a piece, commissions, saying hi
//   WhatsApp     → workshops only (community invite link and/or business number)
//   Email        → brands, cafés & collaborations
// WhatsApp and email stay hidden everywhere until they are filled in.

const c = site.contact as Record<string, string>;
const digits = (v: string) => String(v || '').replace(/\D/g, '');
const handle = String(c.instagram || '').trim().replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/[/?].*$/, '');

export const igHandle = handle;
/** Instagram DM link (opens the chat in the app on phones; the profile on computers). */
export const igDm = `https://ig.me/m/${handle}`;
export const igProfile = `https://www.instagram.com/${handle}/`;

export const waNumber = digits(c.whatsapp);
export const hasWhatsApp = waNumber.length >= 10;
/** WhatsApp chat link with a prefilled message. */
export const waLink = (text = '') => `https://wa.me/${waNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

const community = String(c.whatsappCommunity || '').trim();
export const waCommunity = /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+$/.test(community) ? community : '';

/** Workshops button: the WhatsApp community if set, else the WhatsApp number, else Instagram DM. */
export const workshopContact = (text = '') =>
  waCommunity ? { href: waCommunity, label: site.buttons.whatsappCommunity || 'Join the WhatsApp community', wa: true }
  : hasWhatsApp ? { href: waLink(text), label: '', wa: true }
  : { href: igDm, label: '', wa: false };

export const email = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(String(c.email || '').trim()) ? String(c.email).trim() : '';
export const hasEmail = !!email;
export const mailLink = (subject = '', body = '') => {
  const q = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join('&');
  return `mailto:${email}${q ? '?' + q : ''}`;
};
