import { FIRM, OFFICES } from "@/lib/constants";
import { getDictionary, type Locale } from "@/lib/i18n";
import { ChapterNo } from "./_sobremesa/chapter-no";
import { Eyebrow } from "./_sobremesa/eyebrow";
import { PhotoFrame } from "./_sobremesa/photo-frame";
import { QuietLink } from "./_sobremesa/quiet-link";
import { ConsultationForm } from "@/components/forms/consultation-form";

type Props = { locale: Locale };

const COPY = {
  en: {
    chapterTitle: "Get in touch",
    headline: "Tell us what's happening. We will listen.",
    photoCaption: "Our Principal Office — Brownsville, Texas",
    formEyebrow: "Free first consultation",
    emergency: "Emergency · (956) 442-4678 · 24/7",
    hours: "Mon–Sun · 8 AM – 6 PM CT",
  },
  es: {
    chapterTitle: "Contáctenos",
    headline: "Cuéntenos qué está pasando. Le escuchamos.",
    photoCaption: "Nuestra Oficina Principal — Brownsville, Texas",
    formEyebrow: "Primera consulta gratuita",
    emergency: "Emergencia · (956) 442-4678 · 24/7",
    hours: "Lun–Dom · 8 AM – 6 PM CT",
  },
} as const;

const OFFICE_PHONES: Record<string, string | undefined> = {
  brownsville: FIRM.phone,
  houston: FIRM.phoneSecondary,
  "los-angeles": undefined,
  monterrey: "+52 81 4160 0333",
};

const OFFICE_LABEL_ES: Record<string, string> = {
  brownsville: "Brownsville, TX",
  houston: "Houston, TX",
  "los-angeles": "Los Ángeles, CA",
  monterrey: "Monterrey, MX",
};

const OFFICE_LABEL_EN: Record<string, string> = {
  brownsville: "Brownsville, TX",
  houston: "Houston, TX",
  "los-angeles": "Los Angeles, CA",
  monterrey: "Monterrey, MX",
};

export function ContactSection({ locale }: Props) {
  const t = COPY[locale];
  const dict = getDictionary(locale);

  return (
    <section className="bg-fcream py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-6 lg:px-12">
        <ChapterNo number="07" title={t.chapterTitle} />

        <h2
          className="mt-8 max-w-[22ch] text-coffee"
          style={{
            fontFamily: "var(--font-hanken)",
            fontSize: "clamp(2.25rem, 5vw, 4rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.024em",
            fontWeight: 500,
          }}
        >
          {t.headline}
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col gap-10">
            <PhotoFrame
              aspect="4/5"
              tone="warm"
              src="/offices/inside-2.jpg"
              alt="Pacheco Couceiro conference room — Brownsville office"
              caption={t.photoCaption}
            />

            <ul className="flex flex-col gap-5">
              {OFFICES.map((o, i) => {
                const label =
                  locale === "es"
                    ? OFFICE_LABEL_ES[o.slug] ?? o.city
                    : OFFICE_LABEL_EN[o.slug] ?? o.city;
                const phone = OFFICE_PHONES[o.slug];
                return (
                  <li
                    key={o.slug}
                    className={
                      i > 0 ? "border-t border-rule pt-5" : undefined
                    }
                  >
                    <p
                      className="text-coffee"
                      style={{
                        fontFamily: "var(--font-hanken)",
                        fontSize: "1.0625rem",
                        fontWeight: 500,
                        letterSpacing: "-0.010em",
                      }}
                    >
                      {label}
                    </p>
                    <p className="mt-1 font-hanken text-[10px] uppercase tracking-[0.28em] font-semibold text-coffee-mute">
                      {o.address}
                    </p>
                    {phone ? (
                      <QuietLink
                        href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                        className="mt-1 inline-flex text-sm text-coffee"
                      >
                        {phone}
                      </QuietLink>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col items-start gap-3">
              <a
                href={`tel:${FIRM.phoneEmergency.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-2 rounded-[8px] bg-sky px-4 py-2 text-fcream text-xs uppercase tracking-[0.24em] font-semibold transition-colors hover:bg-sky-deep"
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-fcream" />
                {t.emergency}
              </a>
              <p className="font-hanken text-xs uppercase tracking-[0.28em] font-medium text-coffee-mute">
                {t.hours}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden className="h-[2px] w-12 bg-sky" />
              <Eyebrow tone="sky">{t.formEyebrow}</Eyebrow>
            </div>
            <ConsultationForm locale={locale} dict={dict} />
          </div>
        </div>
      </div>
    </section>
  );
}
