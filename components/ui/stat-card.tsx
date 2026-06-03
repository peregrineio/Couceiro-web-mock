import { cn } from "@/lib/utils";

type Props = {
  value: string;
  label: string;
  className?: string;
  variant?: "dark" | "light";
  helper?: string;
};

export function StatCard({
  value,
  label,
  className,
  variant = "dark",
  helper,
}: Props) {
  const valueColor = variant === "dark" ? "text-gold" : "text-navy";
  const labelColor = variant === "dark" ? "text-cream/80" : "text-text-gray";

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span
        className={cn(
          "font-display text-4xl md:text-5xl leading-none",
          valueColor,
        )}
      >
        {value}
      </span>
      <span
        className={cn(
          "text-[11px] uppercase tracking-[0.32em] font-medium",
          labelColor,
        )}
      >
        {label}
      </span>
      {helper ? (
        <span
          className={cn(
            "text-sm",
            variant === "dark" ? "text-cream/60" : "text-text-gray",
          )}
        >
          {helper}
        </span>
      ) : null}
    </div>
  );
}
