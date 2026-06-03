import type { Metadata } from "next";
import { Globe2, ShieldCheck, TimerReset } from "lucide-react";
import { FIRM } from "@/lib/constants";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { FullConsultationForm } from "@/components/forms/full-consultation-form";

const COPY = {
  en: {
    eyebrow: "Free Consultation",
    title: "Your path forward",
    accent: "starts with a free consultation.",
    sub:
      "Tell us about your situation. We will listen, ask the right questions, and tell you whether we are the right firm for your case.",
    valuesTitle: "What to expect",
    values: [
      {
        icon: "shield",
        title: "Confidential",
        body: "Your information is treated with care from the first phone call.",
      },
      {
        icon: "timer",
        title: "No obligation",
        body: "We will tell you what we see. You decide whether to retain us.",
      },
      {
        icon: "globe",
        title: "4 languages",
        body: "English, Spanish, French, and Italian across the firm.",
      },
    ],
    trustTitle: "Why families choose Pacheco Couceiro",
    trustStats: [
      "10+ years of practice",
      "1,200+ cases guided",
      "4 offices · 2 countries",
      "5 bar admissions",
    ],
  },
  es: {
    eyebrow: "Consulta Gratis",
    title: "Su camino hacia adelante",
    accent: "comienza con una consulta gratis.",
    sub:
      "Cuéntenos su situación. Escucharemos, haremos las preguntas correctas y le diremos si somos el despacho indicado.",
    valuesTitle: "Qué esperar",
    values: [
      {
        icon: "shield",
        title: "Confidencial",
        body: "Su información se trata con cuidado desde la primera llamada.",
      },
      {
        icon: "timer",
        title: "Sin compromiso",
        body: "Le diremos lo que vemos. Usted decide si nos contrata.",
      },
      {
        icon: "globe",
        title: "4 idiomas",
        body: "Inglés, español, francés e italiano en el despacho.",
      },
    ],
    trustTitle: "Por qué las familias eligen Pacheco Couceiro",
    trustStats: [
      "10+ años de práctica",
      "1,200+ casos acompañados",
      "4 oficinas · 2 países",
      "5 admisiones a colegios",
    ],
  },
} as const;

function Icon({ name }: { name: string }) {
  const cls = "h-5 w-5";
  if (name === "shield") return <ShieldCheck className={cls} strokeWidth={1.6} />;
  if (name === "timer") return <TimerReset className={cls} strokeWidth={1.6} />;
  return <Globe2 className={cls} strokeWidth={1.6} />;
}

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
    description: t.sub,
  };
}

export default async function FreeConsultationPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const t = COPY[lang];
  const dict = getDictionary(lang);

  return (
    <section className="relative isolate overflow-hidden bg-navy text-cream min-h-[calc(100vh-72px)]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(246,241,232,0.08),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(246,241,232,0.04),transparent_55%)]"
      />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 py-16 lg:px-10 lg:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-8">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
            {t.eyebrow}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl leading-[1.05] tracking-tight">
            {t.title}{" "}
            <span className="text-gold italic font-normal">{t.accent}</span>
          </h1>
          <p className="text-cream/80 leading-relaxed text-base lg:text-lg max-w-md">
            {t.sub}
          </p>

          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold mb-4">
              {t.valuesTitle}
            </p>
            <ul className="space-y-3">
              {t.values.map((v) => (
                <li
                  key={v.title}
                  className="flex items-start gap-3 rounded-2xl border border-cream/10 bg-white/[0.03] p-4"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <Icon name={v.icon} />
                  </span>
                  <div>
                    <p className="font-display text-base text-cream">
                      {v.title}
                    </p>
                    <p className="text-xs text-cream/70 leading-relaxed">
                      {v.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold mb-3">
              {t.trustTitle}
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-cream/80">
              {t.trustStats.map((s) => (
                <li key={s} className="border-l border-gold/30 pl-3">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-cream/55">
            {dict.footer.advertising}
          </p>
        </div>

        <div className="lg:col-span-7">
          <FullConsultationForm
            locale={lang}
            dict={dict}
            variant="light"
            className="bg-white"
            endpoint="/api/consultation"
          />
          <p className="mt-3 text-center text-[11px] uppercase tracking-[0.32em] text-gold">
            {dict.footer.licensed}
          </p>
          <p className="mt-1 text-center text-[10px] text-cream/55">
            Direct line: {FIRM.phone}
          </p>
        </div>
      </div>
    </section>
  );
}
