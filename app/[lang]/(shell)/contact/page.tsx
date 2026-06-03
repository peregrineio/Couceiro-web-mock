import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { FIRM } from "@/lib/constants";
import { OFFICE_CONTENT, getOfficeLabel } from "@/content/offices";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { FullConsultationForm } from "@/components/forms/full-consultation-form";

const COPY = {
  en: {
    eyebrow: "Contact",
    title: "Contact",
    accent: "us.",
    subtitle:
      "Schedule your free consultation today. We will listen, ask the right questions, and tell you whether we are the right fit for your case.",
    contactTitle: "Reach us directly",
    officesTitle: "Our offices",
    emergencyHeading: "Emergency line",
    emergencyBody:
      "If your situation is time-sensitive (detention, scheduled hearing, port-of-entry issue), call our 24/7 emergency line.",
    hoursLabel: "Hours",
  },
  es: {
    eyebrow: "Contacto",
    title: "Contáctenos",
    accent: ".",
    subtitle:
      "Agende su consulta gratis hoy. Escucharemos, haremos las preguntas correctas y le diremos si somos el despacho indicado para su caso.",
    contactTitle: "Contáctenos directamente",
    officesTitle: "Nuestras oficinas",
    emergencyHeading: "Línea de emergencia",
    emergencyBody:
      "Si su situación es urgente (detención, audiencia programada, problema en puerto de entrada), llame a nuestra línea de emergencia 24/7.",
    hoursLabel: "Horario",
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
  return { title: `${t.title}${t.accent}`, description: t.subtitle };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const t = COPY[lang];
  const dict = getDictionary(lang);

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent === "." ? undefined : t.accent}
        subtitle={t.subtitle}
        size="sm"
      />

      <SectionWrapper bg="cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <FullConsultationForm locale={lang} dict={dict} />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 lg:p-7 space-y-4 border-t-4 border-t-gold">
              <h3 className="font-display text-2xl text-navy">
                {t.contactTitle}
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-2 text-gold hover:text-gold-light"
                  >
                    <Phone className="h-4 w-4" /> {FIRM.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${FIRM.phoneSecondary.replace(/[^0-9+]/g, "")}`}
                    className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                  >
                    <Phone className="h-4 w-4 text-gold" /> {FIRM.phoneSecondary}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${FIRM.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" /> +1 956-518-1818
                    (WhatsApp)
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${FIRM.email}`}
                    className="inline-flex items-center gap-2 text-navy/85 hover:text-gold"
                  >
                    <Mail className="h-4 w-4 text-gold" /> {FIRM.email}
                  </a>
                </li>
                <li className="text-[11px] uppercase tracking-[0.28em] text-text-gray pt-1">
                  {t.hoursLabel}: {FIRM.hours}
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-danger/30 bg-danger/5 p-5 lg:p-6 space-y-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-danger" />
                <p className="text-[11px] uppercase tracking-[0.32em] text-danger">
                  {t.emergencyHeading}
                </p>
              </div>
              <p className="text-sm text-navy leading-relaxed">
                {t.emergencyBody}
              </p>
              <a
                href={`tel:${FIRM.phoneEmergency.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-2 font-display text-xl text-danger hover:text-danger/80"
              >
                {FIRM.phoneEmergency}
              </a>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6 lg:p-7 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.officesTitle}
              </h3>
              <ul className="space-y-4">
                {OFFICE_CONTENT.map((o) => {
                  const label = getOfficeLabel(o, lang);
                  return (
                    <li key={o.slug} className="space-y-1.5">
                      <p className="font-display text-base text-navy flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-gold" />
                        {o.city}
                        {label ? (
                          <span className="text-[10px] uppercase tracking-[0.28em] text-gold">
                            · {label}
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs leading-relaxed text-text-gray">
                        {o.address}
                        {o.zip ? `, ${o.state} ${o.zip}` : o.country ? `, ${o.country}` : `, ${o.state}`}
                      </p>
                      {o.phone ? (
                        <a
                          href={`tel:${o.phone.replace(/[^0-9+]/g, "")}`}
                          className="text-xs text-navy/70 hover:text-gold"
                        >
                          {o.phone}
                        </a>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </SectionWrapper>
    </>
  );
}
