import type { Locale } from "@/lib/i18n";

export type OfficeContent = {
  slug: string;
  city: string;
  state: string;
  country?: string;
  label_en?: string;
  label_es?: string;
  address: string;
  zip?: string;
  phone?: string;
  mapsQuery: string;
  about_en: string[];
  about_es: string[];
  practiceFocus_en: string[];
  practiceFocus_es: string[];
  attorneys: string[]; // attorney slugs
  visit_en: string[];
  visit_es: string[];
  hours_en: string;
  hours_es: string;
  complianceNote_en?: string;
  complianceNote_es?: string;
  isHQ?: boolean;
};

export const OFFICE_CONTENT: OfficeContent[] = [
  {
    slug: "brownsville",
    city: "Brownsville",
    state: "TX",
    label_en: "Principal Office",
    label_es: "Oficina Principal",
    address: "1390 N Expressway 77, Building 1",
    zip: "78521",
    phone: "(956) 541-4141",
    mapsQuery: "1390 N Expressway 77 Building 1, Brownsville, TX 78521",
    isHQ: true,
    about_en: [
      "Our Brownsville office is the firm's principal office and the heart of our cross-border practice. Sitting on the U.S.–Mexico border, the office serves the Rio Grande Valley and coordinates closely with our Monterrey colleagues on consular and family cases.",
      "From here we handle removal defense, family immigration, asylum, and complex consular matters that move between the U.S. and Mexico every week.",
      "[FIRM TO PROVIDE: office-specific stories, community involvement, lobby photos.]",
    ],
    about_es: [
      "Nuestra oficina en Brownsville es la oficina principal del despacho y el corazón de nuestra práctica transfronteriza. Está a un paso de la frontera con México y atiende al Valle del Río Grande, coordinando con nuestros colegas en Monterrey casos consulares y familiares.",
      "Desde aquí atendemos defensa migratoria, inmigración familiar, asilo y asuntos consulares complejos que cruzan la frontera cada semana.",
      "[DESPACHO PENDIENTE: historias específicas de la oficina, participación comunitaria, fotos del lobby.]",
    ],
    practiceFocus_en: [
      "Removal defense",
      "Cross-border family immigration",
      "Consular processing",
      "Asylum & protection",
      "Waivers",
    ],
    practiceFocus_es: [
      "Defensa migratoria",
      "Inmigración familiar transfronteriza",
      "Procesamiento consular",
      "Asilo y protección",
      "Perdones",
    ],
    attorneys: ["marco-pacheco", "hector-pineyro"],
    visit_en: [
      "Free parking in the front lot — please arrive 15 minutes early to check in.",
      "Building 1 entrance — our suite is to the right of the lobby.",
      "Bring your government-issued ID, any prior immigration paperwork, and your appointment confirmation.",
    ],
    visit_es: [
      "Estacionamiento gratuito en el lote del frente — llegue 15 minutos antes.",
      "Edificio 1 — nuestra suite está a la derecha del lobby.",
      "Traiga su identificación oficial, papeles migratorios previos y su confirmación de cita.",
    ],
    hours_en: "Mon–Sun · 8 AM – 6 PM CT",
    hours_es: "Lun–Dom · 8 AM – 6 PM CT",
  },
  {
    slug: "houston",
    city: "Houston",
    state: "TX",
    address: "2950 North Loop West, Suite 500",
    phone: "(956) 518-1818",
    mapsQuery: "2950 North Loop West Suite 500, Houston, TX",
    about_en: [
      "Houston is the largest immigration hub in Texas. Our Houston office serves greater Houston, the Gulf Coast, and the businesses that drive the region's growth.",
      "Our Houston attorneys work alongside the rest of the firm on employer compliance, business immigration, family cases, and removal defense.",
      "Immigration attorneys are available by appointment. Please call ahead to schedule.",
      "[FIRM TO PROVIDE: office-specific details, building access notes.]",
    ],
    about_es: [
      "Houston es el centro migratorio más grande de Texas. Nuestra oficina en Houston atiende el área metropolitana, la Costa del Golfo y a las empresas que impulsan el crecimiento de la región.",
      "Los abogados en Houston trabajan junto al resto del despacho en cumplimiento patronal, inmigración de negocios, casos familiares y defensa migratoria.",
      "Atención con cita. Por favor llame para agendar.",
      "[DESPACHO PENDIENTE: detalles específicos de la oficina, acceso al edificio.]",
    ],
    practiceFocus_en: [
      "Employer compliance & I-9 audits",
      "Business immigration (H-1B, L-1, O-1)",
      "Family-based immigration",
      "Removal defense",
    ],
    practiceFocus_es: [
      "Cumplimiento patronal y auditorías I-9",
      "Inmigración de negocios (H-1B, L-1, O-1)",
      "Inmigración familiar",
      "Defensa migratoria",
    ],
    attorneys: ["alfonso-couceiro", "luis-gutierrez"],
    visit_en: [
      "Suite 500 — building access through the main lobby on North Loop West.",
      "Visitor parking is available in the parking garage. Validation provided.",
      "Bring your government-issued ID and any prior immigration paperwork.",
    ],
    visit_es: [
      "Suite 500 — acceso por el lobby principal en North Loop West.",
      "Estacionamiento para visitantes con validación.",
      "Traiga su identificación oficial y papeles migratorios previos.",
    ],
    hours_en: "Mon–Fri · 9 AM – 6 PM CT (by appointment)",
    hours_es: "Lun–Vie · 9 AM – 6 PM CT (con cita)",
  },
  {
    slug: "los-angeles",
    city: "Los Angeles",
    state: "CA",
    label_en: "Downey",
    label_es: "Downey",
    address: "8141 2nd Street, Suite 515",
    zip: "90241",
    mapsQuery: "8141 2nd Street Suite 515, Downey, CA 90241",
    about_en: [
      "Our Downey office anchors our Southern California practice and serves the greater Los Angeles area's immigrant communities — including the Latin-American, European, and Asia-Pacific communities that make L.A. one of the most international cities in the world.",
      "From here we handle a full range of family-based and humanitarian immigration matters and coordinate with our Texas offices on cases that move between jurisdictions.",
      "[FIRM TO PROVIDE: office-specific details, community partnerships.]",
    ],
    about_es: [
      "Nuestra oficina en Downey ancla nuestra práctica en el sur de California y atiende a las comunidades migrantes del área metropolitana de Los Ángeles — latinoamericana, europea y de Asia-Pacífico.",
      "Desde aquí atendemos un amplio rango de asuntos familiares y humanitarios, y coordinamos con las oficinas en Texas casos que se mueven entre jurisdicciones.",
      "[DESPACHO PENDIENTE: detalles específicos de la oficina, alianzas comunitarias.]",
    ],
    practiceFocus_en: [
      "Family-based immigration",
      "Asylum & humanitarian relief",
      "Naturalization",
      "Consular processing",
    ],
    practiceFocus_es: [
      "Inmigración familiar",
      "Asilo y alivio humanitario",
      "Naturalización",
      "Procesamiento consular",
    ],
    attorneys: ["alfonso-couceiro", "luis-gutierrez"],
    visit_en: [
      "Suite 515 — fifth floor, accessible elevator from the lobby.",
      "Street parking and nearby paid lots are available.",
      "Bring your government-issued ID and any prior immigration paperwork.",
    ],
    visit_es: [
      "Suite 515 — quinto piso, elevador accesible desde el lobby.",
      "Estacionamiento en la calle y lotes pagos cercanos.",
      "Traiga su identificación oficial y papeles migratorios previos.",
    ],
    hours_en: "Mon–Fri · 9 AM – 6 PM PT (by appointment)",
    hours_es: "Lun–Vie · 9 AM – 6 PM PT (con cita)",
    complianceNote_en:
      "Attorney advertising is also subject to the California Rules of Professional Conduct. The responsible attorney for this firm is Marco Pacheco. Principal office: Brownsville, TX.",
    complianceNote_es:
      "La publicidad de servicios legales también está sujeta a las Reglas de Conducta Profesional de California. El abogado responsable es Marco Pacheco. Oficina principal: Brownsville, TX.",
  },
  {
    slug: "monterrey",
    city: "Monterrey",
    state: "N.L.",
    country: "Mexico",
    address:
      "Av. José Vasconcelos 755-507, Del Valle, San Pedro Garza García",
    zip: "66220",
    phone: "+52 81 4160 0333",
    mapsQuery:
      "Av. Jose Vasconcelos 755-507, Del Valle, 66220 San Pedro Garza Garcia, N.L., Mexico",
    about_en: [
      "Our Monterrey office is the Mexico end of the firm's cross-border practice. From San Pedro Garza García we handle U.S. visa applications, consular processing, and the Mexican side of matters that begin or end with U.S. immigration law.",
      "Working with our Brownsville and Houston teams, we coordinate cases that move between Mexican consulates, U.S. embassies, and ports of entry.",
      "[FIRM TO PROVIDE: office-specific details.]",
    ],
    about_es: [
      "Nuestra oficina en Monterrey es el extremo mexicano de la práctica transfronteriza del despacho. Desde San Pedro Garza García atendemos solicitudes de visa estadounidense, procesamiento consular y la parte mexicana de asuntos que inician o terminan con derecho migratorio de EE. UU.",
      "Trabajando con nuestros equipos en Brownsville y Houston, coordinamos casos entre consulados mexicanos, embajadas estadounidenses y puertos de entrada.",
      "[DESPACHO PENDIENTE: detalles específicos de la oficina.]",
    ],
    practiceFocus_en: [
      "U.S. visa applications from Mexico",
      "Consular processing (CDJ, MTY)",
      "Cross-border family immigration",
      "Investor and business visas",
    ],
    practiceFocus_es: [
      "Solicitudes de visa de EE. UU. desde México",
      "Procesamiento consular (CDJ, MTY)",
      "Inmigración familiar transfronteriza",
      "Visas de inversionista y de negocios",
    ],
    attorneys: ["alfonso-couceiro", "hector-pineyro"],
    visit_en: [
      "Suite 507 — fifth floor, accessible elevator from the lobby.",
      "Public and private parking nearby on Vasconcelos.",
      "Bring valid identification and any U.S. immigration paperwork.",
    ],
    visit_es: [
      "Suite 507 — quinto piso, elevador accesible desde el lobby.",
      "Estacionamiento público y privado en Vasconcelos.",
      "Traiga identificación oficial y cualquier documentación migratoria.",
    ],
    hours_en: "Mon–Fri · 9 AM – 6 PM CST (by appointment)",
    hours_es: "Lun–Vie · 9 AM – 6 PM hora local (con cita)",
    complianceNote_en:
      "Cross-border data notice: Information shared with our Monterrey office may be processed under both the Texas Data Privacy and Security Act (TDPSA) and Mexico's Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP). Your data may be transferred between our U.S. and Mexico offices for case-processing purposes.",
    complianceNote_es:
      "Aviso de datos transfronterizos: La información compartida con nuestra oficina en Monterrey puede procesarse bajo la Texas Data Privacy and Security Act (TDPSA) y la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). Sus datos pueden transferirse entre nuestras oficinas en EE. UU. y México con fines de procesamiento de casos.",
  },
];

export function getOfficeBySlug(slug: string): OfficeContent | undefined {
  return OFFICE_CONTENT.find((o) => o.slug === slug);
}

export function getOfficeLabel(o: OfficeContent, locale: Locale): string | undefined {
  return locale === "es" ? o.label_es : o.label_en;
}
