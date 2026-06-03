export const FIRM = {
  name: "Pacheco Couceiro Law Firm",
  shortName: "Pacheco Couceiro",
  phone: "(956) 541-4141",
  phoneSecondary: "(956) 518-1818",
  phoneEmergency: "(956) 442-4678",
  whatsapp: "19565181818",
  email: "info@pachecocouceiro.com",
  founded: 2016,
  hours: "Mon-Sun 8AM-6PM",
} as const;

export type Office = {
  city: string;
  state: string;
  country?: string;
  label?: string;
  address: string;
  zip?: string;
  phone?: string;
  isHQ?: boolean;
  slug: string;
};

export const OFFICES: Office[] = [
  {
    slug: "brownsville",
    city: "Brownsville",
    state: "TX",
    label: "Principal Office",
    address: "1390 N Expressway 77 Building 1",
    zip: "78521",
    phone: "(956) 541-4141",
    isHQ: true,
  },
  {
    slug: "houston",
    city: "Houston",
    state: "TX",
    address: "2950 North Loop West Suite 500",
    phone: "(956) 518-1818",
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    state: "CA",
    label: "Downey",
    address: "8141 2nd Street Suite 515",
    zip: "90241",
  },
  {
    slug: "monterrey",
    city: "Monterrey",
    state: "N.L.",
    country: "Mexico",
    address:
      "Av. Jose Vasconcelos 755-507, Del Valle, 66220 San Pedro Garza Garcia",
    phone: "+52 81 4160 0333",
  },
];

export type Attorney = {
  name: string;
  slug: string;
  title: string;
  bars: string[];
  languages: string[];
  email?: string;
  image?: string;
  bioShort_en?: string;
  bioShort_es?: string;
};

export const ATTORNEYS: Attorney[] = [
  {
    name: "Marco Pacheco",
    slug: "marco-pacheco",
    title: "Founding Partner",
    bars: ["TX Bar #24098712", "NY Bar #5487291", "Mexico Cedula Profesional"],
    languages: ["English", "Spanish"],
    email: "marco@pachecocouceiro.com",
    image: "/attorneys/marco-pacheco.png",
    bioShort_en:
      "Founded the firm in 2016. Practice focused on complex removal defense, federal litigation, and cross-border family cases.",
    bioShort_es:
      "Fundo el despacho en 2016. Practica enfocada en defensa migratoria compleja, litigio federal y casos familiares transfronterizos.",
  },
  {
    name: "Alfonso Couceiro",
    slug: "alfonso-couceiro",
    title: "Partner",
    bars: ["TX Bar", "Spain — Colegio de Abogados"],
    languages: ["English", "Spanish", "French", "Italian"],
    email: "alfonso@pachecocouceiro.com",
    image: "/attorneys/alfonso-couceiro.png",
    bioShort_en:
      "Partner overseeing business immigration, investor visas, and international transfers. Multilingual practice across four languages.",
    bioShort_es:
      "Socio a cargo de inmigracion de negocios, visas de inversionistas y transferencias internacionales. Practica multilingue en cuatro idiomas.",
  },
  {
    name: "Hector Pineyro",
    slug: "hector-pineyro",
    title: "Attorney",
    bars: ["TX Bar", "Mexico Bar"],
    languages: ["English", "Spanish"],
    image: "/attorneys/hector-pineyro.png",
    bioShort_en:
      "Practice focused on family immigration, consular processing, and waivers. Dual-licensed in Texas and Mexico.",
    bioShort_es:
      "Practica enfocada en inmigracion familiar, procesamiento consular y perdones. Licenciado en Texas y Mexico.",
  },
  {
    name: "Luis Gutierrez",
    slug: "luis-gutierrez",
    title: "Attorney",
    bars: ["TX Bar"],
    languages: ["English", "Spanish"],
    image: "/attorneys/luis-gutierrez.png",
    bioShort_en:
      "Practice focused on humanitarian relief, asylum, and victim-based protection.",
    bioShort_es:
      "Practica enfocada en alivio humanitario, asilo y proteccion a victimas.",
  },
];

