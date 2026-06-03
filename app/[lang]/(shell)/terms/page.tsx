import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { LegalPage, type LegalBlock } from "@/components/legal/legal-page";

const COPY = {
  en: {
    eyebrow: "Legal",
    title: "Terms of Service",
    subtitle:
      "Terms that govern your use of this website and your communications with Pacheco Couceiro Law Firm.",
    updated: "June 2026",
    updatedLabel: "Last updated",
    blocks: [
      { type: "p", text: "By using this site, you agree to the terms below. If you do not agree, please do not use the site." },

      { type: "h", level: 2, text: "1. Informational only — no attorney-client relationship" },
      { type: "p", text: "This website is provided for general informational purposes. Nothing on this site is intended to create an attorney-client relationship. An attorney-client relationship with Pacheco Couceiro Law Firm is established only when both you and an authorized attorney of the firm sign a written engagement letter." },
      { type: "callout", text: "Submitting a contact form, sending an email, or calling the firm does not create an attorney-client relationship." },

      { type: "h", level: 2, text: "2. Attorney advertising" },
      { type: "p", text: "This site is attorney advertising. Responsible attorney: Marco Pacheco. Principal office: 1390 N Expressway 77 Building 1, Brownsville, TX 78521. Past results do not guarantee future outcomes. We are licensed attorneys (Abogados Licenciados) — not notarios." },

      { type: "h", level: 2, text: "3. Use of content" },
      { type: "p", text: "Content on this site (including text, images, and the firm name and marks) is the property of the firm or its licensors and is provided for personal, non-commercial use. You may not reproduce, distribute, or modify content without permission." },

      { type: "h", level: 2, text: "4. Limitation of liability" },
      { type: "p", text: "The site is provided “as is.” The firm disclaims, to the maximum extent permitted by law, all warranties — express and implied — and shall not be liable for any indirect, incidental, or consequential damages arising from your use of the site." },

      { type: "h", level: 2, text: "5. Third-party links" },
      { type: "p", text: "The site may link to third-party resources. The firm does not control and is not responsible for third-party content. Links are provided as a convenience and not as endorsements." },

      { type: "h", level: 2, text: "6. Governing law and dispute resolution" },
      { type: "p", text: "These terms are governed by the laws of the State of Texas, without regard to its conflicts-of-law principles. Any dispute will be resolved exclusively in the state or federal courts located in Cameron County, Texas, unless otherwise required by law." },

      { type: "h", level: 2, text: "7. Modifications" },
      { type: "p", text: "We may modify these terms at any time. Updated terms will be posted on this page with a new effective date." },

      { type: "h", level: 2, text: "8. Contact" },
      { type: "ul", items: [
        "Email: info@pachecocouceiro.com",
        "Phone: (956) 541-4141",
        "Address: 1390 N Expressway 77 Building 1, Brownsville, TX 78521",
      ]},
    ] as LegalBlock[],
  },
  es: {
    eyebrow: "Aviso Legal",
    title: "Términos de Servicio",
    subtitle:
      "Términos que rigen el uso de este sitio y sus comunicaciones con Pacheco Couceiro Law Firm.",
    updated: "Junio 2026",
    updatedLabel: "Última actualización",
    blocks: [
      { type: "p", text: "Al usar este sitio, usted acepta los términos siguientes. Si no está de acuerdo, por favor no utilice el sitio." },

      { type: "h", level: 2, text: "1. Solo informativo — sin relación abogado-cliente" },
      { type: "p", text: "Este sitio se proporciona con fines informativos generales. Nada en este sitio busca crear una relación abogado-cliente. La relación abogado-cliente con Pacheco Couceiro Law Firm se establece únicamente cuando usted y un abogado autorizado del despacho firman una carta de representación por escrito." },
      { type: "callout", text: "Enviar un formulario, un correo o realizar una llamada no crea una relación abogado-cliente." },

      { type: "h", level: 2, text: "2. Publicidad legal" },
      { type: "p", text: "Este sitio es publicidad de servicios legales. Abogado responsable: Marco Pacheco. Oficina principal: 1390 N Expressway 77 Building 1, Brownsville, TX 78521. Los resultados pasados no garantizan resultados futuros. Somos abogados licenciados — no notarios." },

      { type: "h", level: 2, text: "3. Uso del contenido" },
      { type: "p", text: "El contenido del sitio (texto, imágenes y el nombre y marcas del despacho) es propiedad del despacho o de sus licenciantes y se proporciona para uso personal no comercial. No puede reproducir, distribuir o modificar el contenido sin permiso." },

      { type: "h", level: 2, text: "4. Limitación de responsabilidad" },
      { type: "p", text: "El sitio se proporciona “tal cual”. El despacho excluye, en la medida que la ley lo permita, todas las garantías — expresas e implícitas — y no será responsable por daños indirectos, incidentales o consecuentes derivados del uso del sitio." },

      { type: "h", level: 2, text: "5. Enlaces a terceros" },
      { type: "p", text: "El sitio puede enlazar a recursos de terceros. El despacho no controla ni es responsable del contenido de terceros. Los enlaces se proporcionan como cortesía y no como respaldo." },

      { type: "h", level: 2, text: "6. Ley aplicable y resolución de disputas" },
      { type: "p", text: "Estos términos se rigen por las leyes del Estado de Texas, sin considerar sus principios de conflicto de leyes. Cualquier disputa se resolverá exclusivamente en las cortes estatales o federales ubicadas en el Condado de Cameron, Texas, salvo que la ley exija lo contrario." },

      { type: "h", level: 2, text: "7. Modificaciones" },
      { type: "p", text: "Podemos modificar estos términos en cualquier momento. Los términos actualizados se publicarán en esta página con una nueva fecha efectiva." },

      { type: "h", level: 2, text: "8. Contacto" },
      { type: "ul", items: [
        "Correo: info@pachecocouceiro.com",
        "Teléfono: (956) 541-4141",
        "Dirección: 1390 N Expressway 77 Building 1, Brownsville, TX 78521",
      ]},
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

export default async function TermsPage({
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
