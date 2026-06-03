import { cn } from "@/lib/utils";

type Tone = "coffee" | "cream" | "sky" | "olive";

const toneClass: Record<Tone, string> = {
  coffee: "text-coffee-mute",
  cream: "text-fcream/80",
  sky: "text-sky",
  olive: "text-olive",
};

type Props = {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
};

export function Eyebrow({ children, tone = "coffee", className }: Props) {
  return (
    <span
      className={cn(
        "font-hanken text-[10px] font-semibold uppercase tracking-[0.32em] leading-none",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
