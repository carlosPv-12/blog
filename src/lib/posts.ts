import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../data/site';

export type Post = CollectionEntry<'posts'>;
// Los borradores viven en `borradores/`, que no se sube a GitHub. Se ven solo con `npm run dev`.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export const langOf = (p: Post) => p.id.split('/')[0] as Lang;
export const slugOf = (p: Post) => p.id.split('/').slice(1).join('/');

export async function getPosts(lang: Lang, type?: Post['data']['type']) {
  const all = await getCollection('posts', (p) => showDrafts || !p.data.draft);
  const drafts = showDrafts ? ((await getCollection('borradores')) as unknown as Post[]) : [];
  return [...all, ...drafts]
    .filter((p) => langOf(p) === lang && (!type || p.data.type === type))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));
export const formatDate = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
