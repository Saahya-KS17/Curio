import { getCollection } from 'astro:content';
import { getMediums } from './mediums';

/** Artworks, newest first, each paired with its medium. */
export async function getArt() {
  const mediums = await getMediums();
  const byId = Object.fromEntries(mediums.map((m) => [m.id, m]));
  const all = await getCollection('artworks');
  const art = all
    .map((a) => ({ a, m: byId[a.data.medium.id] }))
    .filter((x) => x.m) // an artwork pointing at a medium that doesn't exist is skipped (the build will warn)
    .sort((x, y) => +(y.a.data.date ?? 0) - +(x.a.data.date ?? 0) || x.a.data.title.localeCompare(y.a.data.title));
  // Mediums with no artworks yet are hidden from the Home cards and Work tabs (they reappear as soon as you add a piece).
  const used = new Set(art.map((x) => x.m.id));
  return { mediums: mediums.filter((m) => used.has(m.id)), art };
}
