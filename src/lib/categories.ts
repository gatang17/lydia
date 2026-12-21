export const categories = [
  {
    slug: 'illustration',
    label: 'Illustration',
    blurb: 'Characters, scenes & digital art',
    color: 'var(--brand)'
  },
  {
    slug: 'apparel-design',
    label: 'Apparel Design',
    blurb: 'Wearable art & t-shirt graphics',
    color: 'var(--accent)'
  },
  {
    slug: 'pattern-design',
    label: 'Pattern Design',
    blurb: 'Color, geometry & repeat patterns',
    color: 'var(--secondary)'
  },
  {
    slug: 'graphic-design',
    label: 'Graphic Design',
    blurb: 'Posters, covers & print design',
    color: 'var(--primary)'
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export const categoryLabel = (slug: string) =>
  categories.find((c) => c.slug === slug)?.label ?? slug;