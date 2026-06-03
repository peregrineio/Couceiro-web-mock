import { Phone } from "lucide-react";
import { FIRM } from "@/lib/constants";
import { type Locale, localizedPath } from "@/lib/i18n";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { SectionWrapper } from "@/components/ui/section-wrapper";

type Props = {
  locale: Locale;
  title?: string;
  subtitle?: string;
};

const DEFAULT = {
  en: {
    title: "Ready to discuss your case?",
    subtitle:
      "Tell us what you are dealing with. We will listen, ask the right questions, and tell you whether we are the right fit.",
    primary: "Schedule Free Consultation",
    secondary: `Call ${FIRM.phone}`,
  },
  es: {
    title: "¿Listo para hablar de su caso?",
    subtitle:
      "Cuéntenos su situación. Escucharemos, haremos las preguntas correctas y le diremos si somos el despacho indicado.",
    primary: "Programar Consulta Gratis",
    secondary: `Llamar ${FIRM.phone}`,
  },
} as const;

export function CtaBand({ locale, title, subtitle }: Props) {
  const t = DEFAULT[locale];
  return (
    <SectionWrapper bg="navy-section">
      <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl lg:text-4xl text-cream">
            {title ?? t.title}
          </h2>
          <p className="mt-3 text-cream/75 leading-relaxed">
            {subtitle ?? t.subtitle}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <GoldButton href={localizedPath(locale, "/contact")} size="lg">
            {t.primary}
          </GoldButton>
          <OutlineButton
            href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
            size="lg"
            variant="dark"
          >
            <Phone className="h-4 w-4" /> {t.secondary}
          </OutlineButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
