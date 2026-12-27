import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET() {
  const articles = await getCollection('articles');
  const sorted = articles.sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt));

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: SITE.domain,
    items: sorted.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/articles/${post.id.replace(/\.mdx?$/, '')}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
