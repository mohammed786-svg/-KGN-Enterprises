"use client";

import { business } from "@/lib/data";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function WhatsAppFloat() {
  const className =
    "inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg";

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.1, type: "spring", stiffness: 220, damping: 16 }}
      whileHover={{ scale: 1.05 }}
    >
      {business.whatsappUrl ? (
        <a
          href={`${business.whatsappUrl}?text=${encodeURIComponent(
            `Hello ${business.name}, I would like to enquire about silica sand supply.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          aria-label="WhatsApp enquiry"
        >
          <MessageCircle className="size-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      ) : (
        <Link href="/contact" className={className} aria-label="Enquire">
          <MessageCircle className="size-5" />
          <span className="hidden sm:inline">Enquire</span>
        </Link>
      )}
    </motion.div>
  );
}
