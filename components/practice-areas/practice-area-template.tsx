import Link from "next/link";
import { AlertTriangle, Lock, ShieldAlert } from "lucide-react";
import { FIRM } from "@/lib/constants";
import { type Locale, localizedPath } from "@/lib/i18n";
import { PRACTICE_AREA_CONTENT, type PracticeAreaContent } from "@/content/practice-areas";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Accordion } from "@/components/ui/accordion";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { AreaIcon } from "@/components/practice-areas/area-icon";
import { CtaBand } from "@/components/shared/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPageJsonLd } from "@/lib/seo";

type Props = {
  area: PracticeAreaContent;
  locale: Locale;
};

const SIDEBAR_COPY = {
  en: {
    related: "Related practice areas",
    cta: "Schedule a consultation",
    ctaSub:
      "Tell us about your situation. First consultation is free and confidential.",
    primary: "Free consultation",
    secondary: `Call ${FIRM.phone}`,
    emergency: "Emergency line",
    emergencyBody:
      "If your situation is urgent, our emergency line is staffed 24/7.",
    confidential: "Confidential",
    confidentialBody:
      "Your case is protected by federal law and our policy. We will never contact anyone without your permission.",
    safeContact: "Reach us safely",
    safeContactBody:
      "Phone, WhatsApp, or in-person at any of our four offices. We will plan a safe communication channel with you.",
    hotlines: "Confidential hotlines",
    informational:
      "For informational purposes only. Contact us to discuss your specific situation.",
    sectionHeadings: {
      whatIs: "What this means",
      audience: "Who this is for",
      approach: "Our approach",
      docs: "Common documents",
      timeline: "Timeline",
      faqs: "Frequently asked questions",
      services: "Services we handle",
    },
  },
  es: {
    related: "Áreas relacionadas",
    cta: "Agendar una consulta",
    ctaSub:
      "Cuéntenos su situación. La primera consulta es gratuita y confidencial.",
    primary: "Consulta gratis",
    secondary: `Llamar ${FIRM.phone}`,
    emergency: "Línea de emergencia",
    emergencyBody:
      "Si su situación es urgente, nuestra línea de emergencia atiende 24/7.",
    confidential: "Confidencial",
    confidentialBody:
      "Su caso está protegido por ley federal y por nuestra política. No contactaremos a nadie sin su permiso.",
    safeContact: "Cómo comunicarse de forma segura",
    safeContactBody:
      "Teléfono, WhatsApp o en persona en cualquiera de nuestras cuatro oficinas. Planeamos un canal seguro con usted.",
    hotlines: "Líneas confidenciales",
    informational:
      "Solo con fines informativos. Contáctenos para hablar de su situación específica.",
    sectionHeadings: {
      whatIs: "Lo que esto significa",
      audience: "Para quién es",
      approach: "Nuestro enfoque",
      docs: "Documentos comunes",
      timeline: "Tiempos",
      faqs: "Preguntas frecuentes",
      services: "Servicios que atendemos",
    },
  },
} as const;

const HOTLINES = [
  { label: "National DV Hotline", number: "1-800-799-7233" },
  { label: "National Human Trafficking Hotline", number: "1-888-373-7888" },
];

