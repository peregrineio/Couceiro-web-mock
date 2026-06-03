import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FIRM } from "@/lib/constants";
import {
  ATTORNEY_CONTENT,
  getAttorneyTitle,
} from "@/content/attorneys";
import {
  type OfficeContent,
  OFFICE_CONTENT,
  getOfficeLabel,
} from "@/content/offices";
import { type Locale, localizedPath } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { CtaBand } from "@/components/shared/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { officeLocalBusinessJsonLd, SITE_URL } from "@/lib/seo";

type Props = {
  office: OfficeContent;
  locale: Locale;
};

const COPY = {
  en: {
    eyebrow: "Office",
    aboutHeading: "About this office",
    focusHeading: "Practice focus from this office",
    attorneysHeading: "Attorneys at this office",
    visitHeading: "What to expect when you visit",
    addressHeading: "Address",
    hoursHeading: "Hours",
    directions: "Get directions",
    schedule: "Schedule a visit",
    call: `Call ${FIRM.phone}`,
    otherOffices: "Other offices",
    mapPlaceholder: "Interactive map will load here",
  },
  es: {
    eyebrow: "Oficina",
    aboutHeading: "Sobre esta oficina",
    focusHeading: "Práctica que se atiende desde aquí",
    attorneysHeading: "Abogados en esta oficina",
    visitHeading: "Qué esperar al visitarnos",
    addressHeading: "Dirección",
    hoursHeading: "Horario",
    directions: "Cómo llegar",
    schedule: "Agendar una visita",
    call: `Llamar ${FIRM.phone}`,
    otherOffices: "Otras oficinas",
    mapPlaceholder: "Aquí se cargará el mapa interactivo",
  },
} as const;

export function OfficeTemplate({ office, locale }: Props) {
  const t = COPY[locale];
  const about = locale === "es" ? office.about_es : office.about_en;
  const focus =
    locale === "es" ? office.practiceFocus_es : office.practiceFocus_en;
  const visit = locale === "es" ? office.visit_es : office.visit_en;
  const hours = locale === "es" ? office.hours_es : office.hours_en;
  const note =
    locale === "es" ? office.complianceNote_es : office.complianceNote_en;
  const label = getOfficeLabel(office, locale);
  const attorneys = office.attorneys
    .map((slug) => ATTORNEY_CONTENT.find((a) => a.slug === slug))
    .filter((a): a is (typeof ATTORNEY_CONTENT)[number] => Boolean(a));
  const otherOffices = OFFICE_CONTENT.filter((o) => o.slug !== office.slug);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    office.mapsQuery,
  )}`;
  const fullAddress = `${office.address}${
    office.zip ? `, ${office.state} ${office.zip}` : office.country ? `, ${office.state}, ${office.country}` : `, ${office.state}`
  }`;

  const officeUrl = `${SITE_URL}${localizedPath(locale, `/offices/${office.slug}`)}`;

  return (
    <>
      <JsonLd
        id={`office-${office.slug}-ld`}
        data={officeLocalBusinessJsonLd({
          city: office.city,
          state: office.state,
          country: office.country,
          address: office.address,
          zip: office.zip,
          phone: office.phone,
          url: officeUrl,
        })}
      />
      <PageHero
        eyebrow={`${t.eyebrow}${label ? ` · ${label}` : ""}`}
        title={`${office.city}${office.country ? `, ${office.country}` : `, ${office.state}`}`}
        subtitle={fullAddress}
        size="sm"
      />

      <SectionWrapper bg="cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-7 space-y-12">
            <section className="space-y-4">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.aboutHeading}
              </h2>
              {about.map((p) => (
                <p
                  key={p}
                  className="text-text-gray leading-relaxed text-base lg:text-lg"
                >
                  {p}
                </p>
              ))}
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.focusHeading}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {focus.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-navy/85"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gold"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            {attorneys.length ? (
              <section className="space-y-4">
                <h2 className="font-display text-2xl lg:text-3xl text-navy">
                  {t.attorneysHeading}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {attorneys.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={localizedPath(locale, `/attorneys/${a.slug}`)}
                        className="block rounded-2xl border border-navy/10 bg-white p-5 hover:border-gold hover:shadow-[0_18px_36px_-24px_rgba(13,27,62,0.18)] transition-all"
                      >
                        <p className="font-display text-lg text-navy">
                          {a.name}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.28em] text-text-gray">
                          {getAttorneyTitle(a, locale)}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="space-y-4">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.visitHeading}
              </h2>
              <ul className="space-y-2 text-sm text-navy/85">
                {visit.map((v) => (
                  <li key={v} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gold"
                    />
                    {v}
                  </li>
                ))}
              </ul>
            </section>

            {note ? (
              <aside className="rounded-2xl border-l-4 border-gold bg-cream-dark/40 p-5 lg:p-6">
                <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                  {locale === "es" ? "Aviso legal" : "Compliance notice"}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy">{note}</p>
              </aside>
            ) : null}
          </article>

          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 lg:p-7 border-t-4 border-t-gold space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                  {t.addressHeading}
                </p>
                <p className="mt-2 font-display text-xl text-navy leading-snug">
                  {office.city}
                  {label ? (
                    <span className="ml-2 text-[10px] uppercase tracking-[0.28em] text-gold">
                      {label}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-text-gray leading-relaxed">
                  {fullAddress}
                </p>
              </div>

              <ul className="space-y-2 text-sm">
                {office.phone ? (
                  <li>
                    <a
                      href={`tel:${office.phone.replace(/[^0-9+]/g, "")}`}
                      className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" /> {office.phone}
                    </a>
                  </li>
                ) : (
                  <li>
                    <a
                      href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
                      className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" /> {FIRM.phone}
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={`mailto:${FIRM.email}`}
                    className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                  >
                    <Mail className="h-3.5 w-3.5 text-gold" /> {FIRM.email}
                  </a>
                </li>
                <li className="text-[11px] uppercase tracking-[0.28em] text-text-gray pt-1">
                  {t.hoursHeading}: {hours}
                </li>
              </ul>

              <div
                aria-label={t.mapPlaceholder}
                className="relative h-44 overflow-hidden rounded-xl border border-navy/10 bg-[linear-gradient(135deg,#1F1714_0%,#0F1F6B_55%,#0A1450_100%)]"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 [background-image:linear-gradient(rgba(246,241,232,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(246,241,232,0.10)_1px,transparent_1px)] [background-size:24px_24px]"
                />
                <div className="absolute inset-0 flex items-center justify-center gap-2 text-cream/80">
                  <MapPin className="h-4 w-4 text-gold" />
                  <span className="text-xs uppercase tracking-[0.32em]">
                    {t.mapPlaceholder}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <OutlineButton
                  href={mapsUrl}
                  external
                  size="md"
                  variant="light"
                  className="w-full"
                >
                  {t.directions}
                </OutlineButton>
                <GoldButton
                  href={`${localizedPath(locale, "/contact")}?office=${office.slug}`}
                  size="md"
                  className="w-full"
                >
                  {t.schedule}
                </GoldButton>
              </div>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.otherOffices}
              </p>
              <ul className="space-y-1.5 text-sm">
                {otherOffices.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={localizedPath(locale, `/offices/${o.slug}`)}
                      className="text-navy/85 hover:text-gold"
                    >
                      {o.city}
                      {o.country ? `, ${o.country}` : `, ${o.state}`}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </SectionWrapper>

      <CtaBand locale={locale} />
    </>
  );
}
