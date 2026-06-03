import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  variant?: "dark" | "light";
  className?: string;
};

export function SectionLabel({ children, variant = "light", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] font-medium",
        variant === "dark" ? "text-gold" : "text-navy/70",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-8",
          variant === "dark" ? "bg-gold/50" : "bg-navy/30",
        )}
      />
      {children}
    </span>
  );
}
