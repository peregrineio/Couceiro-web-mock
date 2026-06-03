"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Item = {
  q: string;
  a: string;
};

type Props = {
  items: Item[];
  variant?: "light" | "dark";
  className?: string;
};

export function Accordion({ items, variant = "light", className }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const dark = variant === "dark";
  return (
    <ul
      className={cn(
        "divide-y rounded-2xl border",
        dark
          ? "divide-cream/10 border-cream/10 bg-white/[0.03]"
          : "divide-navy/10 border-navy/10 bg-white",
        className,
      )}
    >
      {items.map((item, idx) => {
        const open = openIdx === idx;
        return (
          <li key={item.q}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? null : idx)}
              className={cn(
                "flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors",
                dark
                  ? "text-cream hover:text-gold"
                  : "text-navy hover:text-gold",
              )}
            >
              <span className="font-display text-base lg:text-lg leading-snug">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform",
                  open && "rotate-180",
                  dark ? "text-gold" : "text-navy/60",
                )}
                strokeWidth={2}
              />
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "px-5 pb-5 text-sm leading-relaxed",
                      dark ? "text-cream/75" : "text-text-gray",
                    )}
                  >
                    {item.a}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
