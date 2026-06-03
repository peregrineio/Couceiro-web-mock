import type { Locale } from "@/lib/i18n";

export type PracticeAreaContent = {
  slug: string;
  icon: string;
  en: {
    title: string;
    situation: string;
    summary: string;
    services: string[];
    body: string;
    audience: string[];
    approach: string[];
    documents: string[];
    timeline: string;
    faqs: Array<{ q: string; a: string }>;
    callouts?: { kind: "emergency" | "confidential" | "complexity"; body: string };
  };
  es: {
    title: string;
    situation: string;
    summary: string;
    services: string[];
    body: string;
    audience: string[];
    approach: string[];
    documents: string[];
    timeline: string;
    faqs: Array<{ q: string; a: string }>;
    callouts?: { kind: "emergency" | "confidential" | "complexity"; body: string };
  };
};

export const PRACTICE_AREA_CONTENT: PracticeAreaContent[] = [
  {
    slug: "work-visas",
    icon: "Briefcase",
    en: {
      title: "Work Visas",
      situation: "For those who need to work in the United States",
      summary:
        "Employment-based immigration counsel for professionals, specialized workers, executives, treaty traders, and the companies that sponsor them.",
      services: [
        "H-1B Specialty Occupations",
        "L-1 Intracompany Transfers",
        "O-1 Extraordinary Ability",
        "TN USMCA Professionals",
        "E-1 / E-2 Treaty Traders & Investors",
        "Premium processing and amendments",
      ],
      body: "Work-based immigration sits at the intersection of business strategy and personal stakes. We represent both employers building global teams and individuals advancing their careers, with practice focused on selecting the right visa category, documenting eligibility, and preparing for adjudicator scrutiny.",
      audience: [
        "Companies hiring or transferring foreign nationals",
        "Specialty-occupation professionals (engineers, researchers, healthcare, IT)",
        "Multinational executives or managers on intracompany transfers",
        "Investors and entrepreneurs evaluating E-2 or EB-5 pathways",
      ],
      approach: [
        "Eligibility consultation — situation, role, employer, timeline",
        "Visa-category selection memo with risk and timeline notes",
        "Petition assembly, employer evidence, RFE-resistant exhibits",
        "Filing, status tracking, consular and POE preparation",
      ],
      documents: [
        "Job offer letter and detailed position description",
        "Educational credentials and credential evaluation",
        "Employer financial statements and organizational documents",
        "Prior immigration history and travel record",
      ],
      timeline:
        "Standard H-1B follows the spring registration / October start cycle. L-1 and O-1 timelines vary with USCIS workloads; premium processing reduces adjudication to 15 business days when available. We map your timeline at intake and update it as conditions change.",
      faqs: [
        {
          q: "What is the H-1B cap?",
          a: "There is an annual numerical cap on new H-1B visas (currently 65,000 plus a 20,000 master's exemption). Certain employers (universities, affiliated nonprofits, government research) are cap-exempt. We help determine whether your case requires cap registration.",
        },
        {
          q: "Can my employer sponsor me?",
          a: "Employer sponsorship depends on the role, the employer's ability to pay, and how the position matches the requested visa category. We review these factors during the consultation.",
        },
        {
          q: "How long does an L-1 take?",
          a: "L-1 processing times depend on the service center and whether premium processing is selected. Standard timelines range from a few months to over six months. We build expectations into your case plan.",
        },
        {
          q: "What is premium processing?",
          a: "Premium processing is an optional USCIS service that guarantees adjudication within 15 business days for certain petitions. It does not change the outcome, only the speed.",
        },
        {
          q: "Can I change status while in the US?",
          a: "A change of status may be available depending on your current visa, the new category, and timing. Each scenario is fact-specific — please book a consultation.",
        },
        {
          q: "What happens if my visa expires?",
          a: "An expired visa is a fact-specific situation. Contact us as soon as possible so we can review options, including extensions, change of status, or return-and-reentry strategies.",
        },
      ],
    },
    es: {
      title: "Visas de Trabajo",
      situation: "Para quienes necesitan trabajar en Estados Unidos",
      summary:
        "Asesoría en inmigración basada en empleo para profesionales, trabajadores especializados, ejecutivos, inversionistas y las empresas que les patrocinan.",
      services: [
        "H-1B (Ocupaciones Especializadas)",
        "L-1 (Transferencias Intercompañía)",
        "O-1 (Habilidad Extraordinaria)",
        "TN (Profesionales del USMCA)",
        "E-1 / E-2 (Tratado de Comercio e Inversión)",
        "Procesamiento premium y enmiendas",
      ],
      body: "La inmigración basada en empleo combina estrategia empresarial con prioridades personales. Representamos a empresas que construyen equipos globales y a personas que avanzan en su carrera, con una práctica enfocada en elegir la categoría correcta y documentar la elegibilidad.",
      audience: [
        "Empresas que contratan o transfieren personal extranjero",
        "Profesionales en ocupaciones especializadas",
        "Ejecutivos o gerentes multinacionales en transferencias intercompañía",
        "Inversionistas y emprendedores evaluando vías E-2 o EB-5",
      ],
      approach: [
        "Consulta de elegibilidad — situación, puesto, empleador, plazos",
        "Memorando de selección de categoría con notas de riesgo y tiempo",
        "Armado de la petición, evidencia del empleador, anexos sólidos",
        "Presentación, seguimiento y preparación consular o de puerto de entrada",
      ],
      documents: [
        "Carta de oferta y descripción del puesto",
        "Credenciales académicas y evaluación de credenciales",
        "Estados financieros y documentos corporativos del empleador",
        "Historial migratorio y de viajes",
      ],
      timeline:
        "El H-1B sigue el ciclo de registro en primavera con inicio en octubre. Los plazos de L-1 y O-1 varían; el procesamiento premium reduce la adjudicación a 15 días hábiles cuando está disponible. Trazamos su línea de tiempo desde el inicio.",
      faqs: [
        {
          q: "¿Qué es el cupo de la H-1B?",
          a: "Hay un cupo anual de visas H-1B nuevas (65,000 más 20,000 para títulos de maestría). Ciertos empleadores (universidades, organizaciones afiliadas) están exentos. Le ayudamos a determinar si su caso requiere el registro.",
        },
        {
          q: "¿Mi empleador puede patrocinarme?",
          a: "El patrocinio depende del puesto, la capacidad del empleador para pagar y la coincidencia con la categoría de visa solicitada. Revisamos estos factores durante la consulta.",
        },
        {
          q: "¿Cuánto tarda una L-1?",
          a: "El tiempo de procesamiento depende del centro de servicio y de si se elige procesamiento premium. Los plazos típicos van de unos meses a más de seis meses.",
        },
        {
          q: "¿Qué es el procesamiento premium?",
          a: "Es un servicio opcional de USCIS que garantiza adjudicación en 15 días hábiles para ciertas peticiones. No cambia el resultado, solo la rapidez.",
        },
        {
          q: "¿Puedo cambiar de estatus dentro de EE. UU.?",
          a: "Un cambio de estatus puede ser posible según su visa actual, la nueva categoría y los tiempos. Cada escenario es específico — agende una consulta.",
        },
        {
          q: "¿Qué pasa si mi visa expira?",
          a: "Una visa vencida es una situación específica. Contáctenos lo antes posible para revisar opciones, incluidas extensiones, cambio de estatus o estrategias de salida y reingreso.",
        },
      ],
    },
  },
  {
    slug: "family-immigration",
    icon: "Heart",
    en: {
      title: "Family-Based Immigration",
      situation: "For those bringing family to the United States",
      summary:
        "Family reunification practice spanning spousal petitions, parent/child green cards, fiancé visas, removal of conditions, and consular processing.",
      services: [
        "Spousal petitions (I-130)",
        "Parent and child green cards",
        "Sibling petitions",
        "Fiancé visas (K-1)",
        "Adjustment of status (I-485)",
        "Consular processing and immigrant visa interviews",
        "Removal of conditions (I-751)",
      ],
      body: "Family-based immigration is rarely just paperwork — it is documentation of a life shared. We prepare petitions that reflect the actual relationship while meeting the technical evidentiary standards adjudicators expect.",
      audience: [
        "U.S. citizens sponsoring a spouse, parent, child, or sibling",
        "Permanent residents sponsoring qualifying relatives",
        "Couples preparing for the joint sponsor / I-864 affidavit of support",
        "Families navigating the I-751 removal of conditions",
      ],
      approach: [
        "Eligibility review and visa-bulletin analysis",
        "Petition strategy and evidence assembly",
        "Filing and case tracking",
        "Interview preparation and consular liaison",
      ],
      documents: [
        "Birth and marriage certificates",
        "Proof of legitimate marriage (joint accounts, lease, photos)",
        "Financial documents for I-864 sponsorship",
        "Prior marriages, divorces, and immigration history",
      ],
      timeline:
        "Immediate relatives of U.S. citizens generally have no backlog. Preference categories follow the monthly Visa Bulletin. Consular cases add NVC processing and embassy appointment availability. We give you visibility into where the bottlenecks usually fall.",
      faqs: [
        {
          q: "How long does a spousal petition take?",
          a: "Immediate-relative spousal cases typically take many months but no backlog. Preference category cases (LPR spouses) follow the Visa Bulletin and can be longer.",
        },
        {
          q: "What is the difference between adjustment of status and consular processing?",
          a: "Adjustment of status (I-485) is filed while in the U.S.; consular processing is completed at a U.S. consulate abroad. The correct path depends on your location and history.",
        },
        {
          q: "What is the I-751?",
          a: "I-751 removes conditions on a marriage-based green card after two years. Joint or waiver filings are possible depending on circumstances.",
        },
        {
          q: "Do I need a joint sponsor?",
          a: "The sponsor must meet income thresholds (typically 125% of poverty guidelines). If not met, a joint sponsor may be required.",
        },
        {
          q: "Can my fiancé come on a K-1?",
          a: "Yes, with petition approval and consular interview. After arrival in the U.S., marriage must occur within 90 days, followed by adjustment of status.",
        },
      ],
    },
    es: {
      title: "Inmigración Familiar",
      situation: "Para quienes desean reunir a su familia en EE. UU.",
      summary:
        "Reunificación familiar — peticiones conyugales, residencias para padres e hijos, visas de prometido(a), remoción de condiciones y procesamiento consular.",
      services: [
        "Peticiones conyugales (I-130)",
        "Residencia para padres e hijos",
        "Peticiones para hermanos",
        "Visas de prometido(a) (K-1)",
        "Ajuste de estatus (I-485)",
        "Procesamiento consular y entrevistas",
        "Remoción de condiciones (I-751)",
      ],
      body: "La inmigración familiar rara vez es solo papeleo — es la documentación de una vida compartida. Preparamos peticiones que reflejan la relación real y cumplen con los estándares probatorios exigidos.",
      audience: [
        "Ciudadanos estadounidenses patrocinando cónyuge, padre, hijo o hermano",
        "Residentes permanentes patrocinando familiares calificados",
        "Parejas preparándose para el patrocinio I-864",
        "Familias en el proceso I-751",
      ],
      approach: [
        "Revisión de elegibilidad y análisis del boletín de visas",
        "Estrategia de petición y evidencia",
        "Presentación y seguimiento del caso",
        "Preparación de entrevista y enlace consular",
      ],
      documents: [
        "Actas de nacimiento y matrimonio",
        "Prueba de matrimonio legítimo (cuentas, contrato, fotos)",
        "Documentos financieros para el patrocinio I-864",
        "Historial migratorio y de matrimonios",
      ],
      timeline:
        "Familiares inmediatos de ciudadanos estadounidenses no tienen retraso. Las categorías por preferencia siguen el boletín mensual. Los casos consulares añaden procesamiento NVC y disponibilidad de la embajada.",
      faqs: [
        {
          q: "¿Cuánto tarda una petición conyugal?",
          a: "Los casos de familiar inmediato suelen tardar varios meses sin retraso. Los casos de categoría de preferencia siguen el boletín y pueden tardar más.",
        },
        {
          q: "¿Cuál es la diferencia entre ajuste de estatus y procesamiento consular?",
          a: "El ajuste (I-485) se presenta dentro de EE. UU.; el procesamiento consular se completa en un consulado en el extranjero.",
        },
        {
          q: "¿Qué es el I-751?",
          a: "El I-751 retira las condiciones de una residencia basada en matrimonio después de dos años. Puede presentarse en conjunto o como exención.",
        },
        {
          q: "¿Necesito un copatrocinador?",
          a: "El patrocinador debe cumplir con los umbrales de ingreso (125% de las pautas de pobreza). Si no, puede requerirse un copatrocinador.",
        },
        {
          q: "¿Puede venir mi prometido(a) con visa K-1?",
          a: "Sí, con aprobación y entrevista consular. Tras la entrada, el matrimonio debe ocurrir en 90 días, seguido de ajuste de estatus.",
        },
      ],
    },
  },
  {
    slug: "deportation-defense",
    icon: "Shield",
    en: {
      title: "Deportation Defense",
      situation: "For those facing removal proceedings",
      summary:
        "Removal defense for individuals served with a Notice to Appear, detained pending hearing, or appealing prior orders.",
      services: [
        "Removal defense before EOIR",
        "Bond hearings and custody redeterminations",
        "Cancellation of removal",
        "Motions to reopen / reconsider",
        "Appeals to the Board of Immigration Appeals (BIA)",
        "Voluntary departure counseling",
      ],
      body: "When the federal government files removal proceedings, response time is everything. We assess the charges, identify defenses, gather the records that win bond, and prepare you for testimony.",
      audience: [
        "Anyone served with a Notice to Appear (NTA)",
        "Detained individuals seeking bond",
        "Respondents preparing for individual hearings",
        "Cases on appeal at the BIA or in federal court",
      ],
      approach: [
        "Emergency intake — review NTA, custody status, prior history",
        "Defense strategy — cancellation, asylum, waiver, prosecutorial discretion",
        "Evidence gathering — records, expert reports, witnesses",
        "Court representation and post-hearing motions",
      ],
      documents: [
        "Notice to Appear (NTA)",
        "Prior immigration filings and removal records",
        "Criminal records (if any)",
        "Country-conditions and personal-hardship evidence",
      ],
      timeline:
        "Master calendar hearings are scheduled within weeks of detention or NTA service. Individual hearings can be months or years out depending on the court. Appeals follow the BIA's clock.",
      faqs: [
        {
          q: "Can I get a bond?",
          a: "Bond eligibility depends on flight risk, danger considerations, and statutory bars. We file for bond redetermination when eligible and present mitigating evidence.",
        },
        {
          q: "What is cancellation of removal?",
          a: "Cancellation can be available to LPRs and non-LPRs who meet residence, good-moral-character, and hardship thresholds. Each case is fact-specific.",
        },
        {
          q: "How long do I have to appeal?",
          a: "Notices of appeal to the BIA are generally due within 30 days of the immigration judge's decision. Deadlines are strict.",
        },
        {
          q: "What is voluntary departure?",
          a: "Voluntary departure allows leaving without a removal order, preserving certain future eligibility. It is fact-specific and time-bound.",
        },
        {
          q: "Can prior orders be reopened?",
          a: "Motions to reopen are possible under specific grounds (changed conditions, ineffective assistance, new evidence). We assess whether a motion is appropriate.",
        },
      ],
      callouts: {
        kind: "emergency",
        body: "If you or a loved one is facing deportation, time is critical. Contact us for an emergency consultation. Emergency line: (956) 442-4678 — available 24/7.",
      },
    },
    es: {
      title: "Defensa de Deportación",
      situation: "Para quienes enfrentan un proceso de deportación",
      summary:
        "Defensa migratoria para personas con Aviso de Comparecencia, detenidas pendientes de audiencia o apelando órdenes previas.",
      services: [
        "Defensa migratoria ante EOIR",
        "Audiencias de fianza",
        "Cancelación de deportación",
        "Mociones de reapertura / reconsideración",
        "Apelaciones ante la BIA",
        "Asesoría sobre salida voluntaria",
      ],
      body: "Cuando el gobierno federal inicia un proceso de deportación, el tiempo es decisivo. Evaluamos los cargos, identificamos defensas, reunimos los expedientes que ganan fianza y le preparamos para testificar.",
      audience: [
        "Personas con un Aviso de Comparecencia (NTA)",
        "Personas detenidas que buscan fianza",
        "Respondientes preparándose para audiencias individuales",
        "Casos en apelación ante la BIA o corte federal",
      ],
      approach: [
        "Intake de emergencia — revisión del NTA, custodia, historial",
        "Estrategia de defensa — cancelación, asilo, perdones, discreción procesal",
        "Recolección de evidencia — expedientes, expertos, testigos",
        "Representación en corte y mociones posteriores",
      ],
      documents: [
        "Aviso de Comparecencia (NTA)",
        "Presentaciones migratorias previas",
        "Registros penales (si existen)",
        "Condiciones de país y evidencia de penurias",
      ],
      timeline:
        "Las audiencias master se programan en semanas tras la detención o el NTA. Las audiencias individuales pueden tardar meses o años según la corte. Las apelaciones siguen el reloj de la BIA.",
      faqs: [
        {
          q: "¿Puedo obtener fianza?",
          a: "La fianza depende del riesgo de fuga, consideraciones de peligro y barreras legales. Solicitamos redeterminación de fianza cuando es elegible.",
        },
        {
          q: "¿Qué es la cancelación de deportación?",
          a: "Puede estar disponible para residentes y no residentes que cumplan los requisitos de residencia, buen carácter moral y penuria.",
        },
        {
          q: "¿Cuánto tengo para apelar?",
          a: "Los avisos de apelación ante la BIA suelen vencer dentro de 30 días desde la decisión del juez. Los plazos son estrictos.",
        },
        {
          q: "¿Qué es la salida voluntaria?",
          a: "Permite salir sin una orden de remoción, preservando ciertas elegibilidades futuras. Es específico al caso y con plazo.",
        },
        {
          q: "¿Se pueden reabrir órdenes previas?",
          a: "Las mociones de reapertura son posibles bajo causales específicas (cambios de condición, asistencia ineficaz, evidencia nueva).",
        },
      ],
      callouts: {
        kind: "emergency",
        body: "Si usted o un ser querido enfrenta deportación, el tiempo es crítico. Contáctenos para una consulta de emergencia. Línea de emergencia: (956) 442-4678 — disponible 24/7.",
      },
    },
  },
  {
    slug: "citizenship",
    icon: "Award",
    en: {
      title: "U.S. Citizenship & Naturalization",
      situation: "For those ready to become U.S. citizens",
      summary:
        "Naturalization counsel — eligibility review, N-400 preparation, interview coaching, and dual nationality guidance.",
      services: [
        "N-400 naturalization applications",
        "Interview preparation and civics coaching",
        "Continuous residence and absences review",
        "Good-moral-character assessments",
        "Derivative and acquired citizenship",
        "Dual nationality guidance",
      ],
      body: "Becoming a U.S. citizen is a milestone — and a process that rewards careful preparation. We confirm eligibility, file a clean N-400, and prepare you for the interview as if every question matters, because some do.",
      audience: [
        "Permanent residents meeting residence thresholds",
        "Spouses of U.S. citizens (3-year track)",
        "Members of the military and their families",
        "Anyone considering dual nationality",
      ],
      approach: [
        "Eligibility review (residence, GMC, English, civics)",
        "N-400 preparation and exhibits",
        "Filing and biometrics support",
        "Interview prep — civics, eligibility questions, mock interviews",
      ],
      documents: [
        "Green card and prior immigration history",
        "Travel records for the last five years (or three for spouse track)",
        "Tax returns",
        "Any arrest or court records (even if dismissed)",
      ],
      timeline:
        "N-400 processing times vary by field office. Once filed, expect biometrics within weeks and an interview when the field office is ready. We track movement and respond to RFEs promptly.",
      faqs: [
        {
          q: "How long must I be a permanent resident before applying?",
          a: "Generally five years, or three years if married to and living with a U.S. citizen. Other thresholds apply for military and other categories.",
        },
        {
          q: "What is the English and civics test?",
          a: "Applicants must demonstrate basic English and pass a civics test (with limited exceptions). We provide preparation materials and coaching.",
        },
        {
          q: "Can I keep my original citizenship?",
          a: "Dual nationality may be possible depending on your country of origin. We discuss the U.S. side; we recommend confirming with your home-country counsel.",
        },
        {
          q: "Does any criminal history affect my application?",
          a: "Some offenses are bars to good moral character. Even dismissed cases may need disclosure. We review records and advise.",
        },
        {
          q: "Do absences from the U.S. matter?",
          a: "Yes — trips over six months can disrupt continuous residence. We map your absences against the rules.",
        },
      ],
    },
    es: {
      title: "Ciudadanía Estadounidense y Naturalización",
      situation: "Para quienes están listos para hacerse ciudadanos",
      summary:
        "Asesoría de naturalización — revisión de elegibilidad, preparación del N-400, coaching de entrevista y orientación sobre doble nacionalidad.",
      services: [
        "Solicitudes de naturalización N-400",
        "Preparación para entrevista y cívica",
        "Revisión de residencia continua y ausencias",
        "Evaluaciones de buen carácter moral",
        "Ciudadanía derivada y adquirida",
        "Orientación sobre doble nacionalidad",
      ],
      body: "Hacerse ciudadano es un logro — y un proceso que premia la preparación cuidadosa. Confirmamos la elegibilidad, presentamos un N-400 limpio y le preparamos para la entrevista como si cada pregunta importara.",
      audience: [
        "Residentes permanentes que cumplen con los umbrales",
        "Cónyuges de ciudadanos (vía 3 años)",
        "Miembros del ejército y sus familias",
        "Personas considerando la doble nacionalidad",
      ],
      approach: [
        "Revisión de elegibilidad",
        "Preparación del N-400 y evidencia",
        "Presentación y biometría",
        "Preparación de entrevista — cívica, elegibilidad, simulacros",
      ],
      documents: [
        "Tarjeta verde e historial migratorio",
        "Registro de viajes de los últimos cinco años (o tres para vía cónyuge)",
        "Declaraciones de impuestos",
        "Cualquier registro de arresto o corte",
      ],
      timeline:
        "Los tiempos de procesamiento del N-400 varían por oficina local. Tras la presentación, la biometría llega en semanas y la entrevista cuando la oficina esté lista.",
      faqs: [
        {
          q: "¿Cuánto debo ser residente antes de solicitar?",
          a: "Generalmente cinco años, o tres si está casado(a) y vive con un ciudadano. Otros umbrales aplican para el ejército y categorías especiales.",
        },
        {
          q: "¿Qué es el examen de inglés y cívica?",
          a: "El solicitante debe demostrar inglés básico y aprobar el examen de cívica (con excepciones limitadas).",
        },
        {
          q: "¿Puedo conservar mi ciudadanía original?",
          a: "La doble nacionalidad puede ser posible. Discutimos la parte de EE. UU. y recomendamos verificar con asesoría en su país.",
        },
        {
          q: "¿Algún historial penal afecta mi solicitud?",
          a: "Algunas ofensas son barreras al buen carácter moral. Casos desestimados también pueden requerir divulgación.",
        },
        {
          q: "¿Importan las ausencias de EE. UU.?",
          a: "Sí — viajes mayores a seis meses pueden interrumpir la residencia continua.",
        },
      ],
    },
  },
  {
    slug: "asylum",
    icon: "ShieldCheck",
    en: {
      title: "Asylum & Protection",
      situation: "For those seeking protection from harm",
      summary:
        "Asylum, withholding of removal, and Convention Against Torture (CAT) representation. All consultations are strictly confidential.",
      services: [
        "Affirmative asylum (USCIS)",
        "Defensive asylum (immigration court)",
        "Withholding of removal",
        "Convention Against Torture (CAT) relief",
        "Asylum-based work authorization (EAD)",
        "Family reconciliation following grant",
      ],
      body: "Asylum cases turn on credibility, corroboration, and country-conditions evidence. We help applicants present their stories carefully, gather the documentary and expert support adjudicators expect, and prepare for interviews and hearings.",
      audience: [
        "Individuals fleeing persecution based on race, religion, nationality, political opinion, or membership in a particular social group",
        "Asylum applicants near the one-year filing deadline",
        "Respondents in removal proceedings raising defensive asylum",
        "Approved asylees applying for family follow-to-join (I-730)",
      ],
      approach: [
        "Confidential intake with attention to safety and trauma-informed practice",
        "Claim assessment, nexus analysis, country conditions",
        "Personal statement, declarations, expert reports",
        "USCIS interview or court hearing preparation",
      ],
      documents: [
        "Identity and country-of-origin documents",
        "Evidence supporting the persecution claim",
        "Country-conditions reports and expert declarations",
        "Travel and immigration history",
      ],
      timeline:
        "Affirmative asylum (I-589) must generally be filed within one year of arrival. Defensive asylum follows the court's hearing calendar. Work authorization eligibility kicks in after specific waiting periods.",
      faqs: [
        {
          q: "What is the difference between affirmative and defensive asylum?",
          a: "Affirmative asylum is filed proactively with USCIS. Defensive asylum is raised as a defense in removal proceedings before EOIR.",
        },
        {
          q: "What is the one-year filing deadline?",
          a: "Generally, asylum applications must be filed within one year of arrival in the U.S., with limited exceptions for changed or extraordinary circumstances.",
        },
        {
          q: "Can I work while my application is pending?",
          a: "Yes, after waiting periods set by statute and regulation. We file the EAD application when eligibility opens.",
        },
        {
          q: "What is withholding of removal?",
          a: "Withholding is a higher-standard protection than asylum. It does not grant permanent status but bars removal to the country of feared persecution.",
        },
        {
          q: "Is my information confidential?",
          a: "Asylum records are protected by federal regulation. We treat your consultation as confidential — please see the note on this page about our protections.",
        },
      ],
      callouts: {
        kind: "confidential",
        body: "All consultations regarding asylum and protection cases are strictly confidential. We will not disclose your information to anyone without your written consent, except as required by law.",
      },
    },
    es: {
      title: "Asilo y Protección",
      situation: "Para quienes buscan protección frente al peligro",
      summary:
        "Representación en asilo, retención de remoción y Convención contra la Tortura (CAT). Todas las consultas son estrictamente confidenciales.",
      services: [
        "Asilo afirmativo (USCIS)",
        "Asilo defensivo (corte de inmigración)",
        "Retención de remoción",
        "Convención contra la Tortura (CAT)",
        "Autorización de trabajo basada en asilo (EAD)",
        "Reunificación familiar tras concesión (I-730)",
      ],
      body: "Los casos de asilo giran en torno a la credibilidad, la corroboración y la evidencia de condiciones de país. Ayudamos a presentar la historia con cuidado y a reunir el apoyo documental y experto que esperan los adjudicadores.",
      audience: [
        "Personas que huyen de persecución por raza, religión, nacionalidad, opinión política o grupo social",
        "Solicitantes cerca del plazo de un año",
        "Respondientes en proceso de remoción presentando asilo defensivo",
        "Asilados aprobados solicitando I-730",
      ],
      approach: [
        "Intake confidencial con enfoque en seguridad y trauma",
        "Evaluación de reclamo, nexo, condiciones de país",
        "Declaración personal, declaraciones juradas, expertos",
        "Preparación para entrevista de USCIS o audiencia",
      ],
      documents: [
        "Documentos de identidad y de país de origen",
        "Evidencia que apoya la persecución",
        "Reportes de condiciones de país y expertos",
        "Historial migratorio y de viajes",
      ],
      timeline:
        "El asilo afirmativo (I-589) generalmente debe presentarse en un año tras la llegada. El asilo defensivo sigue el calendario de la corte. La elegibilidad para EAD se abre tras períodos de espera específicos.",
      faqs: [
        {
          q: "¿Cuál es la diferencia entre asilo afirmativo y defensivo?",
          a: "El afirmativo se presenta proactivamente ante USCIS. El defensivo se presenta como defensa en proceso de remoción.",
        },
        {
          q: "¿Qué es el plazo de un año?",
          a: "Generalmente las solicitudes deben presentarse dentro de un año tras la llegada, con excepciones limitadas.",
        },
        {
          q: "¿Puedo trabajar mientras está pendiente?",
          a: "Sí, tras los períodos de espera establecidos. Presentamos el EAD cuando se abre la elegibilidad.",
        },
        {
          q: "¿Qué es la retención de remoción?",
          a: "La retención es una protección de estándar más alto que el asilo. No otorga estatus permanente pero impide la remoción al país de persecución.",
        },
        {
          q: "¿Mi información es confidencial?",
          a: "Los expedientes de asilo están protegidos por regulación federal. Tratamos su consulta como confidencial.",
        },
      ],
      callouts: {
        kind: "confidential",
        body: "Todas las consultas sobre asilo y casos de protección son estrictamente confidenciales. No divulgaremos su información sin su consentimiento escrito, salvo cuando la ley lo requiera.",
      },
    },
  },
  {
    slug: "employer-compliance",
    icon: "Building",
    en: {
      title: "Employer Compliance",
      situation: "For employers managing immigration risk",
      summary:
        "B2B counsel for I-9 audits, E-Verify, PERM labor certification, and employer-sponsored immigration programs.",
      services: [
        "I-9 internal audits and remediation",
        "E-Verify enrollment and compliance",
        "PERM labor certification",
        "H-1B and L-1 employer-side sponsorship",
        "ICE / HSI audit response (Notice of Inspection)",
        "Ongoing compliance training",
      ],
      body: "Employer-side immigration is risk management as much as it is hiring strategy. We help HR and legal teams keep their workforce compliant, build clean files, and respond to government inquiries with the records that matter.",
      audience: [
        "HR and Legal teams managing foreign-national workers",
        "Companies undergoing I-9 audits or E-Verify enrollment",
        "Employers sponsoring H-1B, L-1, or PERM cases",
        "Businesses preparing for or responding to ICE / HSI inspections",
      ],
      approach: [
        "Compliance audit and gap analysis",
        "Policy and form remediation",
        "Training and process documentation",
        "Counsel through government inquiries and inspections",
      ],
      documents: [
        "I-9 records and supporting documentation",
        "Company organizational documents",
        "Job descriptions and recruitment records",
        "Wage data and labor-condition application materials",
      ],
      timeline:
        "Compliance projects scope quickly — most internal audits scope in days. PERM and H-1B timelines follow DOL and USCIS calendars; we plan recruitment and filing windows accordingly.",
      faqs: [
        {
          q: "What are I-9 penalties?",
          a: "Per-violation civil penalties can reach the high thousands. Patterns of paperwork errors compound quickly. Audits are the time to remediate.",
        },
        {
          q: "Is E-Verify mandatory?",
          a: "It depends on jurisdiction and federal contractor status. We counsel on whether and how to enroll.",
        },
        {
          q: "What is PERM?",
          a: "PERM labor certification is a DOL process showing no qualified U.S. worker is available. It is a prerequisite for many employment-based green cards.",
        },
        {
          q: "What is a Notice of Inspection?",
          a: "An NOI is HSI's request for I-9 records. Response windows are tight (often 3 business days). We help you scope and respond.",
        },
        {
          q: "Can we sponsor a worker mid-cycle?",
          a: "Yes — many categories are filed year-round. H-1B has cap and timing constraints.",
        },
      ],
    },
    es: {
      title: "Cumplimiento Patronal",
      situation: "Para empleadores que gestionan riesgo migratorio",
      summary:
        "Asesoría B2B para auditorías I-9, E-Verify, certificación laboral PERM y programas de patrocinio migratorio.",
      services: [
        "Auditorías internas y remediación I-9",
        "Inscripción y cumplimiento E-Verify",
        "Certificación laboral PERM",
        "Patrocinio H-1B y L-1",
        "Respuesta a inspecciones ICE / HSI (NOI)",
        "Capacitación de cumplimiento",
      ],
      body: "La inmigración del lado del empleador es gestión de riesgo tanto como estrategia de contratación. Ayudamos a equipos de RRHH y legal a mantener la fuerza laboral en cumplimiento.",
      audience: [
        "Equipos de RRHH y legal con trabajadores extranjeros",
        "Empresas en auditorías I-9 o inscripción E-Verify",
        "Empleadores patrocinando H-1B, L-1 o PERM",
        "Negocios preparándose o respondiendo a inspecciones ICE / HSI",
      ],
      approach: [
        "Auditoría de cumplimiento y análisis de brechas",
        "Remediación de políticas y formularios",
        "Capacitación y documentación de procesos",
        "Asesoría ante consultas e inspecciones gubernamentales",
      ],
      documents: [
        "Expedientes I-9",
        "Documentos corporativos",
        "Descripciones de puesto y registros de reclutamiento",
        "Datos salariales y materiales LCA",
      ],
      timeline:
        "Los proyectos de cumplimiento se delimitan rápido — la mayoría de auditorías internas se alcanzan en días. PERM y H-1B siguen los calendarios de DOL y USCIS.",
      faqs: [
        {
          q: "¿Cuáles son las sanciones I-9?",
          a: "Las multas civiles pueden alcanzar miles de dólares. Los patrones de errores se acumulan rápidamente.",
        },
        {
          q: "¿E-Verify es obligatorio?",
          a: "Depende de la jurisdicción y de si es contratista federal. Asesoramos sobre si y cómo inscribirse.",
        },
        {
          q: "¿Qué es PERM?",
          a: "Es un proceso del DOL que demuestra que no hay un trabajador estadounidense calificado disponible.",
        },
        {
          q: "¿Qué es un Notice of Inspection?",
          a: "Es la solicitud de HSI de los expedientes I-9. Los plazos son estrictos (a menudo 3 días hábiles).",
        },
        {
          q: "¿Podemos patrocinar a un trabajador a mitad de ciclo?",
          a: "Sí — muchas categorías se presentan todo el año. La H-1B tiene cupos y plazos.",
        },
      ],
    },
  },
  {
    slug: "waivers",
    icon: "FileCheck",
    en: {
      title: "Waivers",
      situation: "For those facing inadmissibility",
      summary:
        "Waiver practice — unlawful presence, criminal, fraud, and reapplication waivers. Among the most complex matters in immigration law.",
      services: [
        "I-601 unlawful presence waiver",
        "I-601A provisional waiver",
        "Criminal-ground waivers",
        "Fraud and misrepresentation waivers",
        "I-212 permission to reapply",
      ],
      body: "Waiver cases turn on the precise ground of inadmissibility, the qualifying relative, and the strength of the hardship showing. Documentation is everything.",
      audience: [
        "Individuals previously denied entry or visas",
        "Spouses or children of inadmissible applicants",
        "Cases with prior removal orders requiring I-212",
        "Applicants with prior misrepresentation findings",
      ],
      approach: [
        "Inadmissibility analysis — identify each ground",
        "Qualifying-relative assessment",
        "Hardship documentation and corroboration",
        "Filing, RFE response, consular preparation",
      ],
      documents: [
        "Prior immigration filings and denials",
        "Criminal records (if any)",
        "Documentation of qualifying relative's hardship",
        "Medical, financial, country-conditions evidence",
      ],
      timeline:
        "Provisional waivers can take many months. Traditional I-601 timelines vary with USCIS workloads. Consular processing follows after approval. We map the sequence at intake.",
      faqs: [
        {
          q: "What is extreme hardship?",
          a: "Extreme hardship is a high but achievable showing — it requires evidence that goes beyond ordinary separation, including medical, financial, country, and emotional factors.",
        },
        {
          q: "What is the difference between I-601 and I-601A?",
          a: "I-601A is a provisional waiver filed in the U.S. before departure for consular processing. I-601 is filed after a denial of admissibility, often abroad.",
        },
        {
          q: "Are approval rates published?",
          a: "USCIS publishes aggregate data. Outcomes are highly fact-specific — we do not promise outcomes.",
        },
        {
          q: "Can I waive a criminal ground?",
          a: "Some criminal grounds have available waivers; others do not. The analysis is detailed and case-specific.",
        },
        {
          q: "What is I-212?",
          a: "I-212 is a permission to reapply after a prior removal order, often filed with or before a waiver.",
        },
      ],
      callouts: {
        kind: "complexity",
        body: "Waiver cases are among the most complex matters in immigration law. Each case depends on the specific ground of inadmissibility, the qualifying relative, and the strength of the hardship showing. Attorney guidance is essential.",
      },
    },
    es: {
      title: "Perdones Migratorios",
      situation: "Para quienes enfrentan inadmisibilidad",
      summary:
        "Práctica de perdones — presencia ilegal, antecedentes penales, fraude y permiso para reaplicar. Entre los asuntos más complejos en derecho migratorio.",
      services: [
        "Perdón I-601 por presencia ilegal",
        "Perdón provisional I-601A",
        "Perdones por antecedentes penales",
        "Perdones por fraude / falsedad",
        "Permiso para reaplicar I-212",
      ],
      body: "Los casos de perdones dependen del motivo exacto de inadmisibilidad, el familiar calificado y la solidez del reclamo de penuria. La documentación lo es todo.",
      audience: [
        "Personas con negaciones previas",
        "Cónyuges o hijos de solicitantes inadmisibles",
        "Casos con órdenes previas que requieren I-212",
        "Solicitantes con hallazgos de falsedad",
      ],
      approach: [
        "Análisis de inadmisibilidad — identificar cada motivo",
        "Evaluación del familiar calificado",
        "Documentación de penurias",
        "Presentación, respuesta a RFE, preparación consular",
      ],
      documents: [
        "Presentaciones migratorias previas",
        "Registros penales (si existen)",
        "Documentación de penuria del familiar calificado",
        "Evidencia médica, financiera, de condiciones de país",
      ],
      timeline:
        "Los perdones provisionales pueden tardar varios meses. Los plazos del I-601 tradicional varían. El procesamiento consular sigue tras la aprobación.",
      faqs: [
        {
          q: "¿Qué es 'extreme hardship'?",
          a: "Es un estándar alto pero alcanzable — requiere evidencia que va más allá de la separación ordinaria.",
        },
        {
          q: "¿Cuál es la diferencia entre I-601 y I-601A?",
          a: "El I-601A es un perdón provisional presentado en EE. UU. antes de salir para procesamiento consular. El I-601 se presenta tras una negación.",
        },
        {
          q: "¿Se publican las tasas de aprobación?",
          a: "USCIS publica datos agregados. Los resultados son específicos al caso — no prometemos resultados.",
        },
        {
          q: "¿Puedo perdonar un motivo penal?",
          a: "Algunos motivos penales tienen perdones disponibles; otros no.",
        },
        {
          q: "¿Qué es el I-212?",
          a: "El I-212 es un permiso para reaplicar tras una orden de remoción.",
        },
      ],
      callouts: {
        kind: "complexity",
        body: "Los casos de perdones están entre los asuntos más complejos del derecho migratorio. Cada caso depende del motivo específico de inadmisibilidad, el familiar calificado y la solidez de la penuria. La asesoría de un abogado es esencial.",
      },
    },
  },
  {
    slug: "vawa",
    icon: "HandHeart",
    en: {
      title: "VAWA & Crime Victims",
      situation: "For survivors seeking protection",
      summary:
        "Confidential representation for survivors — VAWA self-petitions, T-visas for trafficking survivors, and U-visas for crime victims. Your safety is our priority.",
      services: [
        "VAWA self-petitions (I-360)",
        "T-visas for trafficking survivors",
        "U-visas for victims of qualifying crimes",
        "Adjustment of status for VAWA / T / U beneficiaries",
        "Family derivatives where eligible",
      ],
      body: "These cases are governed by strict confidentiality protections under federal law. We treat every consultation with care, plan a safe communication channel with you, and document the case in a way that protects your privacy.",
      audience: [
        "Survivors of domestic violence",
        "Survivors of trafficking",
        "Victims of qualifying crimes who have cooperated with law enforcement",
        "Family members eligible as derivatives",
      ],
      approach: [
        "Safe-channel intake — phone, WhatsApp, or in-person at the office you choose",
        "Eligibility and safety assessment",
        "Evidence and certification preparation",
        "Filing and ongoing case support",
      ],
      documents: [
        "Identity documents (when safe to share)",
        "Records relating to the qualifying harm",
        "Law-enforcement certifications (when applicable)",
        "Country conditions or supporting evidence",
      ],
      timeline:
        "Timelines vary significantly by category and USCIS workloads. We will give you realistic expectations at intake and ongoing updates throughout the case.",
      faqs: [
        {
          q: "Is my information confidential?",
          a: "Federal law (8 USC 1367) strictly protects VAWA, T, and U case information. We follow these protections — and add our own safeguards.",
        },
        {
          q: "Do I need a police report?",
          a: "Requirements differ by category. We discuss the specific evidentiary needs during the consultation.",
        },
        {
          q: "Will my abuser be contacted?",
          a: "No — we will not contact the abuser. We discuss your situation only with people you authorize.",
        },
        {
          q: "Can my family qualify too?",
          a: "Certain family members may qualify as derivatives. We review eligibility during the consultation.",
        },
        {
          q: "How do I reach the firm safely?",
          a: "Phone, WhatsApp, or in-person at any of our four offices. We will plan a safe communication channel with you at the first contact.",
        },
      ],
      callouts: {
        kind: "confidential",
        body: "Your safety is our priority. All consultations are strictly confidential. We will not contact your abuser or share your information with anyone without your explicit consent. Under federal law (8 USC 1367), your case information is protected.",
      },
    },
    es: {
      title: "VAWA y Víctimas de Crimen",
      situation: "Para sobrevivientes que buscan protección",
      summary:
        "Representación confidencial para sobrevivientes — autopeticiones VAWA, visas T para víctimas de trata y visas U para víctimas de crímenes. Su seguridad es nuestra prioridad.",
      services: [
        "Autopeticiones VAWA (I-360)",
        "Visas T para sobrevivientes de trata",
        "Visas U para víctimas de crímenes calificados",
        "Ajuste de estatus para beneficiarios VAWA / T / U",
        "Derivados familiares cuando aplican",
      ],
      body: "Estos casos están protegidos por estrictas garantías de confidencialidad bajo ley federal. Tratamos cada consulta con cuidado y planeamos un canal de comunicación seguro con usted.",
      audience: [
        "Sobrevivientes de violencia doméstica",
        "Sobrevivientes de trata",
        "Víctimas de crímenes calificados que han cooperado con autoridades",
        "Familiares elegibles como derivados",
      ],
      approach: [
        "Intake por canal seguro — teléfono, WhatsApp o en persona",
        "Evaluación de elegibilidad y seguridad",
        "Preparación de evidencia y certificaciones",
        "Presentación y apoyo continuo del caso",
      ],
      documents: [
        "Documentos de identidad (cuando sea seguro compartir)",
        "Expedientes relacionados con el daño",
        "Certificaciones de autoridades (cuando aplica)",
        "Condiciones de país u otra evidencia",
      ],
      timeline:
        "Los plazos varían según la categoría y los tiempos de USCIS. Le daremos expectativas realistas desde el inicio.",
      faqs: [
        {
          q: "¿Mi información es confidencial?",
          a: "La ley federal (8 USC 1367) protege estrictamente la información VAWA, T y U. Seguimos esas protecciones — y añadimos nuestras propias salvaguardas.",
        },
        {
          q: "¿Necesito un reporte policial?",
          a: "Los requisitos difieren por categoría. Lo discutimos durante la consulta.",
        },
        {
          q: "¿Contactarán a mi agresor?",
          a: "No — no contactaremos al agresor. Discutimos su situación únicamente con personas autorizadas.",
        },
        {
          q: "¿Mi familia puede calificar también?",
          a: "Ciertos familiares pueden calificar como derivados. Revisamos la elegibilidad durante la consulta.",
        },
        {
          q: "¿Cómo me comunico con el despacho de forma segura?",
          a: "Teléfono, WhatsApp o en persona en cualquiera de nuestras cuatro oficinas. Planeamos un canal seguro con usted desde el primer contacto.",
        },
      ],
      callouts: {
        kind: "confidential",
        body: "Su seguridad es nuestra prioridad. Todas las consultas son estrictamente confidenciales. No contactaremos a su agresor ni compartiremos su información sin su consentimiento explícito. Bajo ley federal (8 USC 1367), la información de su caso está protegida.",
      },
    },
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeAreaContent | undefined {
  return PRACTICE_AREA_CONTENT.find((p) => p.slug === slug);
}

export function getPracticeAreaContent(
  area: PracticeAreaContent,
  locale: Locale,
): PracticeAreaContent["en"] {
  return locale === "es" ? area.es : area.en;
}
