"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { FIRM } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { ChapterNo } from "./_sobremesa/chapter-no";
import { Eyebrow } from "./_sobremesa/eyebrow";
import { OrangeButton } from "./_sobremesa/orange-button";

type Props = { locale: Locale };

const COPY = {
  en: {
    chapterTitle: "Where we begin",
    cities: "Brownsville · Houston · Los Ángeles · Monterrey",
    eyebrow: "Free first consultation · Bilingual EN/ES",
    headline: "We see you. We answer the phone. We don't disappear.",
    sub:
      "Immigration law in Texas, California, and Mexico. English, Spanish, French, Italian. Tell us what's happening — the first call is free.",
    ctaPrimary: "Schedule a free consultation",
    ctaSecondary: `Call ${FIRM.phone}`,
  },
  es: {
    chapterTitle: "Donde empezamos",
    cities: "Brownsville · Houston · Los Ángeles · Monterrey",
    eyebrow: "Primera consulta gratuita · Bilingüe ES/EN",
    headline: "Le vemos. Contestamos el teléfono. No desaparecemos.",
    sub:
      "Inmigración en Texas, California y México. Español, inglés, francés, italiano. Cuéntenos qué está pasando — la primera llamada es gratis.",
    ctaPrimary: "Agende una consulta gratis",
    ctaSecondary: `Llamar ${FIRM.phone}`,
  },
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ locale }: Props) {
  const t = COPY[locale];
  const contactHref = locale === "es" ? "/es/contact" : "/contact";
  const telHref = `tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE },
    },
  };

  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden bg-coffee text-fcream">
      {/* Hero video background — PRESERVED */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Soft bottom-up coffee gradient — keeps family fully visible up top */}
        <div className="absolute inset-0 bg-gradient-to-t from-coffee/75 via-coffee/25 to-coffee/0" />
        {/* Gentle neutral tint — keeps the family's golden-hour tones natural */}
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-multiply opacity-[0.10]"
          style={{
            background:
              "linear-gradient(180deg, rgba(31,23,20,0) 0%, rgba(31,23,20,0.25) 100%)",
          }}
        />
      </div>

      <div className="relative flex min-h-screen flex-col">
        {/* Top register — chapter mark + city list */}
        <div className="flex items-start justify-between gap-6 px-6 pt-10 lg:px-12 lg:pt-12">
          <ChapterNo tone="cream" number="01" title={t.chapterTitle} />
          <Eyebrow tone="cream" className="hidden sm:inline-flex text-right">
            {t.cities}
          </Eyebrow>
        </div>

        {/* Bottom-anchored content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="mt-auto px-6 pb-[10vh] lg:px-12 lg:pb-[16vh] pt-[16vh] lg:pt-[20vh] max-w-[1320px] mx-auto w-full"
        >
          <motion.div variants={item}>
            <Eyebrow tone="cream">{t.eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 max-w-[20ch] text-fcream"
            style={{
              fontFamily: "var(--font-hanken)",
              fontSize: "clamp(2.25rem, 6.2vw, 5.5rem)",
              lineHeight: 0.98,
              letterSpacing: "-0.028em",
              fontWeight: 500,
            }}
          >
            {t.headline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-[52ch] text-fcream/85 leading-relaxed"
            style={{
              fontFamily: "var(--font-hanken)",
              fontSize: "clamp(1rem, 1.4vw, 1.25rem)",
              lineHeight: 1.55,
              fontWeight: 400,
            }}
          >
            {t.sub}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <OrangeButton href={contactHref} tone="sky" size="lg">
              {t.ctaPrimary}
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </OrangeButton>
            <OrangeButton href={telHref} tone="outline-light" size="lg">
              <Phone className="h-4 w-4" strokeWidth={2} />
              {t.ctaSecondary}
            </OrangeButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
