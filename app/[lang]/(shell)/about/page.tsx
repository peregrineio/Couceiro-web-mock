import type { Metadata } from "next";
import { Award, Globe2, HeartHandshake, Scale } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionLabel } from "@/components/ui/section-label";
import { Heading } from "@/components/ui/heading";
import { CountUp } from "@/components/shared/count-up";
import { CtaBand } from "@/components/shared/cta-band";

const COPY = {
  en: {
    eyebrow: "About the Firm",
    title: "Protecting families,",
    accent: "building futures since 2016.",
    subtitle:
      "Pacheco Couceiro is a cross-border immigration law firm with offices in Brownsville, Houston, Los Angeles, and Monterrey.",
    storyLabel: "Our Story",
    storyTitle: "From the border to the boardroom.",
    storyBody: [
      "The firm was founded in 2016 in Brownsville, Texas, with one belief: that immigration counsel should sit closer to clients — at the border, in their language, with the patience to listen.",
      "Brownsville became the principal office, and our practice grew along the Brownsville–Monterrey corridor before extending to Houston and Los Angeles. Today our attorneys are admitted to practice across five jurisdictions in two countries.",
      "We work in English, Spanish, French, and Italian. We do not promise outcomes — we tell you what we see, and prepare your case as though every detail matters, because some always do.",
    ],
    placeholder:
      "[FIRM TO PROVIDE: founding-team anecdote, mission statement, signature client outcomes]",
    valuesLabel: "Our Mission",
    valuesTitle: "Three things we keep promising.",
    values: [
      {
        icon: "heart",
        title: "Family first",
        body: "Most of our cases are about people separated by borders. We approach each one with the calm a family deserves.",
      },
      {
        icon: "scale",
        title: "Integrity and excellence",
        body: "We hold ourselves to the standards of the bars we are admitted to — and to the standard of telling you the truth.",
      },
      {
        icon: "globe",
        title: "Multilingual access",
        body: "Four languages across the firm, so the person closest to the case can also be the person you understand.",
      },
    ],
    statsLabel: "By the Numbers",
    statsTitle: "What ten years looks like.",
    stats: [
      { to: 10, suffix: "+", label: "Years of practice" },
      { to: 1200, suffix: "+", label: "Cases guided" },
      { to: 4, label: "Offices · 2 countries" },
      { to: 4, label: "Languages" },
      { to: 5, label: "Bar admissions" },
    ],
    corridorLabel: "Cross-Border Expertise",
    corridorTitle: "The Brownsville–Monterrey corridor.",
    corridorBody:
      "Few firms can field counsel on both sides of the border. From Brownsville we coordinate with our Monterrey office on consular cases, family reunifications, and US visa applications from Mexico — same firm, same standards, same urgency.",
    licensedHeading: "Abogados Licenciados",
    licensedBody:
      "All of our attorneys are licensed and authorized to practice immigration law. We are not notarios. We are licensed attorneys.",
  },
  es: {
    eyebrow: "Sobre el Despacho",
    title: "Protegiendo familias,",
    accent: "construyendo futuros desde 2016.",
    subtitle:
      "Pacheco Couceiro es un despacho migratorio transfronterizo con oficinas en Brownsville, Houston, Los Ángeles y Monterrey.",
    storyLabel: "Nuestra Historia",
    storyTitle: "De la frontera a la mesa directiva.",
    storyBody: [
      "El despacho se fundó en 2016 en Brownsville, Texas, con una convicción: la asesoría migratoria debe estar cerca de los clientes — en la frontera, en su idioma, con la paciencia para escuchar.",
      "Brownsville se convirtió en la oficina principal y nuestra práctica creció por el corredor Brownsville–Monterrey, extendiéndose después a Houston y Los Ángeles. Hoy nuestros abogados están autorizados a ejercer en cinco jurisdicciones de dos países.",
      "Trabajamos en inglés, español, francés e italiano. No prometemos resultados — le decimos lo que vemos y preparamos su caso como si cada detalle importara, porque algunos siempre importan.",
    ],
    placeholder:
      "[DESPACHO PENDIENTE: anécdota del equipo fundador, declaración de misión, resultados representativos]",
    valuesLabel: "Nuestra Misión",
    valuesTitle: "Tres cosas que seguimos prometiendo.",
    values: [
      {
        icon: "heart",
        title: "Familia primero",
        body: "La mayoría de nuestros casos involucran familias separadas por fronteras. Los abordamos con la calma que merecen.",
      },
      {
        icon: "scale",
        title: "Integridad y excelencia",
        body: "Nos exigimos el estándar de los colegios donde estamos admitidos — y el de decirle la verdad.",
      },
      {
        icon: "globe",
        title: "Acceso multilingüe",
        body: "Cuatro idiomas en el despacho, para que la persona más cercana al caso también pueda ser la persona a la que entiende.",
      },
    ],
    statsLabel: "Cifras",
    statsTitle: "Lo que diez años representan.",
    stats: [
      { to: 10, suffix: "+", label: "Años de práctica" },
      { to: 1200, suffix: "+", label: "Casos acompañados" },
      { to: 4, label: "Oficinas · 2 países" },
      { to: 4, label: "Idiomas" },
      { to: 5, label: "Admisiones a colegios" },
    ],
    corridorLabel: "Experiencia Transfronteriza",
    corridorTitle: "El corredor Brownsville–Monterrey.",
    corridorBody:
      "Pocos despachos pueden actuar en ambos lados de la frontera. Desde Brownsville coordinamos con nuestra oficina de Monterrey en casos consulares, reunificación familiar y solicitudes de visa desde México — mismo despacho, mismos estándares, misma urgencia.",
    licensedHeading: "Abogados Licenciados",
    licensedBody:
      "Todos nuestros abogados están licenciados y autorizados para ejercer la ley de inmigración. No somos notarios. Somos abogados licenciados.",
  },
} as const;

