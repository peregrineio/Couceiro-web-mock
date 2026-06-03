"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
  categoryLabel,
} from "@/lib/blog-posts";
import { type Locale, localizedPath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { ATTORNEY_CONTENT } from "@/content/attorneys";

type Props = {
  locale: Locale;
  posts: BlogPost[];
  readWord: string;
};

export function CategoryFilter({ locale, posts, readWord }: Props) {
  const [active, setActive] = useState<"all" | BlogCategory>("all");

  const filtered = useMemo(() => {
    if (active === "all") return posts;
    return posts.filter((p) => p.category === active);
  }, [active, posts]);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    [locale],
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-2">
        {BLOG_CATEGORIES.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setActive(c.slug as "all" | BlogCategory)}
            className={cn(
              "inline-flex items-center rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.22em] transition-colors",
              active === c.slug
                ? "border-gold bg-gold text-navy"
                : "border-navy/15 bg-white text-navy/75 hover:border-gold",
            )}
          >
            {locale === "es" ? c.es : c.en}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filtered.map((p) => {
          const content = locale === "es" ? p.es : p.en;
          const author = ATTORNEY_CONTENT.find((a) => a.slug === p.author);
          return (
            <li key={p.slug}>
              <Link
                href={localizedPath(locale, `/blog/${p.slug}`)}
                className="group block h-full rounded-2xl border border-navy/10 bg-white p-6 transition-all hover:border-gold hover:shadow-[0_24px_48px_-24px_rgba(13,27,62,0.18)]"
              >
                <span className="inline-flex rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.28em] text-gold">
                  {categoryLabel(p.category, locale)}
                </span>
                <h3 className="mt-4 font-display text-xl text-navy leading-tight">
                  {content.title}
                </h3>
                <p className="mt-3 text-sm text-text-gray leading-relaxed line-clamp-3">
                  {content.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-navy/8 pt-4 text-xs text-text-gray">
                  <div>
                    <span className="block">
                      {author?.name ?? p.author}
                    </span>
                    <span className="block text-[10px] uppercase tracking-[0.28em] mt-0.5">
                      {dateFormatter.format(new Date(p.date))} · {p.readMinutes}{" "}
                      {readWord}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-navy/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                    strokeWidth={2}
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
