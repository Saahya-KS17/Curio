import { getCollection } from 'astro:content';
import { mediumNames } from '../lib/site';

export async function GET() {
  const [art, ws] = await Promise.all([getCollection('artworks'), getCollection('workshops')]);
  const rows = [
    ...art.map((a) => ({ title: a.data.title, kind: mediumNames[a.data.medium], url: `/work/${a.id}/`, text: `${a.data.title} ${a.data.blurb} ${a.data.materials} ${mediumNames[a.data.medium]}`.toLowerCase() })),
    ...ws.map((w) => ({ title: w.data.title, kind: 'Workshop', url: '/workshops/', text: `${w.data.title} ${mediumNames[w.data.medium]} workshop`.toLowerCase() })),
  ];
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