function ValueIcon({ icon }: { icon: string }) {
  const cls = "h-5 w-5";
  if (icon === "heart") return <HeartHandshake className={cls} strokeWidth={1.5} />;
  if (icon === "scale") return <Scale className={cls} strokeWidth={1.5} />;
  return <Globe2 className={cls} strokeWidth={1.5} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = COPY[lang];
  return { title: `${t.title} ${t.accent}`, description: t.subtitle };
}

export default async function AboutPage({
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <SectionLabel variant="light">{t.storyLabel}</SectionLabel>
            <Heading as="h2">{t.storyTitle}</Heading>
          </div>
          <div className="lg:col-span-8 space-y-5">
            {t.storyBody.map((p) => (
              <p key={p} className="text-text-gray leading-relaxed text-base lg:text-lg">
                {p}
              </p>
            ))}
            <p className="inline-block rounded-md border border-dashed border-warning/60 bg-warning/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-warning">
              {t.placeholder}
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-5 space-y-4">
            <SectionLabel variant="light">{t.valuesLabel}</SectionLabel>
            <Heading as="h2" italicAccent={t.valuesTitle.split(" ").slice(-2).join(" ")} accentTone="gold">
              {t.valuesTitle.split(" ").slice(0, -2).join(" ")}
            </Heading>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-navy/10 bg-cream p-6 lg:p-7"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                <ValueIcon icon={v.icon} />
              </span>
              <h3 className="mt-5 font-display text-xl text-navy">{v.title}</h3>
              <p className="mt-2 text-sm text-text-gray leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper bg="cream">
        <div className="flex flex-col gap-5 max-w-2xl">
          <SectionLabel variant="light">{t.statsLabel}</SectionLabel>
          <Heading as="h2">{t.statsTitle}</Heading>
        </div>
        <ul className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-10">
          {t.stats.map((s) => (
            <li
              key={s.label}
              className="flex flex-col gap-2 border-t border-navy/15 pt-4"
            >
              <span className="font-display text-4xl lg:text-5xl text-navy">
                <CountUp to={s.to} suffix={"suffix" in s ? s.suffix : ""} />
              </span>
              <span className="text-[11px] uppercase tracking-[0.32em] text-text-gray">
                {s.label}
              </span>
            </li>
          ))}
        </ul>
      </SectionWrapper>

      <SectionWrapper bg="navy">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionLabel variant="dark">{t.corridorLabel}</SectionLabel>
            <Heading
              as="h2"
              className="text-cream"
              italicAccent={t.corridorTitle.split(" ").slice(-1)[0]}
              accentTone="gold"
            >
              {t.corridorTitle.split(" ").slice(0, -1).join(" ")}
            </Heading>
            <p className="text-cream/80 leading-relaxed text-base lg:text-lg">
              {t.corridorBody}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gold/30 bg-gold/[0.06] p-7 backdrop-blur-sm">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <Award className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-4 font-display text-xl text-cream">
                Licensed in TX · NY · CA · Spain · Mexico
              </h3>
              <p className="mt-2 text-sm text-cream/75 leading-relaxed">
                5 bar admissions · 2 countries · 4 languages
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <section className="bg-gold text-navy">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14 text-center space-y-2">
          <p className="text-[11px] uppercase tracking-[0.32em] text-navy/70">
            {t.licensedHeading}
          </p>
          <p className="font-display text-2xl lg:text-3xl">
            {t.licensedBody}
          </p>
        </div>
      </section>

      <CtaBand locale={lang} />
    </>
  );
}
