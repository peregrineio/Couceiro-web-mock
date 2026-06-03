"use client";

import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import { ChapterNo } from "./_sobremesa/chapter-no";
import { PhotoFrame } from "./_sobremesa/photo-frame";
import { QuietLink } from "./_sobremesa/quiet-link";

type Props = { locale: Locale };

type Tone = "warm" | "olive" | "deep";

const COPY = {
  en: {
    chapterTitle: "Three commitments",
    headline: "What we promise. Every time.",
    attribution: "— Marco Pacheco, Founding Partner",
    readMore: "Read more →",
    promises: [
      {
        caption: "01 — IN YOUR LANGUAGE",
        head: "We answer in your language.",
        body:
          "English. Spanish. French. Italian. Every call, every email, every meeting.",
        tone: "warm" as Tone,
        src: "/why-us/language.png",
        alt: "Multilingual conversation at an immigration law office",
      },
      {
        caption: "02 — WHAT WE SEE",
        head: "We tell you what we see.",
        body:
          "We don't promise outcomes. We give you our honest read of the case so you can decide what to do next.",
        tone: "olive" as Tone,
        src: "/why-us/honesty.png",
        alt: "Attorney reviewing immigration case documents with a client",
      },
      {
        caption: "03 — AFTER THE RETAINER",
        head: "We don't disappear after the retainer.",
        body:
          "Your attorney's direct line, WhatsApp, and email stay in your file. You won't be passed off to a paralegal.",
        tone: "deep" as Tone,
        src: "/why-us/accessible.png",
        alt: "Attorney taking a client phone call",
      },
    ],
  },
  es: {
    chapterTitle: "Tres compromisos",
    headline: "Lo que prometemos. Siempre.",
    attribution: "— Marco Pacheco, Socio Fundador",
    readMore: "Leer más →",
    promises: [
      {
        caption: "01 — EN SU IDIOMA",
        head: "Le contestamos en su idioma.",
        body:
          "Español. Inglés. Francés. Italiano. Cada llamada, cada correo, cada cita.",
        tone: "warm" as Tone,
        src: "/why-us/language.png",
        alt: "Conversación multilingüe en oficina de inmigración",
      },
      {
        caption: "02 — LO QUE VEMOS",
        head: "Le decimos lo que vemos.",
        body:
          "No prometemos resultados. Le damos nuestra lectura honesta del caso para que decida qué hacer.",
        tone: "olive" as Tone,
        src: "/why-us/honesty.png",
        alt: "Abogado revisando documentos del caso con un cliente",
      },
      {
        caption: "03 — DESPUÉS DEL CONTRATO",
        head: "No desaparecemos después del contrato.",
        body:
          "El teléfono directo, WhatsApp y correo de su abogado quedan en su expediente. No le pasarán a un asistente.",
        tone: "deep" as Tone,
        src: "/why-us/accessible.png",
        alt: "Abogado contestando llamada de un cliente",
      },
    ],
  },
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export function WhyUs({ locale }: Props) {
  const t = COPY[locale];
  return (
    <section className="bg-fcream py-24 lg:py-32 border-b border-rule">
      <div className="mx-auto w-full max-w-[1320px] px-6 lg:px-12">
        <ChapterNo number="04" title={t.chapterTitle} />

        <div className="mt-8 flex flex-col gap-4">
          <h2
            className="max-w-[22ch] text-coffee"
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
          <p className="font-hanken text-sm italic text-coffee-mute">
            {t.attribution}
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10"
        >
          {t.promises.map((p) => (
            <motion.article
              key={p.head}
              variants={item}
              className="flex flex-col gap-6"
            >
              <PhotoFrame
                aspect="4/5"
                tone={p.tone}
                caption={p.caption}
                src={p.src}
                alt={p.alt}
              />
              <h3
                className="text-coffee"
                style={{
                  fontFamily: "var(--font-hanken)",
                  fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.018em",
                  fontWeight: 500,
                }}
              >
                {p.head}
              </h3>
              <p className="font-hanken text-sm text-coffee-soft leading-relaxed max-w-[40ch]">
                {p.body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
