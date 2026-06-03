import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/ui/section-label";

type Props = {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  size = "md",
  className,
}: Props) {
  const minH = {
    sm: "min-h-[28vh]",
    md: "min-h-[36vh] lg:min-h-[40vh]",
    lg: "min-h-[48vh] lg:min-h-[60vh]",
  }[size];

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-navy text-cream",
        className,
      )}
    >
      {/* Soft neutral highlight overlays — read as light hitting a wall.
          Tints stay subtle so the Sobremesa coffee+cream feel comes through. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(246,241,232,0.08),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(246,241,232,0.04),transparent_55%)]"
      />
      <div className={cn("relative mx-auto flex w-full max-w-7xl flex-col justify-center px-6 lg:px-10 py-24 lg:py-32", minH)}>
        {eyebrow ? <SectionLabel variant="dark">{eyebrow}</SectionLabel> : null}
        <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight font-medium">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="text-gold italic font-normal">{accent}</span>
            </>
          ) : null}
        </h1>
        {subtitle ? (
          <p className="mt-6 max-w-2xl text-base lg:text-lg text-cream/75 leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
