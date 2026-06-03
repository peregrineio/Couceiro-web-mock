"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { alternateLocale, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  className?: string;
  variant?: "dark" | "light";
};

function buildPath(pathname: string, target: Locale): string {
  if (pathname === "/" || pathname === "") {
    return target === "en" ? "/" : "/es";
  }
  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");
  const stripped = isSpanish ? pathname.replace(/^\/es/, "") || "/" : pathname;
  if (target === "en") return stripped;
  return stripped === "/" ? "/es" : `/es${stripped}`;
}

export function LanguageToggle({ locale, className, variant = "light" }: Props) {
  const pathname = usePathname() || "/";
  const other = alternateLocale(locale);
  const enHref = buildPath(pathname, "en");
  const esHref = buildPath(pathname, "es");

  const baseChip =
    "inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 text-[11px] font-semibold tracking-[0.18em] transition-colors";

  // dark variant kept for old pages (navy background)
  // light variant is the Sobremesa default (cream background)
  const activeChip =
    variant === "dark"
      ? "bg-gold text-navy"
      : "bg-[color:var(--color-sky)] text-[color:var(--color-fcream)]";
  const inactiveChip =
    variant === "dark"
      ? "text-cream/70 hover:text-cream"
      : "text-[color:var(--color-coffee)]/65 hover:text-[color:var(--color-coffee)]";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full p-1",
        variant === "dark"
          ? "bg-white/5"
          : "bg-[color:var(--color-coffee)]/[0.05]",
        className,
      )}
      role="group"
      aria-label="Language toggle"
    >
      <Link
        href={enHref}
        aria-current={locale === "en" ? "page" : undefined}
        aria-label="View site in English"
        className={cn(baseChip, locale === "en" ? activeChip : inactiveChip)}
      >
        EN
      </Link>
      <Link
        href={esHref}
        aria-current={locale === "es" ? "page" : undefined}
        aria-label="Ver sitio en español"
        className={cn(baseChip, locale === "es" ? activeChip : inactiveChip)}
      >
        ES
      </Link>
      <span className="sr-only">Switch to {other.toUpperCase()}</span>
    </div>
  );
}
