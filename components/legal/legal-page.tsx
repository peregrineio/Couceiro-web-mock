import { PageHero } from "@/components/shared/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import type { Locale } from "@/lib/i18n";

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h"; level: 2 | 3; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; text: string };

type Props = {
  title: string;
  subtitle: string;
  eyebrow: string;
  blocks: LegalBlock[];
  updated: string;
  updatedLabel: string;
  locale: Locale;
};

function Block({ b }: { b: LegalBlock }) {
  if (b.type === "p")
    return (
      <p className="text-text-gray leading-relaxed text-base">{b.text}</p>
    );
  if (b.type === "h")
    return b.level === 2 ? (
      <h2 className="font-display text-2xl lg:text-3xl text-navy mt-10">
        {b.text}
      </h2>
    ) : (
      <h3 className="font-display text-lg text-navy mt-6">{b.text}</h3>
    );
  if (b.type === "ul")
    return (
      <ul className="space-y-1.5 pl-4 list-disc text-sm text-navy/85 marker:text-gold">
        {b.items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    );
  if (b.type === "ol")
    return (
      <ol className="space-y-1.5 pl-4 list-decimal text-sm text-navy/85 marker:text-gold">
        {b.items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ol>
    );
  return (
    <aside className="my-6 rounded-2xl border-l-4 border-gold bg-cream-dark/40 p-5 text-sm leading-relaxed text-navy">
      {b.text}
    </aside>
  );
}

export function LegalPage({
  title,
  subtitle,
  eyebrow,
  blocks,
  updated,
  updatedLabel,
}: Props) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        size="sm"
      />
      <SectionWrapper bg="cream">
        <div className="mx-auto max-w-3xl space-y-5">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold">
            {updatedLabel}: {updated}
          </p>
          {blocks.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
