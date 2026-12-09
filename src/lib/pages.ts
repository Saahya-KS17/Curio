import { getEntry, render } from 'astro:content';

/** Editable page copy: one file per page in src/content/pages/. Returns { d: fields, Content: the markdown text (if any) }. */
export async function getPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing page copy: src/content/pages/${id}.md`);
  const { Content } = await render(entry);
  return { d: entry.data as Record<string, any>, Content, hasBody: !!entry.body?.trim() };
}
