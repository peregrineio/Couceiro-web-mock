import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { isLocale, type Locale } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CategoryFilter } from "@/components/blog/category-filter";
import { CtaBand } from "@/components/shared/cta-band";

const COPY = {
  en: {
    eyebrow: "Blog",
    title: "Immigration",
    accent: "law blog.",
    subtitle:
      "Guides, updates, and resources for your immigration journey. Written by the attorneys you would meet at consultation.",
    read: "min read",
  },
  es: {
    eyebrow: "Blog",
    title: "Blog de ley",
    accent: "de inmigración.",
    subtitle:
      "Guías, actualizaciones y recursos para su camino migratorio. Escritos por los abogados que atenderían su consulta.",
    read: "min de lectura",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = COPY[lang];
  return { title: `${t.title} ${t.accent}`, description: t.subtitle };
}

export default async function BlogIndex({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const t = COPY[lang];

  const posts = BLOG_POSTS.slice().sort(
    (a, b) => +new Date(b.date) - +new Date(a.date),
  );

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        subtitle={t.subtitle}
        size="md"
      />

      <SectionWrapper bg="cream">
        <CategoryFilter locale={lang} posts={posts} readWord={t.read} />
      </SectionWrapper>

      <CtaBand locale={lang} />
    </>
  );
}
