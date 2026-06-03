export type BlogCategory =
  | "visa-guides"
  | "policy-updates"
  | "faq"
  | "community";

export type BlogPost = {
  slug: string;
  category: BlogCategory;
  author: string; // attorney slug
  date: string; // ISO
  readMinutes: number;
  en: { title: string; excerpt: string; body: BlogBlock[] };
  es: { title: string; excerpt: string; body: BlogBlock[] };
};

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h"; level: 2 | 3; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; tone: "gold" | "warning"; text: string };

export const BLOG_CATEGORIES: Array<{
  slug: BlogCategory | "all";
  en: string;
  es: string;
}> = [
  { slug: "all", en: "All", es: "Todos" },
  { slug: "visa-guides", en: "Visa Guides", es: "Guías de Visa" },
  { slug: "policy-updates", en: "Policy Updates", es: "Actualizaciones" },
  { slug: "faq", en: "FAQ", es: "Preguntas Frecuentes" },
  { slug: "community", en: "Community", es: "Comunidad" },
];

export function categoryLabel(
  slug: BlogCategory,
  lang: "en" | "es",
): string {
  const found = BLOG_CATEGORIES.find((c) => c.slug === slug);
  return found ? (lang === "es" ? found.es : found.en) : slug;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "immigration-interview-preparation",
    category: "visa-guides",
    author: "marco-pacheco",
    date: "2026-05-12",
    readMinutes: 6,
    en: {
      title: "What to expect at your immigration interview",
      excerpt:
        "How to prepare for a USCIS or consular interview — what to bring, how to dress, and how to handle the conversation.",
      body: [
        {
          type: "p",
          text: "An immigration interview is a structured conversation, not a cross-examination. With the right preparation it can be the calmest, most predictable step in your case. Here is what we tell our clients before they walk in.",
        },
        { type: "h", level: 2, text: "Before the interview" },
        {
          type: "ul",
          items: [
            "Confirm the time, location, and which family members must attend.",
            "Gather originals and copies of every document the notice requested.",
            "Read your application from cover to cover. Adjudicators ask about what is on the paper.",
            "Practice answering the most common questions out loud, including dates and the names of your family members.",
          ],
        },
        { type: "h", level: 2, text: "What to bring" },
        {
          type: "ul",
          items: [
            "Government-issued photo ID for every attendee",
            "Original civil documents (birth certificates, marriage certificates, divorce decrees)",
            "Tax returns, financial documents (for I-864 cases)",
            "Any prior immigration filings",
            "Your appointment notice",
          ],
        },
        { type: "h", level: 2, text: "How to dress" },
        {
          type: "p",
          text: "Business casual is a safe default — what you would wear to a serious job interview. Avoid clothing with political slogans, logos, or any imagery that could draw attention.",
        },
        { type: "h", level: 2, text: "During the interview" },
        {
          type: "ol",
          items: [
            "Listen carefully. If you do not understand a question, ask the officer to repeat it.",
            "Answer truthfully and concisely. Do not volunteer extra information.",
            "If you do not know an answer, say so. Guessing creates inconsistencies.",
            "If you have an attorney, your attorney can sit with you and clarify the record.",
          ],
        },
        {
          type: "callout",
          tone: "gold",
          text: "You have the right to an interpreter. If your interview is in English and you are not comfortable, request an interpreter in advance.",
        },
        { type: "h", level: 2, text: "After the interview" },
        {
          type: "p",
          text: "The officer will tell you the next step — approved, additional evidence required, or pending review. Save every notice and update us promptly so we can respond on time.",
        },
        {
          type: "p",
          text: "Your interview is also a moment for you to ask questions about what comes next. Bring a small notepad. Take notes. Then exhale.",
        },
      ],
    },
    es: {
      title: "Qué esperar en su entrevista migratoria",
      excerpt:
        "Cómo prepararse para una entrevista con USCIS o un consulado — qué traer, cómo vestirse y cómo manejar la conversación.",
      body: [
        {
          type: "p",
          text: "Una entrevista migratoria es una conversación estructurada, no un interrogatorio. Con la preparación correcta puede ser el paso más calmado de su caso. Esto es lo que aconsejamos a nuestros clientes antes de entrar.",
        },
        { type: "h", level: 2, text: "Antes de la entrevista" },
        {
          type: "ul",
          items: [
            "Confirme la hora, el lugar y qué familiares deben asistir.",
            "Reúna originales y copias de cada documento que pidió la notificación.",
            "Lea su solicitud de principio a fin. El oficial pregunta lo que está en papel.",
            "Practique en voz alta las preguntas más comunes, incluidas fechas y nombres.",
          ],
        },
        { type: "h", level: 2, text: "Qué traer" },
        {
          type: "ul",
          items: [
            "Identificación oficial con foto para cada asistente",
            "Documentos civiles originales (actas de nacimiento, matrimonio, divorcio)",
            "Declaraciones de impuestos y documentos financieros (casos I-864)",
            "Presentaciones migratorias previas",
            "La notificación de la cita",
          ],
        },
        { type: "h", level: 2, text: "Cómo vestirse" },
        {
          type: "p",
          text: "Business casual es seguro — como una entrevista de trabajo formal. Evite ropa con consignas, logos o imágenes que llamen la atención.",
        },
        { type: "h", level: 2, text: "Durante la entrevista" },
        {
          type: "ol",
          items: [
            "Escuche con atención. Si no entiende la pregunta, pida que la repitan.",
            "Responda con la verdad y de forma breve. No ofrezca información de más.",
            "Si no sabe una respuesta, dígalo. Adivinar crea inconsistencias.",
            "Si tiene abogado, puede acompañarle y aclarar el expediente.",
          ],
        },
        {
          type: "callout",
          tone: "gold",
          text: "Tiene derecho a un intérprete. Si la entrevista es en inglés y no se siente cómodo, solicítelo con anticipación.",
        },
        { type: "h", level: 2, text: "Después de la entrevista" },
        {
          type: "p",
          text: "El oficial le dirá el siguiente paso — aprobado, evidencia adicional requerida, o pendiente. Guarde cada notificación y avísenos pronto para responder a tiempo.",
        },
        {
          type: "p",
          text: "La entrevista también es un momento para hacer preguntas sobre lo que sigue. Lleve una libreta. Tome notas. Y respire.",
        },
      ],
    },
  },
  {
    slug: "h1b-visa-timeline-2026",
    category: "policy-updates",
    author: "alfonso-couceiro",
    date: "2026-04-22",
    readMinutes: 5,
    en: {
      title: "H-1B visa timeline 2026: key dates and deadlines",
      excerpt:
        "Registration windows, lottery results, cap-exempt filings, and premium processing — the H-1B calendar for the FY2027 cycle.",
      body: [
        {
          type: "p",
          text: "Each year the H-1B cycle moves through the same checkpoints — registration, lottery, petition filing, and the October start. Knowing the calendar lets employers plan recruitment and lets candidates plan their move.",
        },
        { type: "h", level: 2, text: "Registration window" },
        {
          type: "p",
          text: "USCIS opens H-1B registration in March each year. Employers register beneficiaries in the USCIS portal and pay the registration fee. The window is short — typically two to three weeks.",
        },
        { type: "h", level: 2, text: "Selection notifications" },
        {
          type: "p",
          text: "USCIS notifies selected registrations by late March. If selected, the employer has a defined window — usually April 1 through June 30 — to file the full H-1B petition.",
        },
        { type: "h", level: 2, text: "Cap-exempt filings" },
        {
          type: "p",
          text: "Universities, affiliated nonprofits, and certain government research organizations are cap-exempt and can file year-round. We help confirm whether an employer or position qualifies.",
        },
        { type: "h", level: 2, text: "Premium processing" },
        {
          type: "p",
          text: "Premium processing is an optional service that guarantees adjudication within 15 business days when available. It does not change outcomes — only speed.",
        },
        { type: "h", level: 2, text: "Effective date" },
        {
          type: "p",
          text: "Cap-subject H-1B beneficiaries usually begin status on October 1, the start of the federal fiscal year. We plan onboarding and consular steps around that date.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Dates and rules change every cycle. This article is informational only — confirm current dates with an attorney before filing.",
        },
      ],
    },
    es: {
      title: "Línea de tiempo H-1B 2026: fechas clave y plazos",
      excerpt:
        "Ventanas de registro, resultados de lotería, peticiones cap-exempt y procesamiento premium — el calendario H-1B para el ciclo FY2027.",
      body: [
        {
          type: "p",
          text: "Cada año el ciclo H-1B sigue los mismos puntos de control — registro, lotería, presentación de la petición e inicio en octubre. Conocer el calendario permite al empleador planear y al candidato organizar su mudanza.",
        },
        { type: "h", level: 2, text: "Ventana de registro" },
        {
          type: "p",
          text: "USCIS abre el registro H-1B en marzo cada año. El empleador registra a los beneficiarios en el portal de USCIS y paga la tarifa. La ventana es corta — usualmente dos o tres semanas.",
        },
        { type: "h", level: 2, text: "Notificación de selección" },
        {
          type: "p",
          text: "USCIS notifica las selecciones a fines de marzo. Si es seleccionado, el empleador tiene una ventana definida — usualmente del 1 de abril al 30 de junio — para presentar la petición completa.",
        },
        { type: "h", level: 2, text: "Peticiones cap-exempt" },
        {
          type: "p",
          text: "Universidades, organizaciones afiliadas y ciertas organizaciones gubernamentales de investigación están exentas del cupo y pueden presentar todo el año.",
        },
        { type: "h", level: 2, text: "Procesamiento premium" },
        {
          type: "p",
          text: "Es un servicio opcional que garantiza adjudicación en 15 días hábiles cuando está disponible. No cambia el resultado — solo la velocidad.",
        },
        { type: "h", level: 2, text: "Fecha de inicio" },
        {
          type: "p",
          text: "Los beneficiarios H-1B sujetos al cupo usualmente comienzan el 1 de octubre, inicio del año fiscal federal.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las fechas y reglas cambian cada ciclo. Este artículo es solo informativo — confirme las fechas actuales con un abogado antes de presentar.",
        },
      ],
    },
  },
  {
    slug: "family-based-immigration-guide",
    category: "visa-guides",
    author: "marco-pacheco",
    date: "2026-05-30",
    readMinutes: 8,
    en: {
      title: "Understanding family-based immigration",
      excerpt:
        "Immediate relatives, preference categories, priority dates, and the consular vs. adjustment of status decision.",
      body: [
        {
          type: "p",
          text: "Family-based immigration is a system built on categories, priorities, and waiting. Knowing where your case sits in that system tells you what to expect — and what to start doing now.",
        },
        { type: "h", level: 2, text: "Two main paths" },
        {
          type: "ul",
          items: [
            "Immediate relatives of U.S. citizens — spouses, unmarried children under 21, and parents of citizens 21+. No backlog.",
            "Preference categories — adult children, siblings of citizens, and the family of permanent residents. Subject to the monthly Visa Bulletin.",
          ],
        },
        { type: "h", level: 2, text: "The Visa Bulletin" },
        {
          type: "p",
          text: "The State Department publishes the Visa Bulletin monthly. It lists priority dates — when a case in each category and country becomes eligible for the next step. Cases retrogress and advance depending on demand.",
        },
        { type: "h", level: 2, text: "Adjustment of status vs. consular processing" },
        {
          type: "p",
          text: "Adjustment of status (I-485) is filed while in the U.S. when status and category allow. Consular processing is completed at a U.S. consulate abroad. The correct path depends on where you are, your category, and your history.",
        },
        { type: "h", level: 2, text: "Common documents" },
        {
          type: "ul",
          items: [
            "Birth and marriage certificates",
            "Divorce decrees from any prior marriage",
            "Proof of legitimate marriage (joint accounts, photos, lease, communications)",
            "Tax returns and W-2s for the sponsor",
            "Form I-864 affidavit of support, with joint sponsor if needed",
          ],
        },
        { type: "h", level: 2, text: "Timelines" },
        {
          type: "p",
          text: "Immediate-relative cases typically take months; preference cases can take years. Track your priority date monthly. Build your evidence file in parallel so you are ready when your number is current.",
        },
        {
          type: "callout",
          tone: "gold",
          text: "Every family case has a story behind the forms. Tell us your story — we will tell you where you fit and what to start doing today.",
        },
      ],
    },
    es: {
      title: "Inmigración familiar — guía completa",
      excerpt:
        "Familiares inmediatos, categorías de preferencia, fechas de prioridad y la decisión entre ajuste de estatus y procesamiento consular.",
      body: [
        {
          type: "p",
          text: "La inmigración familiar es un sistema de categorías, prioridades y espera. Saber dónde se encuentra su caso le dice qué esperar — y qué empezar a hacer ya.",
        },
        { type: "h", level: 2, text: "Dos rutas principales" },
        {
          type: "ul",
          items: [
            "Familiares inmediatos de ciudadanos estadounidenses — cónyuges, hijos solteros menores de 21 y padres de ciudadanos mayores de 21. Sin retraso.",
            "Categorías de preferencia — hijos adultos, hermanos de ciudadanos y familia de residentes permanentes. Sujetas al boletín mensual de visas.",
          ],
        },
        { type: "h", level: 2, text: "El boletín de visas" },
        {
          type: "p",
          text: "El Departamento de Estado publica el boletín de visas cada mes. Lista las fechas de prioridad — cuándo un caso en cada categoría y país se vuelve elegible para el siguiente paso.",
        },
        { type: "h", level: 2, text: "Ajuste de estatus vs. procesamiento consular" },
        {
          type: "p",
          text: "El ajuste de estatus (I-485) se presenta dentro de EE. UU. cuando el estatus y la categoría lo permiten. El procesamiento consular se completa en un consulado en el extranjero.",
        },
        { type: "h", level: 2, text: "Documentos comunes" },
        {
          type: "ul",
          items: [
            "Actas de nacimiento y matrimonio",
            "Sentencias de divorcio de matrimonios previos",
            "Prueba de matrimonio legítimo (cuentas, fotos, contrato, comunicaciones)",
            "Declaraciones de impuestos y W-2 del patrocinador",
            "Formulario I-864 de patrocinio, con copatrocinador si es necesario",
          ],
        },
        { type: "h", level: 2, text: "Tiempos" },
        {
          type: "p",
          text: "Los casos de familiar inmediato suelen tardar meses; los de preferencia pueden tardar años. Revise su fecha de prioridad cada mes y prepare su expediente en paralelo.",
        },
        {
          type: "callout",
          tone: "gold",
          text: "Cada caso familiar tiene una historia detrás de los formularios. Cuéntenos la suya — le diremos dónde encaja y qué empezar hoy.",
        },
      ],
    },
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
