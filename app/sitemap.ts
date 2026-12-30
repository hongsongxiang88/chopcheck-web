import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { postsDe } from '@/lib/posts.de';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://duediligences.org';
  const now = new Date();

  const homeAlternates = {
    languages: {
      en: `${base}`,
      de: `${base}/de`,
    },
  };

  const blogIndexAlternates = {
    languages: {
      en: `${base}/blog`,
      de: `${base}/de/blog`,
    },
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: homeAlternates,
    },
    {
      url: `${base}/de`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: homeAlternates,
    },
    {
      url: `${base}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: blogIndexAlternates,
    },
    {
      url: `${base}/de/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: blogIndexAlternates,
    },
  ];

  const enSlugs = new Set(posts.map((p) => p.slug));
  const deSlugs = new Set(postsDe.map((p) => p.slug));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.7,
    ...(deSlugs.has(p.slug)
      ? {
          alternates: {
            languages: {
              en: `${base}/blog/${p.slug}`,
              de: `${base}/de/blog/${p.slug}`,
            },
          },
        }
      : {}),
  }));

  const dePostRoutes: MetadataRoute.Sitemap = postsDe.map((p) => ({
    url: `${base}/de/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.7,
    ...(enSlugs.has(p.slug)
      ? {
          alternates: {
            languages: {
              en: `${base}/blog/${p.slug}`,
              de: `${base}/de/blog/${p.slug}`,
            },
          },
        }
      : {}),
  }));

  return [...staticRoutes, ...postRoutes, ...dePostRoutes];
}