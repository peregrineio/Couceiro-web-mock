import { cn } from "@/lib/utils";

type Props = {
  number: string;
  title: string;
  tone?: "coffee" | "cream";
  className?: string;
};

export function ChapterNo({
  number,
  title,
  tone = "coffee",
  className,
}: Props) {
  const colorClass =
    tone === "cream" ? "text-fcream/70" : "text-coffee-mute";
  return (
    <div
      className={cn(
        "font-hanken flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.32em] font-medium",
        colorClass,
        className,
      )}
    >
      <span className="font-semibold">CHAPTER {number}</span>
      <span aria-hidden className="h-px w-6 bg-current opacity-50" />
      <span>{title}</span>
    </div>
  );
}
