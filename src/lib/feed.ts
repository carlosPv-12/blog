import rss from '@astrojs/rss';
import { getPosts, slugOf } from './posts';
import { author, t, path, slugs, type Lang } from '../data/site';

export async function feed(lang: Lang, site: URL) {
  const posts = await getPosts(lang);
  return rss({
    title: author,
    description: t[lang].tagline,
    site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: path(lang, slugs[lang][p.data.type], slugOf(p)),
    })),
    customData: `<language>${lang}</language>`,
  });
}
