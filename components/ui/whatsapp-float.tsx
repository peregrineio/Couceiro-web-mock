"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { FIRM } from "@/lib/constants";

type Props = {
  label?: string;
};

export function WhatsAppFloat({
  label = "Chat with us / Chatea con nosotros",
}: Props) {
  return (
    <motion.a
      href={`https://wa.me/${FIRM.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        delay: 2,
        type: "spring",
        stiffness: 220,
        damping: 14,
      }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2.4} />
      <span className="sr-only">{label}</span>
    </motion.a>
  );
}
