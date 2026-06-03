"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Size = "sm" | "md" | "lg";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: Size;
  type?: "button" | "submit";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  disabled?: boolean;
};

const sizeClass: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-7 text-base",
  lg: "h-14 px-9 text-base md:text-lg",
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-gold text-navy font-medium tracking-tight shadow-[var(--shadow-sky,0_8px_24px_-12px_rgba(184,149,106,0.6))] transition-shadow hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed";

const MotionLink = motion.create(Link);
const MotionButton = motion.button;

export function GoldButton({
  children,
  href,
  onClick,
  size = "md",
  type = "button",
  className,
  external,
  ariaLabel,
  disabled,
}: Props) {
  const interactionProps = {
    whileHover: { scale: 1.02, y: -1 },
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
          aria-label={ariaLabel}
          className={cn(base, sizeClass[size], className)}
          {...interactionProps}
        >
          {children}
        </motion.a>
      );
    }
    return (
      <MotionLink
        href={href}
        aria-label={ariaLabel}
        className={cn(base, sizeClass[size], className)}
        {...interactionProps}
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
      aria-label={ariaLabel}
      className={cn(base, sizeClass[size], className)}
      {...interactionProps}
    >
      {children}
    </MotionButton>
  );
}
