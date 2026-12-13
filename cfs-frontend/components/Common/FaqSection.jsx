"use client";
import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_SMOOTH } from "@/components/Common/MotionPrimitives";

/**
 * Reusable accessible FAQ accordion matching the site's navy and orange branding.
 */
export default function FaqSection({
  title = "Frequently Asked Questions",
  subtitle = "",
  faqs = [],
  className = "",
}) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs.length) return null;

  return (
    <section
      className={`w-full py-12 md:py-16 px-4 sm:px-6 md:px-10 bg-slate-50 ${className}`}
      suppressHydrationWarning
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 md:mb-10 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-[#FD741E] text-[11px] font-extrabold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#102A43] tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border bg-white transition-colors ${
                  isOpen
                    ? "border-[#FD741E]/40 shadow-md"
                    : "border-slate-200/80 shadow-sm"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#102A43]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#FD741E] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
