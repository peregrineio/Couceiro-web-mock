import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { PracticeAreasSection } from "@/components/home/practice-areas-section";
import { WhyUs } from "@/components/home/why-us";
import { AttorneysPreview } from "@/components/home/attorneys-preview";
import { Testimonials } from "@/components/home/testimonials";
import { ContactSection } from "@/components/home/contact-section";
import { AbogadosLicenciadosBadge } from "@/components/home/abogados-licenciados-badge";

const HOME_COPY = {
  en: {
    title: "Trusted Immigration Attorneys",
    description:
      "Immigration lawyers in Brownsville, Houston, Los Angeles, and Monterrey. Free consultation. 4 languages. Licensed in TX, NY, CA, Spain, and Mexico.",
  },
  es: {
    title: "Abogados de Inmigración de Confianza",
    description:
      "Abogados de inmigración en Brownsville, Houston, Los Ángeles y Monterrey. Consulta gratis. 4 idiomas. Licenciados en TX, NY, CA, España y México.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = HOME_COPY[lang];
  return buildPageMetadata({
    title: t.title,
    description: t.description,
    path: "/",
    lang,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  return (
    <>
      <Hero locale={lang} />
      <TrustBar locale={lang} />
      {lang === "es" ? <AbogadosLicenciadosBadge /> : null}
      <PracticeAreasSection locale={lang} />
      <WhyUs locale={lang} />
      <AttorneysPreview locale={lang} />
      <Testimonials locale={lang} />
      <ContactSection locale={lang} />
    </>
  );
}
