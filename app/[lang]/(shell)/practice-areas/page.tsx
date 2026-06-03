import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { type Locale, localizedPath, isLocale } from "@/lib/i18n";
import { PRACTICE_AREA_CONTENT, getPracticeAreaContent } from "@/content/practice-areas";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { AreaIcon } from "@/components/practice-areas/area-icon";
import { CtaBand } from "@/components/shared/cta-band";
import { cn } from "@/lib/utils";

const COPY = {
  en: {
    eyebrow: "Practice Areas",
    title: "Immigration practice",
    accent: "areas",
    subtitle:
      "Comprehensive immigration legal services for individuals, families, and employers. Eight focused practice areas, one team.",
    scheduleCta: "Schedule consultation",
    learnMore: "Learn more",
    disclaimerHeading: "Informational only",
    disclaimer:
      "The information on this page is for general informational purposes only and does not constitute legal advice. Each immigration case is unique and requires individualized assessment by a licensed attorney. Contact us for a free consultation to discuss your specific situation.",
  },
  es: {
    eyebrow: "Áreas de Práctica",
    title: "Áreas de práctica",
    accent: "migratoria",
    subtitle:
      "Servicios migratorios completos para individuos, familias y empleadores. Ocho áreas de práctica, un solo equipo.",
    scheduleCta: "Agendar consulta",
    learnMore: "Conocer más",
    disclaimerHeading: "Solo informativo",
    disclaimer:
      "La información en esta página es solo para fines informativos generales y no constituye asesoramiento legal. Cada caso de inmigración es único y requiere una evaluación individualizada por un abogado licenciado.",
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
  return {
    title: `${t.title} ${t.accent}`,
    description: t.subtitle,
  };
}

export default async function PracticeAreasIndex({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const t = COPY[lang];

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
        <div className="space-y-16 lg:space-y-24">
          {PRACTICE_AREA_CONTENT.map((area, idx) => {
            const content = getPracticeAreaContent(area, lang);
            const reverse = idx % 2 === 1;
            return (
              <article
                key={area.slug}
                className={cn(
                  "grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start",
                  reverse && "lg:[direction:rtl] lg:text-left",
                )}
              >
                <div
                  className={cn(
                    "lg:col-span-4 lg:[direction:ltr]",
                    "flex flex-col gap-5",
                  )}
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-gold">
                    <AreaIcon name={area.icon} size={28} />
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.32em] text-text-gray">
                    0{idx + 1}
                  </span>
                  <p className="font-display italic text-gold text-base lg:text-lg">
                    {content.situation}
                  </p>
                </div>

                <div
                  className={cn(
                    "lg:col-span-8 lg:[direction:ltr]",
                    "flex flex-col gap-6",
                  )}
                >
                  <h2 className="font-display text-3xl lg:text-4xl text-navy leading-tight">
                    {content.title}
                  </h2>
                  <p className="text-text-gray text-base lg:text-lg leading-relaxed">
                    {content.summary}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-2">
                    {content.services.map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-2 text-sm text-navy/85"
                      >
                        <span
                          aria-hidden
                          className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gold"
                        />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-3">
                    <GoldButton
                      href={localizedPath(lang, "/contact")}
                      size="sm"
                    >
                      {t.scheduleCta}
                    </GoldButton>
                    <Link
                      href={localizedPath(lang, `/practice-areas/${area.slug}`)}
                      className="group inline-flex items-center gap-1.5 text-sm uppercase tracking-[0.28em] font-medium text-navy hover:text-gold"
                    >
                      {t.learnMore}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="mt-20 rounded-2xl border border-navy/10 bg-white p-6 lg:p-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
            {t.disclaimerHeading}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-text-gray">
            {t.disclaimer}
          </p>
        </aside>
      </SectionWrapper>

      <CtaBand locale={lang} />
    </>
  );
}
