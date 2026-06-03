import { cn } from "@/lib/utils";

type Bg = "cream" | "navy" | "white" | "navy-section" | "navy-dark";

type Props = {
  children: React.ReactNode;
  bg?: Bg;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** When true, removes default vertical padding */
  flush?: boolean;
};

const bgClass: Record<Bg, string> = {
  cream: "bg-cream text-navy",
  white: "bg-white text-navy",
  navy: "bg-navy text-cream",
  "navy-section": "bg-navy-section text-cream",
  "navy-dark": "bg-navy-dark text-cream",
};

export function SectionWrapper({
  children,
  bg = "cream",
  id,
  className,
  containerClassName,
  flush,
}: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full",
        bgClass[bg],
        !flush && "py-20 lg:py-28",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-7xl px-6 lg:px-10",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
