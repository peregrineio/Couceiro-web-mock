import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog-posts";
import { BlogPostTemplate } from "@/components/blog/blog-post-template";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  for (const lang of ["en", "es"]) {
    for (const p of BLOG_POSTS) params.push({ lang, slug: p.slug });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const post = getPostBySlug(slug);
  if (!post) return {};
  const c = lang === "es" ? post.es : post.en;
  return { title: c.title, description: c.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return <BlogPostTemplate post={post} locale={lang as Locale} />;
}
