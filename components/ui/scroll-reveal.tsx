"use client";

import { motion, type Variants } from "framer-motion";
import {
  REVEAL_VIEWPORT,
  fadeInUp,
  staggerContainer,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  /** Wrap as a stagger container so children with fadeInUp animate in sequence */
  stagger?: boolean;
  as?: "div" | "section" | "ul" | "ol" | "header";
  delay?: number;
};

export function ScrollReveal({
  children,
  variants,
  className,
  stagger,
  as = "div",
  delay,
}: Props) {
  const Component = motion[as] as typeof motion.div;
  const resolved = stagger ? staggerContainer : (variants ?? fadeInUp);
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={resolved}
      transition={delay ? { delay } : undefined}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  variants = fadeInUp,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}) {
  return (
    <motion.div variants={variants} className={cn(className)}>
      {children}
    </motion.div>
  );
}
