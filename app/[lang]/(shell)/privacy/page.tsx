import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { LegalPage, type LegalBlock } from "@/components/legal/legal-page";

const COPY = {
  en: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    subtitle:
      "How Pacheco Couceiro Law Firm collects, uses, shares, and protects information from visitors to our site.",
    updated: "June 2026",
    updatedLabel: "Last updated",
    blocks: [
      { type: "p", text: "Pacheco Couceiro Law Firm (the “firm,” “we,” “us”) values your privacy. This policy explains what information we collect on this site, how we use it, who we share it with, and the rights you have under the Texas Data Privacy and Security Act (TDPSA) and Mexico's Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP)." },

      { type: "h", level: 2, text: "1. What information we collect" },
      { type: "ul", items: [
        "Contact information you submit (name, email, phone, preferred office, language preference)",
        "Case-inquiry details you submit through our consultation forms",
        "Device and browser information collected by analytics tools (cookies, IP, general location)",
        "Communications you send us by phone, email, WhatsApp, or in-person at one of our offices",
      ]},

      { type: "h", level: 2, text: "2. How we use your information" },
      { type: "ul", items: [
        "To respond to consultation requests and follow up on inquiries",
        "To maintain a record of communications and case context",
        "To improve our website and content",
        "For aggregate analytics (Google Analytics, Meta Pixel) — not for sale of personal data",
      ]},

      { type: "h", level: 2, text: "3. Who we share your information with" },
      { type: "p", text: "We do not sell personal information. We share information only with technology providers that help us operate the site and respond to inquiries, and only to the extent needed." },
      { type: "ul", items: [
        "Database & application infrastructure: Supabase",
        "Transactional email: Resend",
        "Hosting & deployment: Vercel",
        "Analytics: Google Analytics, Meta Pixel",
      ]},

      { type: "h", level: 2, text: "4. Your rights under the Texas Data Privacy and Security Act (TDPSA)" },
      { type: "p", text: "Texas residents have the following rights with respect to their personal data:" },
      { type: "ul", items: [
        "Right to confirm whether we process your personal data and to access it",
        "Right to correct inaccuracies",
        "Right to delete personal data",
        "Right to portability — a copy of your data in a portable format",
        "Right to opt out of targeted advertising, sale, and certain profiling",
      ]},
      { type: "p", text: "We respond to verifiable consumer requests within 45 days. To exercise these rights, email info@pachecocouceiro.com or write to our Brownsville office." },

      { type: "h", level: 2, text: "5. Cookies and tracking" },
      { type: "ul", items: [
        "Strictly necessary cookies are used to operate the site.",
        "Analytics cookies measure usage in aggregate.",
        "You can manage cookies through our cookie banner or your browser settings.",
      ]},
      { type: "callout", text: "We recognize and honor Global Privacy Control (GPC) signals. If your browser sends a GPC signal, we will treat it as a request to opt out of sale and targeted advertising." },

      { type: "h", level: 2, text: "6. Cross-border data transfers" },
      { type: "p", text: "If you interact with our Monterrey office or otherwise provide information in connection with a cross-border case, your data may be processed in both the United States and Mexico. We process such data consistent with the TDPSA and with Mexico's Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP). Transfers occur for case-handling purposes between our offices." },

      { type: "h", level: 2, text: "7. Data security" },
      { type: "ul", items: [
        "Encryption in transit using TLS",
        "Hosting with reputable cloud providers (Vercel, Supabase)",
        "Access controls limited to firm staff with a business need",
      ]},

      { type: "h", level: 2, text: "8. Contact for privacy requests" },
      { type: "ul", items: [
        "Email: info@pachecocouceiro.com",
        "Phone: (956) 541-4141",
        "Address: 1390 N Expressway 77 Building 1, Brownsville, TX 78521",
      ]},

      { type: "h", level: 2, text: "9. Changes to this policy" },
      { type: "p", text: "We may update this policy as the firm's operations change. Updates will be posted with a new effective date at the top of this page." },
    ] as LegalBlock[],
  },
  es: {
    eyebrow: "Aviso Legal",
    title: "Política de Privacidad",
    subtitle:
      "Cómo Pacheco Couceiro Law Firm recopila, utiliza, comparte y protege la información de los visitantes del sitio.",
    updated: "Junio 2026",
    updatedLabel: "Última actualización",
    blocks: [
      { type: "p", text: "Pacheco Couceiro Law Firm (“el despacho”, “nosotros”) valora su privacidad. Esta política explica qué información recopilamos en este sitio, cómo la usamos, con quién la compartimos y los derechos que tiene bajo la Texas Data Privacy and Security Act (TDPSA) y la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México." },

      { type: "h", level: 2, text: "1. Qué información recopilamos" },
      { type: "ul", items: [
        "Datos de contacto que usted envía (nombre, correo, teléfono, oficina preferida, idioma)",
        "Detalles de su consulta enviados por los formularios",
        "Información de dispositivo y navegador (cookies, IP, ubicación general)",
        "Comunicaciones por teléfono, correo, WhatsApp o en persona",
      ]},

      { type: "h", level: 2, text: "2. Cómo usamos su información" },
      { type: "ul", items: [
        "Responder a solicitudes de consulta y dar seguimiento",
        "Mantener un registro de comunicaciones y contexto del caso",
        "Mejorar nuestro sitio y contenido",
        "Análisis agregado (Google Analytics, Meta Pixel) — sin venta de datos personales",
      ]},

      { type: "h", level: 2, text: "3. Con quién compartimos su información" },
      { type: "p", text: "No vendemos información personal. Compartimos solamente con proveedores tecnológicos que nos ayudan a operar el sitio y a responder, y solo en lo necesario." },
      { type: "ul", items: [
        "Base de datos e infraestructura: Supabase",
        "Correo transaccional: Resend",
        "Hospedaje y despliegue: Vercel",
        "Analítica: Google Analytics, Meta Pixel",
      ]},

      { type: "h", level: 2, text: "4. Sus derechos bajo la TDPSA (Texas)" },
      { type: "p", text: "Los residentes de Texas tienen los siguientes derechos sobre sus datos personales:" },
      { type: "ul", items: [
        "Confirmar si procesamos sus datos y acceder a ellos",
        "Corregir inexactitudes",
        "Eliminar datos personales",
        "Portabilidad — una copia en formato portable",
        "Optar por no ser objeto de publicidad dirigida, venta o ciertos perfiles",
      ]},
      { type: "p", text: "Respondemos solicitudes verificables del consumidor en un plazo de 45 días. Para ejercer estos derechos, escriba a info@pachecocouceiro.com o a nuestra oficina en Brownsville." },

      { type: "h", level: 2, text: "5. Cookies y rastreo" },
      { type: "ul", items: [
        "Cookies estrictamente necesarias para operar el sitio.",
        "Cookies analíticas para medir el uso en agregado.",
        "Puede administrar cookies mediante nuestro banner o las opciones del navegador.",
      ]},
      { type: "callout", text: "Reconocemos y respetamos las señales de Global Privacy Control (GPC). Si su navegador envía la señal GPC, la trataremos como solicitud de exclusión de venta y publicidad dirigida." },

      { type: "h", level: 2, text: "6. Transferencias de datos transfronterizas" },
      { type: "p", text: "Si interactúa con nuestra oficina en Monterrey o proporciona información en relación con un caso transfronterizo, sus datos pueden procesarse en EE. UU. y México. Procesamos esos datos conforme a la TDPSA y a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México. Las transferencias ocurren para el manejo del caso entre nuestras oficinas." },

      { type: "h", level: 2, text: "7. Seguridad de los datos" },
      { type: "ul", items: [
        "Cifrado en tránsito mediante TLS",
        "Hospedaje con proveedores reconocidos (Vercel, Supabase)",
        "Control de acceso limitado al personal del despacho con necesidad de negocio",
      ]},

      { type: "h", level: 2, text: "8. Contacto para solicitudes de privacidad" },
      { type: "ul", items: [
        "Correo: info@pachecocouceiro.com",
        "Teléfono: (956) 541-4141",
        "Dirección: 1390 N Expressway 77 Building 1, Brownsville, TX 78521",
      ]},

      { type: "h", level: 2, text: "9. Cambios a esta política" },
      { type: "p", text: "Podemos actualizar esta política conforme cambien las operaciones del despacho. Las actualizaciones se publicarán con una nueva fecha efectiva en la parte superior." },
    ] as LegalBlock[],
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = COPY[lang];
  return { title: t.title, description: t.subtitle };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const t = COPY[lang];
  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      subtitle={t.subtitle}
      blocks={t.blocks}
      updated={t.updated}
      updatedLabel={t.updatedLabel}
      locale={lang}
    />
  );
}
