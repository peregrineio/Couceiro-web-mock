"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building,
  FileCheck,
  HandHeart,
  Heart,
  Shield,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Briefcase,
  Heart,
  Shield,
  Award,
  ShieldCheck,
  Building,
  FileCheck,
  HandHeart,
};

type Props = {
  icon: string;
  title: string;
  description: string;
  href: string;
  variant?: "light" | "dark";
  cta?: string;
};

export function PracticeAreaCard({
  icon,
  title,
  description,
  href,
  variant = "light",
  cta = "Learn more",
}: Props) {
  const Icon = ICONS[icon] ?? Briefcase;
  const dark = variant === "dark";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={href}
        className={cn(
          "group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border p-7 transition-all duration-300",
          dark
            ? "border-cream/10 bg-cream/[0.03] backdrop-blur-sm hover:border-gold/40 hover:bg-cream/[0.06]"
            : "border-navy/10 bg-white hover:border-gold hover:shadow-[0_24px_48px_-24px_rgba(13,27,62,0.18)]",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-gold transition-transform duration-300 group-hover:scale-y-100",
          )}
        />
        <span
          className={cn(
            "inline-flex h-12 w-12 items-center justify-center rounded-xl",
            dark ? "bg-gold/15 text-gold" : "bg-cream text-navy",
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </span>
        <div className="flex-1">
          <h3
            className={cn(
              "font-display text-xl md:text-2xl",
              dark ? "text-cream" : "text-navy",
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              dark ? "text-cream/70" : "text-text-gray",
            )}
          >
            {description}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] font-medium",
            dark ? "text-gold" : "text-navy",
          )}
        >
          {cta}
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </span>
      </Link>
    </motion.div>
  );
}
