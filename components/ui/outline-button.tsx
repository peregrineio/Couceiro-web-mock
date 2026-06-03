"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Size = "sm" | "md" | "lg";
type Variant = "dark" | "light";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: Size;
  type?: "button" | "submit";
  className?: string;
  variant?: Variant;
  external?: boolean;
  ariaLabel?: string;
};

const sizeClass: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-7 text-base",
  lg: "h-14 px-9 text-base md:text-lg",
};

function variantClass(variant: Variant) {
  return variant === "dark"
    ? "border-cream/40 text-cream hover:bg-cream hover:text-navy"
    : "border-navy/40 text-navy hover:bg-navy hover:text-cream";
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border bg-transparent font-medium tracking-tight transition-colors";

const MotionLink = motion.create(Link);
const MotionButton = motion.button;

export function OutlineButton({
  children,
  href,
  onClick,
  size = "md",
  type = "button",
  className,
  variant = "light",
  external,
  ariaLabel,
}: Props) {
  const interactionProps = {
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
          aria-label={ariaLabel}
          className={cn(base, sizeClass[size], variantClass(variant), className)}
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
        className={cn(base, sizeClass[size], variantClass(variant), className)}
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
      aria-label={ariaLabel}
      className={cn(base, sizeClass[size], variantClass(variant), className)}
      {...interactionProps}
    >
      {children}
    </MotionButton>
  );
}
