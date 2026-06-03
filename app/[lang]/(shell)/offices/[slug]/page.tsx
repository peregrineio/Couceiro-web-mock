import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { OFFICE_CONTENT, getOfficeBySlug } from "@/content/offices";
import { OfficeTemplate } from "@/components/offices/office-template";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ lang: string; slug: string }> = [];
  for (const lang of ["en", "es"]) {
    for (const o of OFFICE_CONTENT) params.push({ lang, slug: o.slug });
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
  const office = getOfficeBySlug(slug);
  if (!office) return {};
  return {
    title: `${office.city} Office`,
    description: `${office.city}${office.country ? `, ${office.country}` : `, ${office.state}`}: ${office.address}`,
  };
}

export default async function OfficeDetail({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const office = getOfficeBySlug(slug);
  if (!office) notFound();
  return <OfficeTemplate office={office} locale={lang as Locale} />;
}
