import settings from '../data/settings.json';
import { features } from '../config/features';

export const site = settings;

const n = settings.nav;
export const nav = [
  { href: '/', label: n.home, icon: 'home' },
  { href: '/work/', label: n.work, icon: 'work' },
  ...(features.workshops ? [{ href: '/workshops/', label: n.workshops, icon: 'workshops' }] : []),
  { href: '/about/', label: n.about, icon: 'about' },
  { href: '/contact/', label: n.contact, icon: 'mail' },
];

/** Alt text is required in the schema, so every photo has one. */
export const photos = (list: any[] = []) => list.map((p) => ({ src: p.image, alt: p.alt, caption: p.caption ?? '' }));

/** Tiny, safe markdown-ish text: paragraphs split on blank lines. */
export const paragraphs = (s = '') => s.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
