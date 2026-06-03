import Image from "next/image";
import { cn } from "@/lib/utils";

type Aspect = "3/4" | "4/5" | "16/9" | "1/1" | "5/4";
type Tone = "warm" | "olive" | "deep";

const aspectClass: Record<Aspect, string> = {
  "3/4": "aspect-[3/4]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
  "1/1": "aspect-square",
  "5/4": "aspect-[5/4]",
};

const GRADIENT: Record<Tone, string> = {
  // morning — soft cream rising into royal navy
  warm: "linear-gradient(140deg, #F2E9D4 0%, #A9B2D8 38%, #0F1F6B 75%, #0A1450 100%)",
  // olive grove — kept for variety
  olive: "linear-gradient(140deg, #E2E8E2 0%, #B8C7B5 40%, #74774E 75%, #3D462F 100%)",
  // night — royal navy deepening into coffee
  deep: "linear-gradient(140deg, #A9B2D8 0%, #0F1F6B 35%, #0A1450 70%, #1F1714 100%)",
};

type Props = {
  aspect?: Aspect;
  caption?: string;
  src?: string;
  alt?: string;
  tone?: Tone;
  className?: string;
  innerClassName?: string;
  priority?: boolean;
};

export function PhotoFrame({
  aspect = "3/4",
  caption,
  src,
  alt,
  tone = "warm",
  className,
  innerClassName,
  priority,
}: Props) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-coffee shadow-[var(--shadow-photo)]",
          aspectClass[aspect],
          innerClassName,
        )}
        style={src ? undefined : { background: GRADIENT[tone] }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt ?? ""}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
            priority={priority}
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(140% 100% at 80% 10%, rgba(255,255,255,0.40) 0, transparent 55%)",
              }}
            />
            <span className="filmgrain" />
          </>
        )}
      </div>
      {caption ? (
        <figcaption className="font-hanken text-[10px] uppercase tracking-[0.30em] text-coffee-mute font-semibold">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
