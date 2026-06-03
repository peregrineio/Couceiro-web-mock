"use client";

import { motion } from "framer-motion";

type Props = {
  items: string[];
  duration?: number;
};

export function MarqueeRow({ items, duration = 32 }: Props) {
  const triple = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max items-center gap-12 whitespace-nowrap will-change-transform"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {triple.map((s, i) => (
          <span
            key={`${s}-${i}`}
            className="font-hanken text-coffee-mute text-[10px] uppercase tracking-[0.32em] font-semibold inline-flex items-center gap-12"
          >
            {s}
            <span
              aria-hidden
              className="h-1 w-1 rounded-full bg-sky shrink-0"
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
