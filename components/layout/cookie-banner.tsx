"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import type { Dictionary } from "@/lib/i18n";

const STORAGE_KEY = "cookie-consent";

type Choice = "accepted" | "rejected" | "partial";

type Props = {
  dict: Dictionary;
};

export function CookieBanner({ dict }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return;
    const gpc =
      "globalPrivacyControl" in navigator &&
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl === true;
    if (gpc) {
      window.localStorage.setItem(STORAGE_KEY, "rejected-gpc");
      return;
    }
    const t = setTimeout(() => setVisible(true), 1000);
    return () => clearTimeout(t);
  }, []);

  const choose = (choice: Choice) => {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label={dict.cookie.title}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-cream/95 px-6 py-5 shadow-[0_-12px_36px_-12px_rgba(13,27,62,0.2)] backdrop-blur"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <div className="flex-1">
              <p className="text-sm font-medium text-navy">{dict.cookie.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-text-gray">
                {dict.cookie.body}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 md:flex-nowrap">
              <button
                type="button"
                onClick={() => choose("rejected")}
                className="text-xs uppercase tracking-[0.28em] text-text-gray hover:text-navy underline-offset-4 hover:underline"
              >
                {dict.cookie.reject}
              </button>
              <OutlineButton
                size="sm"
                variant="light"
                onClick={() => choose("partial")}
              >
                {dict.cookie.manage}
              </OutlineButton>
              <GoldButton size="sm" onClick={() => choose("accepted")}>
                {dict.cookie.accept}
              </GoldButton>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
