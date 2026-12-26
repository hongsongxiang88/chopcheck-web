import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { postsDe } from '@/lib/posts.de';
import { posts } from '@/lib/posts';
import HtmlLang from '@/components/HtmlLang';

const BASE_URL = 'https://www.duediligences.org';

export function generateStaticParams() {
  return postsDe.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postsDe.find((p) => p.slug === slug);
  if (!post) return {};

  const hasEnVersion = posts.some((p) => p.slug === slug);

  return {
    title: `${post.title} | ChopCheck`,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `${BASE_URL}/de/blog/${post.slug}`,
      languages: {
        de: `${BASE_URL}/de/blog/${post.slug}`,
        ...(hasEnVersion ? { en: `${BASE_URL}/blog/${post.slug}` } : {}),
      },
    },
  };
}

export default async function DeBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = postsDe.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-paper">
      <HtmlLang lang="de" />
      <Link href="/de" className="text-sm text-chop hover:underline">
        ← Zurück zur Startseite
      </Link>
      <h1 className="mt-6 font-serif text-3xl font-semibold">{post.title}</h1>
      <p className="mt-2 text-sm text-muted">{post.date}</p>
      <article
        className="prose prose-invert mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </main>
  );
}