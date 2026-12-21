import { getCollection, type CollectionEntry } from 'astro:content';

export type Artwork = CollectionEntry<'fineArt'>['data'];

export async function getFineArt() {
  const entries = await getCollection('fineArt');
  const works: Artwork[] = entries
    .filter(entry => !entry.data.draft)
    .sort((a,b) => a.data.order - b.data.order || a.id.localeCompare(b.id))
    .map(entry => entry.data);

  // Borrow art from Work only for the empty local preview, never in production.
  const demo = import.meta.env.DEV && works.length === 0;
  if (demo) {
    const projects = await getCollection('projects');
    for (const id of ['grim', 'ghost-stories', 'cave-fire']) {
      const p = projects.find(entry => entry.id === id)?.data;
      if (p) works.push({
        image: p.cover, alt: p.title, title: p.title, description: p.summary,
        year: p.year, featured: false, order: p.order, draft: true
      });
    }
  }
  return { works, cover: works.find(w => w.featured) ?? works[0], demo };
}