function Callout({
  kind,
  body,
  locale,
}: {
  kind: "emergency" | "confidential" | "complexity";
  body: string;
  locale: Locale;
}) {
  if (kind === "emergency") {
    return (
      <div className="my-8 rounded-2xl border-l-4 border-danger bg-danger/5 p-5 lg:p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 text-danger"
            strokeWidth={2}
          />
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] font-medium text-danger">
              {locale === "es" ? "Tiempo crítico" : "Time-sensitive"}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-navy">{body}</p>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "complexity") {
    return (
      <div className="my-8 rounded-2xl border border-warning/40 bg-warning/5 p-5 lg:p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 text-warning"
            strokeWidth={2}
          />
          <p className="text-sm leading-relaxed text-navy">{body}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="my-8 rounded-2xl border-l-4 border-gold bg-cream-dark/40 p-5 lg:p-6">
      <div className="flex items-start gap-3">
        <Lock className="mt-0.5 h-5 w-5 text-gold" strokeWidth={2} />
        <p className="text-sm leading-relaxed text-navy">{body}</p>
      </div>
    </div>
  );
}

export function PracticeAreaTemplate({ area, locale }: Props) {
  const content = locale === "es" ? area.es : area.en;
  const t = SIDEBAR_COPY[locale];
  const related = PRACTICE_AREA_CONTENT.filter((p) => p.slug !== area.slug).slice(
    0,
    4,
  );

  return (
    <>
      <JsonLd data={faqPageJsonLd(content.faqs)} id={`faq-${area.slug}-ld`} />
      <PageHero
        eyebrow={locale === "es" ? "Área de Práctica" : "Practice Area"}
        title={content.title}
        subtitle={content.summary}
        size="md"
      />

      <SectionWrapper bg="cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8 space-y-10">
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-gold">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy">
                  <AreaIcon name={area.icon} size={22} className="text-gold" />
                </span>
                <p className="text-[11px] uppercase tracking-[0.32em]">
                  {content.situation}
                </p>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl text-navy">
                {t.sectionHeadings.whatIs}
              </h2>
              <p className="text-text-gray leading-relaxed text-base lg:text-lg">
                {content.body}
              </p>
            </div>

            {content.callouts ? (
              <Callout
                kind={content.callouts.kind}
                body={content.callouts.body}
                locale={locale}
              />
            ) : null}

            <section className="space-y-5">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.sectionHeadings.services}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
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
            </section>

            <section className="space-y-5">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.sectionHeadings.audience}
              </h2>
              <ul className="space-y-2">
                {content.audience.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-3 text-text-gray text-sm lg:text-base"
                  >
                    <span
                      aria-hidden
                      className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-navy"
                    />
                    {a}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-5">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.sectionHeadings.approach}
              </h2>
              <ol className="space-y-3 counter-reset:approach">
                {content.approach.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 rounded-xl border border-navy/8 bg-white p-4"
                  >
                    <span className="font-display text-lg text-gold w-6 shrink-0">
                      0{i + 1}
                    </span>
                    <span className="text-sm lg:text-base text-navy/85 leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-5">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.sectionHeadings.docs}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {content.documents.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2 text-sm text-text-gray"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gold/70"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-5">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.sectionHeadings.timeline}
              </h2>
              <p className="text-text-gray leading-relaxed text-base">
                {content.timeline}
              </p>
            </section>

            <section className="space-y-5">
              <h2 className="font-display text-2xl lg:text-3xl text-navy">
                {t.sectionHeadings.faqs}
              </h2>
              <Accordion items={content.faqs} variant="light" />
            </section>

            <p className="text-xs leading-relaxed text-text-gray border-t border-navy/10 pt-6">
              {t.informational}
            </p>

            {area.slug === "vawa" ? (
              <section className="rounded-2xl border border-navy/10 bg-white p-5 lg:p-6 space-y-3">
                <h3 className="text-[11px] uppercase tracking-[0.32em] text-gold">
                  {t.hotlines}
                </h3>
                <ul className="space-y-1.5 text-sm text-navy/85">
                  {HOTLINES.map((h) => (
                    <li key={h.number}>
                      <span className="text-text-gray">{h.label}: </span>
                      <a
                        href={`tel:${h.number.replace(/[^0-9+]/g, "")}`}
                        className="text-gold hover:text-gold-light"
                      >
                        {h.number}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="rounded-2xl border border-navy/10 bg-navy text-cream p-6 lg:p-7 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.cta}
              </p>
              <p className="text-sm text-cream/80 leading-relaxed">{t.ctaSub}</p>
              <div className="flex flex-col gap-2.5">
                <GoldButton
                  href={localizedPath(locale, "/contact")}
                  size="md"
                  className="w-full"
                >
                  {t.primary}
                </GoldButton>
                <OutlineButton
                  href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
                  size="md"
                  variant="dark"
                  className="w-full"
                >
                  {t.secondary}
                </OutlineButton>
              </div>
            </div>

            {area.slug === "deportation-defense" ? (
              <div className="rounded-2xl border border-danger/30 bg-danger/5 p-5 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.32em] text-danger">
                  {t.emergency}
                </p>
                <p className="text-sm text-navy leading-relaxed">
                  {t.emergencyBody}
                </p>
                <a
                  href={`tel:${FIRM.phoneEmergency.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-danger hover:text-danger/80"
                >
                  {FIRM.phoneEmergency}
                </a>
              </div>
            ) : null}

            {area.slug === "vawa" || area.slug === "asylum" ? (
              <div className="rounded-2xl border border-gold/40 bg-cream-dark/40 p-5 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                  {area.slug === "vawa" ? t.safeContact : t.confidential}
                </p>
                <p className="text-sm text-navy leading-relaxed">
                  {area.slug === "vawa" ? t.safeContactBody : t.confidentialBody}
                </p>
              </div>
            ) : null}

            <div className="rounded-2xl border border-navy/10 bg-white p-5 lg:p-6 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.related}
              </p>
              <ul className="space-y-2 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={localizedPath(locale, `/practice-areas/${r.slug}`)}
                      className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                    >
                      <AreaIcon name={r.icon} size={14} className="text-gold" />
                      {(locale === "es" ? r.es : r.en).title}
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
