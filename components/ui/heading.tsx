import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  italicAccent?: string;
  accentTone?: "gold" | "cream";
};

const sizeBy = {
  h1: "text-4xl md:text-5xl lg:text-6xl leading-[1.05]",
  h2: "text-3xl md:text-4xl lg:text-5xl leading-tight",
  h3: "text-2xl md:text-3xl leading-snug",
  h4: "text-xl md:text-2xl leading-snug",
} as const;

export function Heading({
  children,
  as: As = "h2",
  className,
  italicAccent,
  accentTone = "gold",
}: Props) {
  return (
    <As
      className={cn(
        "font-display font-bold tracking-tight",
        sizeBy[As],
        className,
      )}
    >
      {children}
      {italicAccent ? (
        <>
          {" "}
          <span
            className={cn(
              "italic font-normal",
              accentTone === "gold" ? "text-gold" : "text-cream/90",
            )}
          >
            {italicAccent}
          </span>
        </>
      ) : null}
    </As>
  );
}