export type PracticeArea = {
  slug: string;
  en: string;
  es: string;
  situation_en: string;
  situation_es: string;
  icon: string;
  description_en: string;
  description_es: string;
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "work-visas",
    en: "Work Visas",
    es: "Visas de Trabajo",
    situation_en: "I Need to Work in the US",
    situation_es: "Necesito Trabajar en EE.UU.",
    icon: "Briefcase",
    description_en:
      "H-1B, L-1, O-1, TN, E-1/E-2 visa petitions for professionals and specialized workers.",
    description_es:
      "Peticiones de visa H-1B, L-1, O-1, TN, E-1/E-2 para profesionales y trabajadores especializados.",
  },
  {
    slug: "family-immigration",
    en: "Family Immigration",
    es: "Inmigracion Familiar",
    situation_en: "I Want to Bring My Family",
    situation_es: "Quiero Reunirme con Mi Familia",
    icon: "Heart",
    description_en:
      "Family-based green cards, spousal petitions, I-751 removal of conditions, and consular processing.",
    description_es:
      "Tarjetas verdes familiares, peticiones conyugales, I-751 y procesamiento consular.",
  },
  {
    slug: "deportation-defense",
    en: "Deportation Defense",
    es: "Defensa de Deportacion",
    situation_en: "I'm Facing Deportation",
    situation_es: "Enfrento un Proceso de Deportacion",
    icon: "Shield",
    description_en:
      "Removal defense, bond hearings, appeals, and emergency immigration relief.",
    description_es:
      "Defensa contra deportacion, audiencias de fianza, apelaciones y alivio migratorio de emergencia.",
  },
  {
    slug: "citizenship",
    en: "U.S. Citizenship",
    es: "Ciudadania Estadounidense",
    situation_en: "I Want to Become a Citizen",
    situation_es: "Quiero Hacerme Ciudadano",
    icon: "Award",
    description_en:
      "N-400 naturalization applications, interview preparation, and dual nationality guidance.",
    description_es:
      "Solicitudes de naturalizacion N-400, preparacion para entrevista y orientacion sobre doble nacionalidad.",
  },
  {
    slug: "asylum",
    en: "Asylum & Protection",
    es: "Asilo y Proteccion",
    situation_en: "I Need Protection",
    situation_es: "Necesito Proteccion",
    icon: "ShieldCheck",
    description_en:
      "Asylum, withholding of removal, VAWA, T-visa, and U-visa protections for those fleeing harm.",
    description_es:
      "Asilo, retencion de remocion, VAWA, visa T y visa U para quienes huyen de situaciones de peligro.",
  },
  {
    slug: "employer-compliance",
    en: "Employer Compliance",
    es: "Cumplimiento Patronal",
    situation_en: "I'm an Employer",
    situation_es: "Soy Empleador",
    icon: "Building",
    description_en:
      "I-9 compliance audits, PERM labor certification, and employer-sponsored immigration.",
    description_es:
      "Auditorias de cumplimiento I-9, certificacion laboral PERM e inmigracion patrocinada por empleadores.",
  },
  {
    slug: "waivers",
    en: "Waivers",
    es: "Perdones Migratorios",
    situation_en: "I Need a Waiver",
    situation_es: "Necesito un Perdon",
    icon: "FileCheck",
    description_en:
      "Unlawful presence waivers (I-601/I-601A), criminal waivers, and fraud waivers.",
    description_es:
      "Perdones por presencia ilegal (I-601/I-601A), perdones criminales y perdones por fraude.",
  },
  {
    slug: "vawa",
    en: "VAWA & Crime Victims",
    es: "VAWA y Victimas de Crimen",
    situation_en: "I Am a Victim",
    situation_es: "Soy Victima",
    icon: "HandHeart",
    description_en:
      "Protection for victims of domestic violence, trafficking, and qualifying crimes.",
    description_es:
      "Proteccion para victimas de violencia domestica, trata de personas y crimenes calificados.",
  },
];

export const NAV_LINKS: Array<{ href: string; key: keyof typeof NAV_KEY_MAP }> = [
  { href: "/practice-areas", key: "practice" },
  { href: "/attorneys", key: "attorneys" },
  { href: "/about", key: "about" },
  { href: "/offices", key: "offices" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
];

export const NAV_KEY_MAP = {
  practice: "practice",
  attorneys: "attorneys",
  about: "about",
  offices: "offices",
  contact: "contact",
  blog: "blog",
} as const;
