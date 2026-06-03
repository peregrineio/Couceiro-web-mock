import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  OFFICE_CONTENT,
  getOfficeLabel,
} from "@/content/offices";
import { isLocale, type Locale, localizedPath } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaBand } from "@/components/shared/cta-band";

const COPY = {
  en: {
    eyebrow: "Our Offices",
    title: "Four offices,",
    accent: "two countries.",
    subtitle:
      "Brownsville, Houston, Los Angeles, and Monterrey. Same firm, same standards — wherever your case sits.",
    view: "Visit office page",
  },
  es: {
    eyebrow: "Nuestras Oficinas",
    title: "Cuatro oficinas,",
    accent: "dos países.",
    subtitle:
      "Brownsville, Houston, Los Ángeles y Monterrey. Mismo despacho, mismos estándares — donde sea que esté su caso.",
    view: "Ver oficina",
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

export default async function OfficesIndex({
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
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {OFFICE_CONTENT.map((o) => {
            const label = getOfficeLabel(o, lang);
            return (
              <li key={o.slug}>
                <Link
                  href={localizedPath(lang, `/offices/${o.slug}`)}
                  className="group block overflow-hidden rounded-2xl border border-navy/10 bg-white transition-shadow hover:shadow-[0_24px_48px_-24px_rgba(13,27,62,0.18)]"
                >
                  <div className="relative h-40 bg-[linear-gradient(135deg,#1F1714_0%,#0F1F6B_55%,#0A1450_100%)]">
                    <div
                      aria-hidden
                      className="absolute inset-0 [background-image:linear-gradient(rgba(246,241,232,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(246,241,232,0.10)_1px,transparent_1px)] [background-size:24px_24px]"
                    />
                    <div className="absolute left-6 bottom-5 flex items-end gap-3">
                      <MapPin className="h-5 w-5 text-gold" />
                      <p className="font-display text-2xl text-cream">
                        {o.city}
                        <span className="ml-2 text-sm tracking-[0.18em] text-gold/80">
                          {o.country ? o.country.toUpperCase() : o.state}
                        </span>
                      </p>
                    </div>
                    {label ? (
                      <span className="absolute right-5 top-5 rounded-full bg-gold/90 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-navy">
                        {label}
                      </span>
                    ) : null}
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-sm text-text-gray leading-relaxed">
                      {o.address}
                      {o.zip ? `, ${o.state} ${o.zip}` : ""}
                    </p>
                    <p className="text-xs uppercase tracking-[0.28em] text-text-gray">
                      {o.phone ?? "—"}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.28em] font-medium text-navy group-hover:text-gold">
                      {t.view}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </SectionWrapper>

      <CtaBand locale={lang} />
    </>
  );
}
