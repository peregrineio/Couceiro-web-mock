import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import {
  ATTORNEY_CONTENT,
  getAttorneyTitle,
} from "@/content/attorneys";
import { isLocale, type Locale, localizedPath } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaBand } from "@/components/shared/cta-band";
import { AttorneyHeadshot } from "@/components/attorneys/attorney-headshot";

const COPY = {
  en: {
    eyebrow: "Our Attorneys",
    title: "Experienced.",
    accent: "Multilingual. Licensed.",
    subtitle:
      "Four attorneys, five bar admissions, four languages. Every consultation is with a licensed attorney — never a notario.",
    badge: "Licensed Attorney",
    view: "View profile",
    licensedHeading: "Abogados Licenciados",
    licensedBody:
      "All of our attorneys are licensed and authorized to practice immigration law. We are not notarios. We are licensed attorneys.",
    licensedBody2:
      "Todos nuestros abogados están licenciados y autorizados para ejercer la ley de inmigración. No somos notarios. Somos abogados licenciados.",
  },
  es: {
    eyebrow: "Nuestros Abogados",
    title: "Experimentados.",
    accent: "Multilingües. Licenciados.",
    subtitle:
      "Cuatro abogados, cinco admisiones a colegios, cuatro idiomas. Cada consulta es con un abogado licenciado — nunca con un notario.",
    badge: "Abogado Licenciado",
    view: "Ver perfil",
    licensedHeading: "Abogados Licenciados",
    licensedBody:
      "Todos nuestros abogados están licenciados y autorizados para ejercer la ley de inmigración. No somos notarios. Somos abogados licenciados.",
    licensedBody2:
      "All of our attorneys are licensed and authorized to practice immigration law. We are not notarios. We are licensed attorneys.",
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

export default async function AttorneysIndex({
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
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {ATTORNEY_CONTENT.map((a) => (
            <li key={a.slug}>
              <Link
                href={localizedPath(lang, `/attorneys/${a.slug}`)}
                className="group block overflow-hidden rounded-2xl border border-navy/10 bg-white transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(13,27,62,0.18)]"
              >
                <div className="grid grid-cols-[180px_1fr] sm:grid-cols-[220px_1fr] gap-6 p-5 lg:p-7">
                  <AttorneyHeadshot initials={a.initials} src={a.image} alt={a.name} size="md" />
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-navy">
                        <ShieldCheck className="h-3 w-3" /> {t.badge}
                      </span>
                      {a.badges?.map((b) => (
                        <span
                          key={b}
                          className="inline-flex rounded-full border border-navy/15 bg-cream px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-navy/70"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-navy leading-tight">
                        {a.name}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.28em] text-text-gray mt-1">
                        {getAttorneyTitle(a, lang)}
                      </p>
                    </div>
                    <ul className="space-y-1 text-xs text-navy/85">
                      {a.bars.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <ul className="flex flex-wrap gap-1.5">
                      {a.languages.map((l) => (
                        <li
                          key={l}
                          className="inline-flex rounded-full border border-navy/15 bg-cream px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-navy/70"
                        >
                          {l}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.28em] font-medium text-navy group-hover:text-gold">
                      {t.view}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </SectionWrapper>

      <SectionWrapper bg="navy" containerClassName="text-center max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
          {t.licensedHeading}
        </p>
        <p className="mt-4 font-display text-2xl lg:text-3xl text-cream leading-snug">
          {t.licensedBody}
        </p>
        <p className="mt-3 text-sm text-cream/65 leading-relaxed">
          {t.licensedBody2}
        </p>
      </SectionWrapper>

      <CtaBand locale={lang} />
    </>
  );
}
