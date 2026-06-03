import type { Metadata } from "next";
import { FIRM, OFFICES, ATTORNEYS, PRACTICE_AREAS } from "@/lib/constants";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pachecocouceiro.com";

export const SITE_NAME = "Pacheco Couceiro Law Firm";

type BuildArgs = {
  title: string;
  description: string;
  path: string;
  lang: "en" | "es";
  image?: string;
};

function normalizePath(path: string): string {
  if (path.startsWith("/")) return path;
  return `/${path}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  lang,
  image,
}: BuildArgs): Metadata {
  const cleanPath = normalizePath(path);
  const enPath = cleanPath.replace(/^\/es(\/|$)/, "/") || "/";
  const esPath = enPath === "/" ? "/es" : `/es${enPath}`;
  const currentPath = lang === "es" ? esPath : enPath;
  const canonical = `${SITE_URL}${currentPath}`;
  const og = image ?? "/og-default.png";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}${enPath}`,
        "es-MX": `${SITE_URL}${esPath}`,
        "x-default": `${SITE_URL}${enPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
      images: [{ url: og }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [og],
    },
  };
}

type Jsonld = Record<string, unknown>;

export function organizationJsonLd(): Jsonld {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE_NAME,
    url: SITE_URL,
    telephone: FIRM.phone,
    email: FIRM.email,
    foundingDate: String(FIRM.founded),
    sameAs: [],
    address: OFFICES.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.address,
      addressLocality: o.city,
      addressRegion: o.state,
      postalCode: o.zip,
      addressCountry: o.country === "Mexico" ? "MX" : "US",
    })),
    areaServed: ["US", "MX"],
    knowsLanguage: ["en", "es", "fr", "it"],
    knowsAbout: PRACTICE_AREAS.map((p) => p.en),
    employee: ATTORNEYS.map((a) => ({
      "@type": "Attorney",
      name: a.name,
      jobTitle: a.title,
      knowsLanguage: a.languages.map((l) => l.slice(0, 2).toLowerCase()),
    })),
  };
}

export function attorneyJsonLd(opts: {
  name: string;
  title: string;
  bars: string[];
  languages: string[];
  email?: string;
  url: string;
}): Jsonld {
  return {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: opts.name,
    jobTitle: opts.title,
    email: opts.email,
    url: opts.url,
    knowsLanguage: opts.languages.map((l) => l.slice(0, 2).toLowerCase()),
    hasCredential: opts.bars.map((b) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Bar Admission",
      name: b,
    })),
    worksFor: { "@type": "LegalService", name: SITE_NAME, url: SITE_URL },
  };
}

export function officeLocalBusinessJsonLd(opts: {
  city: string;
  state: string;
  country?: string;
  address: string;
  zip?: string;
  phone?: string;
  url: string;
}): Jsonld {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${SITE_NAME} — ${opts.city}`,
    url: opts.url,
    telephone: opts.phone ?? FIRM.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: opts.address,
      addressLocality: opts.city,
      addressRegion: opts.state,
      postalCode: opts.zip,
      addressCountry: opts.country === "Mexico" ? "MX" : "US",
    },
    openingHours: "Mo-Su 08:00-18:00",
    parentOrganization: { "@type": "LegalService", name: SITE_NAME, url: SITE_URL },
  };
}

export function faqPageJsonLd(faqs: Array<{ q: string; a: string }>): Jsonld {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function blogPostingJsonLd(opts: {
  title: string;
  description: string;
  authorName: string;
  datePublished: string;
  url: string;
}): Jsonld {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    author: { "@type": "Person", name: opts.authorName },
    datePublished: opts.datePublished,
    url: opts.url,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}
