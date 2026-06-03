"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { FIRM, PRACTICE_AREAS } from "@/lib/constants";
import {
  type Dictionary,
  type Locale,
  localizedPath,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "./language-toggle";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

type NavItem = {
  label: string;
  href: string;
  dropdown?: Array<{ label: string; href: string; situation?: string }>;
};

function buildNav(locale: Locale, dict: Dictionary): NavItem[] {
  const areas = PRACTICE_AREAS.map((p) => ({
    label: locale === "es" ? p.es : p.en,
    href: localizedPath(locale, `/practice-areas/${p.slug}`),
    situation: locale === "es" ? p.situation_es : p.situation_en,
  }));

  return [
    {
      label: dict.nav.practice,
      href: localizedPath(locale, "/practice-areas"),
      dropdown: areas,
    },
    { label: dict.nav.attorneys, href: localizedPath(locale, "/attorneys") },
    { label: dict.nav.about, href: localizedPath(locale, "/about") },
    { label: dict.nav.offices, href: localizedPath(locale, "/offices") },
    { label: dict.nav.blog, href: localizedPath(locale, "/blog") },
    { label: dict.nav.contact, href: localizedPath(locale, "/contact") },
  ];
}

export function Navbar({ locale, dict }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAreasOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const nav = buildNav(locale, dict);
  const homeHref = localizedPath(locale, "/");
  const contactHref = localizedPath(locale, "/contact");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "bg-fcream/95 backdrop-blur-md border-b border-[color:var(--color-rule)] shadow-[0_4px_24px_-12px_rgba(31,23,20,0.10)]"
          : "bg-fcream border-b border-[color:var(--color-rule)]",
      )}
      style={{ fontFamily: "var(--font-hanken)" }}
    >
      <nav
        className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-6 py-4 lg:px-10"
        aria-label="Primary"
      >
        <Link
          href={homeHref}
          className="flex items-center gap-2.5 text-[color:var(--color-coffee)]"
          aria-label={FIRM.name}
        >
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-sky)] text-[color:var(--color-fcream)] text-xs font-bold tracking-tight"
          >
            P
          </span>
          <span
            className="text-[15px] font-semibold tracking-tight"
            style={{ letterSpacing: "-0.012em" }}
          >
            <span className="hidden sm:inline">Pacheco Couceiro</span>
            <span className="sm:hidden">Pacheco · Couceiro</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-7 text-[14px] font-medium">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== homeHref && pathname.startsWith(item.href));
            if (item.dropdown) {
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setAreasOpen(true)}
                  onMouseLeave={() => setAreasOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 py-2 text-[color:var(--color-coffee)]/85 transition-colors hover:text-[color:var(--color-sky)]",
                      active && "text-[color:var(--color-coffee)]",
                    )}
                  >
                    {item.label}
                  </Link>
                  <AnimatePresence>
                    {areasOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full z-40 mt-3 w-[520px] -translate-x-1/2 rounded-[12px] border border-[color:var(--color-rule)] bg-[color:var(--color-fcream)] p-3 shadow-[0_24px_48px_-24px_rgba(31,23,20,0.25)]"
                      >
                        <div className="grid grid-cols-2 gap-1">
                          {item.dropdown.map((d) => (
                            <Link
                              key={d.href}
                              href={d.href}
                              className="group rounded-[8px] px-3 py-2.5 transition-colors hover:bg-[color:var(--color-fpaper)]"
                            >
                              <span className="block text-[14px] text-[color:var(--color-coffee)] font-medium group-hover:text-[color:var(--color-sky)]">
                                {d.label}
                              </span>
                              {d.situation ? (
                                <span className="mt-0.5 block text-[11px] text-[color:var(--color-coffee-mute)]">
                                  {d.situation}
                                </span>
                              ) : null}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            }
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative inline-block py-2 text-[color:var(--color-coffee)]/85 transition-colors hover:text-[color:var(--color-sky)]",
                    active && "text-[color:var(--color-coffee)]",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "block h-px bg-[color:var(--color-sky)] transition-all duration-300",
                      active ? "w-full" : "w-0",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageToggle locale={locale} variant="light" />
          <a
            href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
            className="inline-flex items-center gap-2 text-[14px] text-[color:var(--color-coffee)] hover:text-[color:var(--color-sky)] transition-colors font-medium"
          >
            <Phone className="h-3.5 w-3.5 text-[color:var(--color-sky)]" strokeWidth={2} />
            {FIRM.phone}
          </a>
          <Link
            href={contactHref}
            className="inline-flex h-10 items-center justify-center rounded-[8px] bg-[color:var(--color-sky)] px-5 text-[14px] font-semibold text-[color:var(--color-fcream)] transition-colors hover:bg-[color:var(--color-sky-deep)] shadow-[0_10px_20px_-10px_rgba(77,126,156,0.55)]"
          >
            {dict.nav.consultation}
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <a
            href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
            aria-label={dict.cta.callNow}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-rule)] text-[color:var(--color-sky)]"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
          </a>
          <LanguageToggle locale={locale} variant="light" />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-rule)] text-[color:var(--color-coffee)]"
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-[color:var(--color-fcream)] text-[color:var(--color-coffee)]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[color:var(--color-rule)]">
              <Link
                href={homeHref}
                className="flex items-center gap-2.5"
                onClick={() => setMobileOpen(false)}
              >
                <span
                  aria-hidden
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-sky)] text-[color:var(--color-fcream)] text-xs font-bold"
                >
                  P
                </span>
                <span className="text-[15px] font-semibold tracking-tight">
                  Pacheco Couceiro
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-rule)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-8">
              <ul className="flex flex-col gap-3">
                {nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="block py-2 text-2xl font-semibold tracking-tight"
                      style={{ letterSpacing: "-0.020em" }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.dropdown ? (
                      <ul className="ml-3 mt-1 mb-3 space-y-1 border-l border-[color:var(--color-rule)] pl-4 text-sm text-[color:var(--color-coffee-mute)]">
                        {item.dropdown.map((d) => (
                          <li key={d.href}>
                            <Link
                              href={d.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1.5 hover:text-[color:var(--color-sky)]"
                            >
                              {d.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[color:var(--color-rule)] px-6 py-6 space-y-4 bg-[color:var(--color-fpaper)]">
              <a
                href={`tel:${FIRM.phone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-2 text-[color:var(--color-coffee)] font-semibold"
              >
                <Phone className="h-4 w-4 text-[color:var(--color-sky)]" /> {FIRM.phone}
              </a>
              <Link
                href={contactHref}
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center rounded-[8px] bg-[color:var(--color-sky)] py-3 text-[15px] font-semibold text-[color:var(--color-fcream)] hover:bg-[color:var(--color-sky-deep)] transition-colors"
              >
                {dict.nav.consultation}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
