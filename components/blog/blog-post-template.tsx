import Link from "next/link";
import {
  BLOG_POSTS,
  type BlogBlock,
  type BlogPost,
  categoryLabel,
} from "@/lib/blog-posts";
import { ATTORNEY_CONTENT } from "@/content/attorneys";
import { type Locale, localizedPath } from "@/lib/i18n";
import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { GoldButton } from "@/components/ui/gold-button";
import { AttorneyHeadshot } from "@/components/attorneys/attorney-headshot";
import { JsonLd } from "@/components/seo/json-ld";
import { blogPostingJsonLd, SITE_URL } from "@/lib/seo";

type Props = {
  post: BlogPost;
  locale: Locale;
};

const COPY = {
  en: {
    related: "Related posts",
    cta: "Schedule a consultation",
    ctaSub: "Tell us about your situation. First consultation is free.",
    consult: "Free consultation",
    categories: "Categories",
    disclaimer:
      "This article is for informational purposes only and does not constitute legal advice. Immigration law is complex and fact-specific. Contact us for a free consultation to discuss your individual situation.",
    readMore: "Continue reading",
    by: "By",
    read: "min read",
  },
  es: {
    related: "Artículos relacionados",
    cta: "Agendar una consulta",
    ctaSub: "Cuéntenos su situación. La primera consulta es gratuita.",
    consult: "Consulta gratis",
    categories: "Categorías",
    disclaimer:
      "Este artículo es solo para fines informativos y no constituye asesoramiento legal. La inmigración es compleja y específica al caso. Contáctenos para una consulta gratuita.",
    readMore: "Seguir leyendo",
    by: "Por",
    read: "min de lectura",
  },
} as const;

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "p")
    return (
      <p className="text-text-gray leading-relaxed text-base lg:text-lg">
        {block.text}
      </p>
    );
  if (block.type === "h")
    return block.level === 2 ? (
      <h2 className="font-display text-2xl lg:text-3xl text-navy mt-8">
        {block.text}
      </h2>
    ) : (
      <h3 className="font-display text-xl text-navy mt-6">{block.text}</h3>
    );
  if (block.type === "ul")
    return (
      <ul className="space-y-2 pl-1">
        {block.items.map((i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm lg:text-base text-navy/85"
          >
            <span
              aria-hidden
              className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-gold shrink-0"
            />
            {i}
          </li>
        ))}
      </ul>
    );
  if (block.type === "ol")
    return (
      <ol className="space-y-2 pl-1 counter-reset:steps">
        {block.items.map((i, idx) => (
          <li
            key={i}
            className="flex items-start gap-3 text-sm lg:text-base text-navy/85"
          >
            <span className="font-display text-gold w-6 shrink-0">
              0{idx + 1}
            </span>
            {i}
          </li>
        ))}
      </ol>
    );
  return (
    <aside
      className={
        block.tone === "warning"
          ? "my-6 rounded-2xl border-l-4 border-warning bg-warning/10 p-5 text-sm leading-relaxed text-navy"
          : "my-6 rounded-2xl border-l-4 border-gold bg-cream-dark/40 p-5 text-sm leading-relaxed text-navy"
      }
    >
      {block.text}
    </aside>
  );
}

export function BlogPostTemplate({ post, locale }: Props) {
  const t = COPY[locale];
  const content = locale === "es" ? post.es : post.en;
  const author = ATTORNEY_CONTENT.find((a) => a.slug === post.author);
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const dateFormatter = new Intl.DateTimeFormat(
    locale === "es" ? "es-MX" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  const postUrl = `${SITE_URL}${localizedPath(locale, `/blog/${post.slug}`)}`;

  return (
    <>
      <JsonLd
        id={`post-${post.slug}-ld`}
        data={blogPostingJsonLd({
          title: content.title,
          description: content.excerpt,
          authorName: author?.name ?? post.author,
          datePublished: post.date,
          url: postUrl,
        })}
      />
      <PageHero
        eyebrow={`${categoryLabel(post.category, locale)} · ${post.readMinutes} ${t.read}`}
        title={content.title}
        subtitle={`${t.by} ${author?.name ?? post.author} · ${dateFormatter.format(new Date(post.date))}`}
        size="sm"
      />

      <SectionWrapper bg="cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8 space-y-5">
            {content.body.map((b, idx) => (
              <Block key={idx} block={b} />
            ))}

            {author ? (
              <section className="mt-12 grid grid-cols-[120px_1fr] gap-5 rounded-2xl border border-navy/10 bg-white p-5 lg:p-6">
                <AttorneyHeadshot initials={author.initials} size="sm" />
                <div>
                  <p className="font-display text-lg text-navy">
                    {author.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.28em] text-text-gray mt-1">
                    {locale === "es" ? author.title_es : author.title_en}
                  </p>
                  <p className="mt-3 text-sm text-text-gray leading-relaxed">
                    {(locale === "es" ? author.bio_es : author.bio_en)[0]}
                  </p>
                  <Link
                    href={localizedPath(locale, `/attorneys/${author.slug}`)}
                    className="mt-3 inline-flex text-xs uppercase tracking-[0.28em] font-medium text-navy hover:text-gold"
                  >
                    {t.readMore} →
                  </Link>
                </div>
              </section>
            ) : null}

            <p className="mt-10 text-xs leading-relaxed text-text-gray border-t border-navy/10 pt-6">
              {t.disclaimer}
            </p>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="rounded-2xl border border-navy/10 bg-navy text-cream p-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                {t.cta}
              </p>
              <p className="text-sm text-cream/80 leading-relaxed">
                {t.ctaSub}
              </p>
              <GoldButton
                href={localizedPath(locale, "/contact")}
                size="md"
                className="w-full"
              >
                {t.consult}
              </GoldButton>
            </div>

            {related.length ? (
              <div className="rounded-2xl border border-navy/10 bg-white p-6 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
                  {t.related}
                </p>
                <ul className="space-y-3">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={localizedPath(locale, `/blog/${r.slug}`)}
                        className="block text-sm text-navy/85 hover:text-gold"
                      >
                        {(locale === "es" ? r.es : r.en).title}
                        <span className="block text-[10px] uppercase tracking-[0.28em] text-text-gray mt-1">
                          {categoryLabel(r.category, locale)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </SectionWrapper>
    </>
  );
}
