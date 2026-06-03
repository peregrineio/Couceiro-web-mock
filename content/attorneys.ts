import type { Locale } from "@/lib/i18n";

export type AttorneyContent = {
  slug: string;
  name: string;
  initials: string;
  image?: string;
  title_en: string;
  title_es: string;
  bars: string[];
  languages: string[];
  email?: string;
  focus_en: string[];
  focus_es: string[];
  bio_en: string[];
  bio_es: string[];
  education_en: string[];
  education_es: string[];
  memberships_en: string[];
  memberships_es: string[];
  badges?: string[];
};

export const ATTORNEY_CONTENT: AttorneyContent[] = [
  {
    slug: "marco-pacheco",
    name: "Marco Pacheco",
    initials: "MP",
    image: "/attorneys/marco-pacheco.png",
    title_en: "Founding Partner",
    title_es: "Socio Fundador",
    bars: [
      "Texas Bar #24098712",
      "New York Bar #5487291",
      "Mexico — Cédula Profesional",
    ],
    languages: ["English", "Spanish"],
    email: "marco@pachecocouceiro.com",
    focus_en: [
      "Removal defense and federal litigation",
      "Cross-border family and consular cases",
      "Asylum and humanitarian relief",
      "U.S. citizenship and naturalization",
    ],
    focus_es: [
      "Defensa migratoria y litigio federal",
      "Casos familiares y consulares transfronterizos",
      "Asilo y alivio humanitario",
      "Ciudadanía y naturalización",
    ],
    bio_en: [
      "Marco Pacheco founded the firm in 2016 in Brownsville, Texas, with a focus on building an immigration practice that could meet families on both sides of the border.",
      "Today, his work concentrates on complex removal defense, federal litigation, and the Brownsville–Monterrey corridor — coordinating cases that move between U.S. immigration courts and Mexican consulates.",
      "[FIRM TO PROVIDE: notable case outcomes, recognitions, community involvement, deeper biographical detail.]",
    ],
    bio_es: [
      "Marco Pacheco fundó el despacho en 2016 en Brownsville, Texas, con el objetivo de construir una práctica migratoria capaz de atender a familias en ambos lados de la frontera.",
      "Hoy su trabajo se concentra en defensa migratoria compleja, litigio federal y el corredor Brownsville–Monterrey, coordinando casos entre cortes de inmigración de EE. UU. y consulados mexicanos.",
      "[DESPACHO PENDIENTE: resultados destacados, reconocimientos, participación comunitaria, detalle biográfico adicional.]",
    ],
    education_en: ["[FIRM TO PROVIDE: law school]", "[FIRM TO PROVIDE: undergraduate]"],
    education_es: ["[DESPACHO PENDIENTE: escuela de derecho]", "[DESPACHO PENDIENTE: licenciatura]"],
    memberships_en: [
      "American Immigration Lawyers Association (AILA)",
      "[FIRM TO PROVIDE: additional memberships]",
    ],
    memberships_es: [
      "American Immigration Lawyers Association (AILA)",
      "[DESPACHO PENDIENTE: membresías adicionales]",
    ],
  },
  {
    slug: "alfonso-couceiro",
    name: "Alfonso Couceiro",
    initials: "AC",
    image: "/attorneys/alfonso-couceiro.png",
    title_en: "Partner",
    title_es: "Socio",
    bars: ["Texas Bar", "Spain — Colegio de Abogados"],
    languages: ["English", "Spanish", "French", "Italian"],
    email: "alfonso@pachecocouceiro.com",
    badges: ["4 Languages"],
    focus_en: [
      "Business immigration and investor visas",
      "International transactions and corporate transfers",
      "Consular processing and EU coordination",
      "Cross-border family law overlap",
    ],
    focus_es: [
      "Inmigración de negocios y visas de inversionista",
      "Transacciones internacionales y transferencias corporativas",
      "Procesamiento consular y coordinación con Europa",
      "Aspectos migratorios del derecho familiar transfronterizo",
    ],
    bio_en: [
      "Alfonso Couceiro joined the firm as Partner and oversees business immigration and international matters across the firm.",
      "His multilingual practice — English, Spanish, French, and Italian — supports clients moving between the United States, Mexico, and Europe.",
      "[FIRM TO PROVIDE: deeper biographical detail, signature matters, prior experience.]",
    ],
    bio_es: [
      "Alfonso Couceiro se incorporó al despacho como Socio y dirige la inmigración de negocios y los asuntos internacionales del despacho.",
      "Su práctica multilingüe — inglés, español, francés e italiano — atiende a clientes que se mueven entre Estados Unidos, México y Europa.",
      "[DESPACHO PENDIENTE: detalle biográfico adicional, asuntos representativos, experiencia previa.]",
    ],
    education_en: ["[FIRM TO PROVIDE: law school]", "[FIRM TO PROVIDE: undergraduate]"],
    education_es: ["[DESPACHO PENDIENTE: escuela de derecho]", "[DESPACHO PENDIENTE: licenciatura]"],
    memberships_en: [
      "American Immigration Lawyers Association (AILA)",
      "Colegio de Abogados",
    ],
    memberships_es: [
      "American Immigration Lawyers Association (AILA)",
      "Colegio de Abogados",
    ],
  },
  {
    slug: "hector-pineyro",
    name: "Hector Pineyro",
    initials: "HP",
    image: "/attorneys/hector-pineyro.png",
    title_en: "Attorney",
    title_es: "Abogado",
    bars: ["Texas Bar", "Mexico Bar"],
    languages: ["English", "Spanish"],
    focus_en: [
      "Family-based immigration and consular processing",
      "Waivers (I-601, I-601A)",
      "Cross-border representation",
    ],
    focus_es: [
      "Inmigración familiar y procesamiento consular",
      "Perdones (I-601, I-601A)",
      "Representación transfronteriza",
    ],
    bio_en: [
      "Hector Pineyro is dual-licensed in Texas and Mexico and focuses on family-based immigration, waivers, and cross-border consular cases.",
      "[FIRM TO PROVIDE: deeper biographical detail.]",
    ],
    bio_es: [
      "Hector Pineyro está licenciado en Texas y México y enfoca su práctica en inmigración familiar, perdones y casos consulares transfronterizos.",
      "[DESPACHO PENDIENTE: detalle biográfico adicional.]",
    ],
    education_en: ["[FIRM TO PROVIDE: law school]"],
    education_es: ["[DESPACHO PENDIENTE: escuela de derecho]"],
    memberships_en: ["American Immigration Lawyers Association (AILA)"],
    memberships_es: ["American Immigration Lawyers Association (AILA)"],
  },
  {
    slug: "luis-gutierrez",
    name: "Luis Gutierrez",
    initials: "LG",
    image: "/attorneys/luis-gutierrez.png",
    title_en: "Attorney",
    title_es: "Abogado",
    bars: ["Texas Bar"],
    languages: ["English", "Spanish"],
    focus_en: [
      "Humanitarian relief — asylum, VAWA, T/U visas",
      "Victim-based protections",
      "Removal defense support",
    ],
    focus_es: [
      "Alivio humanitario — asilo, VAWA, visas T/U",
      "Protección a víctimas",
      "Apoyo en defensa migratoria",
    ],
    bio_en: [
      "Luis Gutierrez focuses on humanitarian relief and victim-based protections, with practice covering asylum, VAWA self-petitions, and T/U visas.",
      "[FIRM TO PROVIDE: deeper biographical detail.]",
    ],
    bio_es: [
      "Luis Gutierrez enfoca su práctica en alivio humanitario y protección a víctimas, cubriendo asilo, autopeticiones VAWA y visas T/U.",
      "[DESPACHO PENDIENTE: detalle biográfico adicional.]",
    ],
    education_en: ["[FIRM TO PROVIDE: law school]"],
    education_es: ["[DESPACHO PENDIENTE: escuela de derecho]"],
    memberships_en: ["American Immigration Lawyers Association (AILA)"],
    memberships_es: ["American Immigration Lawyers Association (AILA)"],
  },
];

export function getAttorneyBySlug(slug: string): AttorneyContent | undefined {
  return ATTORNEY_CONTENT.find((a) => a.slug === slug);
}

export function getAttorneyTitle(a: AttorneyContent, locale: Locale): string {
  return locale === "es" ? a.title_es : a.title_en;
}
