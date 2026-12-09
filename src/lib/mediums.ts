import { getCollection } from 'astro:content';

export type Medium = { id: string; name: string; order: number; icon: string; iconImage?: string; blurb: string };

/** All mediums, in the order set in each medium's file. Everything on the site (filters, Home cards, dropdowns) reads from here. */
export async function getMediums(): Promise<Medium[]> {
  const all = await getCollection('mediums');
  return all.map((m) => ({ id: m.id, ...m.data })).sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}
