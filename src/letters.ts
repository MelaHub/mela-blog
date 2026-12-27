import { getCollection } from 'astro:content';

// Drafts show up with `npm run dev` and are left out of the published site.
export async function getLetters() {
  const letters = await getCollection('letters', ({ data }) => import.meta.env.DEV || !data.draft);
  return letters.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, month: 'short' | 'long') {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month, timeZone: 'UTC' });
}
