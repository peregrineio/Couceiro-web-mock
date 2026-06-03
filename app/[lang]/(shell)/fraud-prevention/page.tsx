import type { Metadata } from "next";
import {
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { ATTORNEY_CONTENT } from "@/content/attorneys";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaBand } from "@/components/shared/cta-band";

const COPY = {
  en: {
    eyebrow: "Consumer Protection",
    title: "Protect yourself from",
    accent: "immigration fraud.",
    subtitle:
      "Notario fraud preys on immigrants who mistake a notary public for a licensed attorney. This page explains the difference, how to verify a real attorney, and how to report fraud.",
    whatIsTitle: "What is notario fraud?",
    whatIsBody:
      "In many Latin American countries, a “notario público” is a highly trained legal professional. In the United States, a “notary public” has no legal authority to provide immigration advice, prepare immigration forms, or represent anyone before USCIS or the immigration courts. Scammers exploit this confusion — and the costs to families can be devastating.",
    warningTitle: "Warning signs",
    warningIntro: "Walk away if anyone:",
    warnings: [
      "Is not a licensed attorney but offers to fill out immigration forms for you",
      "Calls themselves a “notario” or “immigration consultant” for legal work",
      "Guarantees a visa approval or a specific outcome",
      "Demands cash only with no receipts or written engagement",
      "Asks you to leave your original documents with them",
      "Pressures you to sign documents you do not understand",
    ],
    verifyTitle: "How to verify a licensed attorney",
    verifyIntro:
      "Before paying anyone for immigration work, verify the lawyer's bar admission directly with the state bar.",
    verifyLinks: [
      {
        label: "Texas — State Bar of Texas",
        url: "https://www.texasbar.com/AM/Template.cfm?Section=Find_A_Lawyer&template=/Customsource/MemberDirectory/Search_form_client_main.cfm",
      },
      {
        label: "New York — Attorney Online Services",
        url: "https://iapps.courts.state.ny.us/attorneyservices/wicket/page/login",
      },
      {
        label: "California — The State Bar of California",
        url: "https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch",
      },
    ],
    verifyTip:
      "Always ask to see the attorney's bar card or license number, then confirm it on the state bar website.",
    commitmentTitle: "Our commitment — Abogados Licenciados",
    commitmentBody:
      "Every attorney at Pacheco Couceiro is a licensed, bar-admitted lawyer. We do not employ notarios or unlicensed “consultants.” We are not notarios. We are licensed attorneys.",
    reportTitle: "How to report fraud",
    reportLinks: [
      {
        label: "Texas Attorney General — Consumer Protection",
        url: "https://www.texasattorneygeneral.gov/consumer-protection",
      },
      {
        label: "ABA — Stop Notario Fraud",
        url: "https://www.stopnotariofraud.org/",
      },
      {
        label: "Federal Trade Commission — Report Fraud",
        url: "https://reportfraud.ftc.gov/",
      },
    ],
    reportTip:
      "If you are in immediate danger or believe a crime is in progress, call your local police non-emergency line first.",
    resourcesTitle: "Free resources",
    resourcesLinks: [
      {
        label: "USCIS — Avoid Scams",
        url: "https://www.uscis.gov/scams-fraud-and-misconduct/avoid-scams",
      },
      {
        label: "ABA — Public resources for immigration consumers",
        url: "https://www.americanbar.org/groups/public_services/immigration/projects_initiatives/",
      },
    ],
    barLabel: "Bar admission",
  },
  es: {
    eyebrow: "Protección al Consumidor",
    title: "Protéjase del",
    accent: "fraude migratorio.",
    subtitle:
      "El fraude de notarios se aprovecha de quienes confunden a un notary public con un abogado licenciado. Esta página explica la diferencia, cómo verificar a un abogado real y cómo reportar el fraude.",
    whatIsTitle: "¿Qué es el fraude de notarios?",
    whatIsBody:
      "En muchos países de América Latina, un “notario público” es un profesional jurídico altamente capacitado. En Estados Unidos, un “notary public” no tiene autoridad legal para dar asesoría migratoria, preparar formularios migratorios ni representar a nadie ante USCIS ni cortes de inmigración. Los estafadores se aprovechan de esta confusión — y el costo para las familias puede ser devastador.",
    warningTitle: "Señales de alerta",
    warningIntro: "Aléjese si alguien:",
    warnings: [
      "No es abogado licenciado pero se ofrece a llenar sus formularios migratorios",
      "Se hace llamar “notario” o “consultor migratorio” para trabajo legal",
      "Le garantiza la aprobación de una visa o un resultado específico",
      "Le exige efectivo sin recibos ni contrato escrito",
      "Le pide dejar sus documentos originales en su poder",
      "Le presiona para firmar documentos que no entiende",
    ],
    verifyTitle: "Cómo verificar a un abogado licenciado",
    verifyIntro:
      "Antes de pagar a cualquiera por trabajo migratorio, verifique la admisión del abogado directamente con el colegio de abogados estatal.",
    verifyLinks: [
      {
        label: "Texas — State Bar of Texas",
        url: "https://www.texasbar.com/AM/Template.cfm?Section=Find_A_Lawyer&template=/Customsource/MemberDirectory/Search_form_client_main.cfm",
      },
      {
        label: "Nueva York — Attorney Online Services",
        url: "https://iapps.courts.state.ny.us/attorneyservices/wicket/page/login",
      },
      {
        label: "California — The State Bar of California",
        url: "https://apps.calbar.ca.gov/attorney/LicenseeSearch/QuickSearch",
      },
    ],
    verifyTip:
      "Pida siempre ver la tarjeta del colegio de abogados (bar card) y verifique el número en el sitio del colegio.",
    commitmentTitle: "Nuestro compromiso — Abogados Licenciados",
    commitmentBody:
      "Todos los abogados de Pacheco Couceiro están licenciados y autorizados para ejercer. No empleamos notarios ni “consultores” sin licencia. No somos notarios. Somos abogados licenciados.",
    reportTitle: "Cómo reportar fraude",
    reportLinks: [
      {
        label: "Procuraduría de Texas — Protección al Consumidor",
        url: "https://www.texasattorneygeneral.gov/consumer-protection",
      },
      {
        label: "ABA — Stop Notario Fraud",
        url: "https://www.stopnotariofraud.org/",
      },
      {
        label: "Comisión Federal de Comercio (FTC) — Reportar Fraude",
        url: "https://reportfraud.ftc.gov/",
      },
    ],
    reportTip:
      "Si está en peligro inmediato o cree que un delito está en curso, llame primero a la línea no de emergencia de su policía local.",
    resourcesTitle: "Recursos gratuitos",
    resourcesLinks: [
      {
        label: "USCIS — Evitar estafas",
        url: "https://www.uscis.gov/es/estafas-fraude-y-mala-conducta",
      },
      {
        label: "ABA — Recursos públicos para consumidores migratorios",
        url: "https://www.americanbar.org/groups/public_services/immigration/projects_initiatives/",
      },
    ],
    barLabel: "Admisión",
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

export default async function FraudPreventionPage({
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
        <div className="mx-auto max-w-4xl space-y-14">
          <section className="space-y-5">
            <h2 className="font-display text-3xl text-navy">{t.whatIsTitle}</h2>
            <p className="text-text-gray leading-relaxed text-base lg:text-lg">
              {t.whatIsBody}
            </p>
          </section>

          <section className="space-y-5 rounded-2xl border-l-4 border-danger bg-danger/5 p-6 lg:p-7">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 h-5 w-5 text-danger" />
              <div className="space-y-3">
                <h2 className="font-display text-2xl text-navy">
                  {t.warningTitle}
                </h2>
                <p className="text-sm text-navy/85">{t.warningIntro}</p>
                <ul className="space-y-2">
                  {t.warnings.map((w) => (
                    <li
                      key={w}
                      className="flex items-start gap-2 text-sm text-navy/85"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-danger"
                      />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <h2 className="font-display text-3xl text-navy">{t.verifyTitle}</h2>
            <p className="text-text-gray leading-relaxed">{t.verifyIntro}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.verifyLinks.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2.5 rounded-xl border border-navy/10 bg-white p-4 hover:border-gold hover:shadow-[0_18px_36px_-24px_rgba(13,27,62,0.18)] transition-all"
                  >
                    <ExternalLink className="mt-0.5 h-4 w-4 text-gold" />
                    <span className="text-sm text-navy group-hover:text-gold">
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-gray">{t.verifyTip}</p>
          </section>

          <section className="rounded-2xl border-l-4 border-gold bg-gold/[0.08] p-6 lg:p-7 space-y-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 text-gold" />
              <div className="space-y-3">
                <h2 className="font-display text-2xl text-navy">
                  {t.commitmentTitle}
                </h2>
                <p className="text-sm lg:text-base text-navy leading-relaxed">
                  {t.commitmentBody}
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ATTORNEY_CONTENT.map((a) => (
                <li
                  key={a.slug}
                  className="rounded-xl border border-navy/10 bg-white p-4"
                >
                  <p className="font-display text-base text-navy">{a.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold mt-1">
                    {t.barLabel}
                  </p>
                  <ul className="mt-1 space-y-0.5 text-xs text-navy/80">
                    {a.bars.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-5">
            <h2 className="font-display text-3xl text-navy">{t.reportTitle}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.reportLinks.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2.5 rounded-xl border border-navy/10 bg-white p-4 hover:border-gold hover:shadow-[0_18px_36px_-24px_rgba(13,27,62,0.18)] transition-all"
                  >
                    <Stamp className="mt-0.5 h-4 w-4 text-gold" />
                    <span className="text-sm text-navy group-hover:text-gold">
                      {l.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-gray">{t.reportTip}</p>
          </section>

          <section className="space-y-5">
            <h2 className="font-display text-3xl text-navy">
              {t.resourcesTitle}
            </h2>
            <ul className="space-y-2">
              {t.resourcesLinks.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-navy hover:text-gold"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-gold" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </SectionWrapper>

      <CtaBand
        locale={lang}
        title={
          lang === "es"
            ? "¿Necesita ayuda migratoria legítima?"
            : "Need legitimate immigration help?"
        }
        subtitle={
          lang === "es"
            ? "Hable directamente con un abogado licenciado. Primera consulta gratuita."
            : "Speak directly with a licensed attorney. First consultation is free."
        }
      />
    </>
  );
}
