import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { FIRM, OFFICES, PRACTICE_AREAS } from "@/lib/constants";
import {
  type Dictionary,
  type Locale,
  localizedPath,
} from "@/lib/i18n";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: Props) {
  const quickLinks = [
    { label: dict.nav.practice, href: localizedPath(locale, "/practice-areas") },
    { label: dict.nav.attorneys, href: localizedPath(locale, "/attorneys") },
    { label: dict.nav.about, href: localizedPath(locale, "/about") },
    { label: dict.nav.contact, href: localizedPath(locale, "/contact") },
    { label: dict.nav.blog, href: localizedPath(locale, "/blog") },
    { label: dict.footer.fraudLink, href: localizedPath(locale, "/fraud-prevention") },
  ];

  return (
    <footer
      className="relative bg-[color:var(--color-fpaper)] text-[color:var(--color-coffee)] border-t border-[color:var(--color-rule)]"
      style={{ fontFamily: "var(--font-hanken)" }}
    >
      <div className="relative mx-auto w-full max-w-[1320px] px-6 lg:px-12 pt-20 pb-10">
        {/* Top row — brand + CTA */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between border-b border-[color:var(--color-rule)] pb-12 mb-12">
          <div className="flex flex-col gap-5 max-w-md">
            <Link
              href={localizedPath(locale, "/")}
              className="inline-flex items-center gap-2.5"
            >
              <span
                aria-hidden
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-sky)] text-[color:var(--color-fcream)] text-xs font-bold"
              >
                P
              </span>
              <span
                className="text-[15px] font-semibold tracking-tight"
                style={{ letterSpacing: "-0.012em" }}
              >
                Pacheco Couceiro
              </span>
            </Link>
            <p className="text-[15px] leading-relaxed text-[color:var(--color-coffee-soft)]">
              {dict.footer.tagline}
            </p>
            <a
              href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
              className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-[color:var(--color-coffee)] hover:text-[color:var(--color-sky)] transition-colors w-fit"
            >
              <Phone className="h-4 w-4 text-[color:var(--color-sky)]" /> {FIRM.phone}
            </a>
          </div>

          <Link
            href={localizedPath(locale, "/contact")}
            className="inline-flex h-12 items-center justify-center rounded-[8px] bg-[color:var(--color-sky)] px-6 text-[14px] font-semibold text-[color:var(--color-fcream)] transition-colors hover:bg-[color:var(--color-sky-deep)] shadow-[0_14px_28px_-14px_rgba(77,126,156,0.45)] w-fit"
          >
            {dict.nav.consultation}
          </Link>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[color:var(--color-sky-deep)]">
              {dict.footer.navHeading}
            </h3>
            <ul className="flex flex-col gap-2 text-[14px]">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[color:var(--color-coffee)] hover:text-[color:var(--color-sky)] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[color:var(--color-sky-deep)]">
              {dict.nav.practice}
            </h3>
            <ul className="flex flex-col gap-2 text-[14px]">
              {PRACTICE_AREAS.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={localizedPath(locale, `/practice-areas/${p.slug}`)}
                    className="text-[color:var(--color-coffee)] hover:text-[color:var(--color-sky)] transition-colors"
                  >
                    {locale === "es" ? p.es : p.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[color:var(--color-sky-deep)]">
              {dict.footer.officesHeading}
            </h3>
            <ul className="grid grid-cols-1 gap-4 text-[13px]">
              {OFFICES.map((o) => (
                <li key={o.slug} className="space-y-1">
                  <span className="block font-semibold text-[color:var(--color-coffee)]">
                    {o.city}
                    {o.label ? (
                      <span className="ml-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--color-sky-deep)] font-semibold">
                        {o.label}
                      </span>
                    ) : null}
                  </span>
                  <span className="block text-[12px] leading-relaxed text-[color:var(--color-coffee-mute)]">
                    {o.address}
                  </span>
                  {o.phone ? (
                    <a
                      href={`tel:${o.phone.replace(/[^0-9+]/g, "")}`}
                      className="block text-[12px] text-[color:var(--color-coffee-mute)] hover:text-[color:var(--color-sky)] transition-colors"
                    >
                      {o.phone}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[color:var(--color-sky-deep)]">
              {dict.footer.contactHeading}
            </h3>
            <ul className="flex flex-col gap-2.5 text-[14px]">
              <li>
                <a
                  href={`mailto:${FIRM.email}`}
                  className="inline-flex items-center gap-2 text-[color:var(--color-coffee)] hover:text-[color:var(--color-sky)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[color:var(--color-sky)]" />
                  {FIRM.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${FIRM.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[color:var(--color-coffee)] hover:text-[color:var(--color-sky)] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[color:var(--color-sky)]" />
                  WhatsApp +1 956-518-1818
                </a>
              </li>
              <li className="mt-3 text-[10px] uppercase tracking-[0.32em] font-semibold text-[color:var(--color-coffee-mute)]">
                {dict.labels.hours}: {FIRM.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance strip */}
        <div className="mt-16 border-t border-[color:var(--color-rule)] pt-8 space-y-3 text-[12px] text-[color:var(--color-coffee-mute)] leading-relaxed">
          <p>{dict.footer.advertising}</p>
          <p className="text-[color:var(--color-sky-deep)] font-semibold">
            {dict.footer.licensed}
          </p>
          <p>
            Pacheco Couceiro Law Firm does not guarantee outcomes. Past results
            do not predict future results. Submitting a form on this site does
            not create an attorney-client relationship.
          </p>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-4 border-t border-[color:var(--color-rule)] pt-6 text-[11px] text-[color:var(--color-coffee-mute)] md:flex-row md:items-center md:justify-between">
          <span>{dict.footer.rights}</span>
          <ul className="flex flex-wrap items-center gap-4">
            <li>
              <Link
                href={localizedPath(locale, "/privacy")}
                className="hover:text-[color:var(--color-sky)] transition-colors"
              >
                {dict.footer.privacy}
              </Link>
            </li>
            <li>
              <Link
                href={localizedPath(locale, "/terms")}
                className="hover:text-[color:var(--color-sky)] transition-colors"
              >
                {dict.footer.terms}
              </Link>
            </li>
            <li>
              <Link
                href={localizedPath(locale, "/fraud-prevention")}
                className="hover:text-[color:var(--color-sky)] transition-colors"
              >
                {dict.footer.fraudLink}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
