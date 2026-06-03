import { Mail, Phone, ShieldCheck } from "lucide-react";
import { FIRM } from "@/lib/constants";
import {
  ATTORNEY_CONTENT,
  type AttorneyContent,
  getAttorneyTitle,
} from "@/content/attorneys";
import { type Locale, localizedPath } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { SectionLabel } from "@/components/ui/section-label";
import { AttorneyHeadshot } from "./attorney-headshot";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { attorneyJsonLd, SITE_URL } from "@/lib/seo";

type Props = {
  attorney: AttorneyContent;
  locale: Locale;
};

const COPY = {
  en: {
    eyebrow: "Attorney Profile",
    badge: "Licensed Attorney",
    focus: "Practice focused on",
    bio: "Biography",
    education: "Education",
    memberships: "Professional memberships",
    bars: "Bar admissions",
    languages: "Languages",
    contact: "Contact",
    scheduleWith: (name: string) => `Schedule a consultation with ${name}`,
    callNow: `Call ${FIRM.phone}`,
    other: "Other attorneys",
  },
  es: {
    eyebrow: "Perfil del Abogado",
    badge: "Abogado Licenciado",
    focus: "Práctica enfocada en",
    bio: "Biografía",
    education: "Educación",
    memberships: "Membresías profesionales",
    bars: "Admisiones",
    languages: "Idiomas",
    contact: "Contacto",
    scheduleWith: (name: string) => `Agendar consulta con ${name}`,
    callNow: `Llamar ${FIRM.phone}`,
    other: "Otros abogados",
  },
} as const;

export function AttorneyBioTemplate({ attorney, locale }: Props) {
  const t = COPY[locale];
  const title = getAttorneyTitle(attorney, locale);
  const focus = locale === "es" ? attorney.focus_es : attorney.focus_en;
  const bio = locale === "es" ? attorney.bio_es : attorney.bio_en;
  const education =
    locale === "es" ? attorney.education_es : attorney.education_en;
  const memberships =
    locale === "es" ? attorney.memberships_es : attorney.memberships_en;
  const others = ATTORNEY_CONTENT.filter((a) => a.slug !== attorney.slug);

  const profileUrl = `${SITE_URL}${localizedPath(locale, `/attorneys/${attorney.slug}`)}`;

  return (
    <>
      <JsonLd
        id={`attorney-${attorney.slug}-ld`}
        data={attorneyJsonLd({
          name: attorney.name,
          title,
          bars: attorney.bars,
          languages: attorney.languages,
          email: attorney.email,
          url: profileUrl,
        })}
      />
      <PageHero
        eyebrow={t.eyebrow}
        title={attorney.name}
        subtitle={title}
        size="sm"
      />
      <SectionWrapper bg="cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <AttorneyHeadshot initials={attorney.initials} src={attorney.image} alt={attorney.name} size="lg" />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-navy">
                <ShieldCheck className="h-3 w-3" /> {t.badge}
              </span>
              {attorney.badges?.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center rounded-full border border-navy/15 bg-white px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-navy/70"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <article className="lg:col-span-5 space-y-10">
            <section className="space-y-4">
              <SectionLabel variant="light">{t.bio}</SectionLabel>
              {bio.map((p) => (
                <p
                  key={p}
                  className="text-text-gray leading-relaxed text-base lg:text-lg"
                >
                  {p}
                </p>
              ))}
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl text-navy">{t.focus}:</h2>
              <ul className="space-y-2">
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

            <section className="space-y-3">
              <h2 className="font-display text-2xl text-navy">{t.education}</h2>
              <ul className="space-y-1.5 text-sm text-text-gray">
                {education.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl text-navy">
                {t.memberships}
              </h2>
              <ul className="space-y-1.5 text-sm text-text-gray">
                {memberships.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
          </article>

          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 border-t-4 border-t-gold space-y-4">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.bars}
              </p>
              <ul className="space-y-1.5 text-sm text-navy/85">
                {attorney.bars.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-navy">
                <ShieldCheck className="h-3 w-3" /> {t.badge}
              </span>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.languages}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {attorney.languages.map((l) => (
                  <li
                    key={l}
                    className="inline-flex items-center rounded-full border border-navy/15 bg-cream px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-navy/70"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-navy text-cream p-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.contact}
              </p>
              <ul className="space-y-2 text-sm">
                {attorney.email ? (
                  <li>
                    <a
                      href={`mailto:${attorney.email}`}
                      className="inline-flex items-center gap-2 text-cream/80 hover:text-gold"
                    >
                      <Mail className="h-3.5 w-3.5" /> {attorney.email}
                    </a>
                  </li>
                ) : null}
                <li>
                  <a
                    href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-2 text-cream/80 hover:text-gold"
                  >
                    <Phone className="h-3.5 w-3.5" /> {FIRM.phone}
                  </a>
                </li>
              </ul>
              <div className="flex flex-col gap-2">
                <GoldButton
                  href={localizedPath(locale, "/contact")}
                  size="md"
                  className="w-full"
                >
                  {t.scheduleWith(attorney.name)}
                </GoldButton>
                <OutlineButton
                  href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
                  size="md"
                  variant="dark"
                  className="w-full"
                >
                  {t.callNow}
                </OutlineButton>
              </div>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.other}
              </p>
              <ul className="space-y-2 text-sm">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={localizedPath(locale, `/attorneys/${o.slug}`)}
                      className="text-navy/85 hover:text-gold"
                    >
                      {o.name} —{" "}
                      <span className="text-text-gray">
                        {getAttorneyTitle(o, locale)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </SectionWrapper>
    </>
  );
}
