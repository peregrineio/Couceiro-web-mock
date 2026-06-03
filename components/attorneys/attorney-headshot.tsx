import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  initials: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  src?: string;
  alt?: string;
};

const sizeClass = {
  sm: "text-3xl",
  md: "text-5xl",
  lg: "text-6xl lg:text-7xl",
};

export function AttorneyHeadshot({
  initials,
  className,
  size = "md",
  src,
  alt,
}: Props) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/30 bg-navy",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(246,241,232,0.18),transparent_55%)]"
          />
          <div
            aria-hidden
            className="absolute inset-2 rounded-xl border border-gold/30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={cn(
                "font-display text-cream/90 tracking-[0.05em]",
                sizeClass[size],
              )}
            >
              {initials}
            </span>
          </div>
          <span className="absolute right-3 bottom-3 text-[9px] uppercase tracking-[0.32em] text-gold/70">
            Pacheco · Couceiro
          </span>
        </>
      )}
    </div>
  );
}
