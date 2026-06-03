import type { Locale } from "@/lib/i18n";
import { MarqueeRow } from "./_sobremesa/marquee-row";

type Props = { locale: Locale };

const COPY = {
  en: {
    address:
      "From Brownsville · Principal Office · 1390 N Expressway 77, Brownsville TX 78521",
  },
  es: {
    address:
      "Desde Brownsville · Oficina Principal · 1390 N Expressway 77, Brownsville TX 78521",
  },
} as const;

const ITEMS = [
  "hola",
  "hello",
  "bonjour",
  "ciao",
  "BROWNSVILLE · TX",
  "HOUSTON · TX",
  "LOS ÁNGELES · CA",
  "MONTERREY · MX",
];

export function TrustBar({ locale }: Props) {
  const t = COPY[locale];
  return (
    <section className="bg-fcream py-8 lg:py-10 border-b border-rule">
      <div className="mx-auto w-full max-w-[1320px]">
        <MarqueeRow items={ITEMS} />
      </div>
      <p className="mt-6 text-center font-hanken text-[10px] uppercase tracking-[0.32em] text-coffee-mute font-medium px-6">
        {t.address}
      </p>
    </section>
  );
}
