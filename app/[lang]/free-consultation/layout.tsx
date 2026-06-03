import Link from "next/link";
import { Phone } from "lucide-react";
import { FIRM } from "@/lib/constants";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function FreeConsultLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  return (
    <div className="sobremesa-scope flex flex-1 flex-col bg-fcream">
      <header className="bg-fcream border-b border-rule">
        <nav className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4 lg:px-10">
          <Link
            href={locale === "es" ? "/es" : "/"}
            className="flex items-center gap-2.5 text-coffee"
          >
            <span
              aria-hidden
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky text-fcream text-xs font-bold"
            >
              P
            </span>
            <span
              className="text-[15px] font-semibold tracking-tight font-hanken"
              style={{ letterSpacing: "-0.012em" }}
            >
              Pacheco Couceiro
            </span>
          </Link>
          <a
            href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
            className="inline-flex items-center gap-2 text-sm text-coffee hover:text-sky font-hanken font-medium transition-colors"
            aria-label={dict.cta.callNow}
          >
            <Phone className="h-3.5 w-3.5 text-sky" strokeWidth={2} /> {FIRM.phone}
          </a>
        </nav>
      </header>
      <main id="main" className="flex-1">{children}</main>
      <footer className="bg-fpaper border-t border-rule text-coffee-mute text-xs font-hanken">
        <div className="mx-auto max-w-[1320px] px-6 py-6 lg:px-10 space-y-1">
          <p>{dict.footer.advertising}</p>
          <p className="text-sky-deep font-semibold">{dict.footer.licensed}</p>
          <p>{dict.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
}
