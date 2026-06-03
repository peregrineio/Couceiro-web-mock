"use client";

import { MotionConfig } from "framer-motion";

type Props = { children: React.ReactNode };

/**
 * Forces Framer Motion to respect the OS-level prefers-reduced-motion setting
 * site-wide. When the user has reduced motion enabled, transitions become
 * instantaneous instead of animating.
 */
export function MotionConfigProvider({ children }: Props) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
