"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Tone = "sky" | "coffee" | "outline-light" | "outline-dark";
type Size = "md" | "lg";

const sizeClass: Record<Size, string> = {
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
};

const toneClass: Record<Tone, string> = {
  sky: "bg-sky text-fcream hover:bg-sky-deep shadow-[var(--shadow-sky)]",
  coffee: "bg-coffee text-fcream hover:bg-coffee-soft",
  "outline-light":
    "bg-transparent text-fcream ring-1 ring-fcream hover:bg-fcream/15",
  "outline-dark":
    "bg-transparent text-coffee ring-1 ring-coffee hover:bg-coffee hover:text-fcream",
};

const MotionLink = motion.create(Link);
const MotionButton = motion.button;

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: Size;
  type?: "button" | "submit";
  tone?: Tone;
  className?: string;
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
};

export function OrangeButton({
  children,
  href,
  onClick,
  size = "lg",
  type = "button",
  tone = "sky",
  className,
  disabled,
  external,
  ariaLabel,
}: Props) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-[8px] font-hanken font-semibold tracking-tight transition-colors",
    sizeClass[size],
    toneClass[tone],
    className,
  );
  const interaction = {
    whileHover: { y: -1 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  } as const;

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={base}
          aria-label={ariaLabel}
          {...interaction}
        >
          {children}
        </motion.a>
      );
    }
    return (
      <MotionLink
        href={href}
        className={base}
        aria-label={ariaLabel}
        {...interaction}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <MotionButton
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        base,
        "disabled:opacity-50 disabled:cursor-not-allowed",
      )}
      aria-label={ariaLabel}
      {...interaction}
    >
      {children}
    </MotionButton>
  );
}
