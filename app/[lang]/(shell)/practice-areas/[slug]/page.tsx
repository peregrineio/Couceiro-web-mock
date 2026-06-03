import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import {
  PRACTICE_AREA_CONTENT,
  getPracticeAreaBySlug,
} from "@/content/practice-areas";
import { PracticeAreaTemplate } from "@/components/practice-areas/practice-area-template";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  for (const lang of ["en", "es"]) {
    for (const a of PRACTICE_AREA_CONTENT) {
      params.push({ lang, slug: a.slug });
    }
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
  const area = getPracticeAreaBySlug(slug);
  if (!area) return {};
  const c = lang === "es" ? area.es : area.en;
  return { title: c.title, description: c.summary };
}

export default async function PracticeAreaDetail({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const area = getPracticeAreaBySlug(slug);
  if (!area) notFound();
  return <PracticeAreaTemplate area={area} locale={lang as Locale} />;
}
