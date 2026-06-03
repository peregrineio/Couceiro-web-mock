import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  href: string;
  external?: boolean;
  className?: string;
};

export function QuietLink({ children, href, external, className }: Props) {
  const cls = cn(
    "group relative inline-flex items-center gap-1.5 font-hanken font-semibold transition-colors hover:text-sky",
    className,
  );
  const underline = (
    <span
      aria-hidden
      className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-300 group-hover:scale-x-50"
    />
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
        {underline}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {underline}
    </Link>
  );
}
