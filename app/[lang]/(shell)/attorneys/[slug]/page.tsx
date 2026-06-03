import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import {
  ATTORNEY_CONTENT,
  getAttorneyBySlug,
  getAttorneyTitle,
} from "@/content/attorneys";
import { AttorneyBioTemplate } from "@/components/attorneys/attorney-bio-template";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  for (const lang of ["en", "es"]) {
    for (const a of ATTORNEY_CONTENT) params.push({ lang, slug: a.slug });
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
  const attorney = getAttorneyBySlug(slug);
  if (!attorney) return {};
  return {
    title: `${attorney.name} — ${getAttorneyTitle(attorney, lang as Locale)}`,
    description: `${attorney.name}, ${getAttorneyTitle(attorney, lang as Locale)}, Pacheco Couceiro Law Firm.`,
  };
}

export default async function AttorneyDetail({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const attorney = getAttorneyBySlug(slug);
  if (!attorney) notFound();
  return <AttorneyBioTemplate attorney={attorney} locale={lang as Locale} />;
}
