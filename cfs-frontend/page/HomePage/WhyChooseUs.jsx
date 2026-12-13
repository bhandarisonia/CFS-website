"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Users,
  TrendingUp,
} from "lucide-react";
import {
  RevealBox,
  EASE_SMOOTH,
} from "@/components/Common/MotionPrimitives";

const KEY_HIGHLIGHTS = [
  {
    id: "unified",
    icon: Users,
    title: "Unified Finance, IT & Business Support",
    detail:
      "Work with one Noida-based team covering financial loan assistance, custom website and software development, digital marketing, and structured BPO operations.",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Confidential Processes & Lending Guidance",
    detail:
      "Documentation support and lending guidance across partner banks and NBFCs alongside disciplined workflow controls and clear reporting.",
  },
  {
    id: "scale",
    icon: TrendingUp,
    title: "Flexible Support Built Around Your Goals",
    detail:
      "Start with website development, SEO, customer support outsourcing, or business financing assistance and expand as your operational needs evolve.",
  },
];

const IMPACT_METRICS = [
  { value: "Finance", label: "Loan & Capital Support" },
  { value: "IT & Web", label: "Custom Tech Solutions" },
  { value: "BPO", label: "Dedicated Support Desk" },
];

const WhyChooseUs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="relative w-full bg-white py-16 md:py-22 px-5 sm:px-8 md:px-10 overflow-hidden"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* LEFT COLUMN: TEAM VISUAL + IMPACT BAR */}
        <RevealBox className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(16,42,67,0.12)] border border-slate-200/80 group">
            <img
              src="/images/hero-team-innovation.jpg"
              alt="Crossover Fintech Support specialists collaborating in Noida office"
              width={1200}
              height={900}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081626]/85 via-[#081626]/20 to-transparent pointer-events-none" />

            {/* Clean Bottom Impact Metrics Overlay */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 rounded-2xl bg-[#0b1f33]/90 backdrop-blur-md border border-white/15 px-4 py-3.5 sm:px-6 sm:py-4 grid grid-cols-3 gap-3 text-white">
              {IMPACT_METRICS.map((metric) => (
                <div key={metric.label} className="text-center sm:text-left">
                  <p className="text-lg sm:text-2xl font-black text-[#FD741E] leading-tight">
                    {metric.value}
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-300 font-medium">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealBox>

        {/* RIGHT COLUMN: ABOUT CROSSOVER + INTERACTIVE HIGHLIGHTS */}
        <RevealBox delay={0.1} className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-[#FD741E] text-[11px] font-extrabold uppercase tracking-widest">
              About Crossover FinTech
            </span>

            <h2 className="text-2xl sm:text-4xl font-black text-[#102A43] tracking-tight leading-[1.18]">
              One Accountable Partner for{" "}
              <span className="text-[#FD741E]">Tech, Finance &amp; Support</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Instead of coordinating separate IT agencies, accounting firms, and support vendors, Crossover FinTech brings engineering, financial compliance, and 24/7 customer operations together under one SLA-backed roof.
            </p>
          </div>

          {/* Interactive Expandable Highlights */}
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {KEY_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const isOpen = idx === activeIndex;
              return (
                <div key={item.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                          isOpen
                            ? "bg-[#FD741E] text-white shadow-sm"
                            : "bg-slate-100 text-[#102A43] group-hover:bg-orange-50 group-hover:text-[#FD741E]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    <h3 className="m-0 flex-1">
                      <span
                        className={`text-sm sm:text-base font-bold transition-colors ${
                          isOpen
                            ? "text-[#102A43]"
                            : "text-slate-700 group-hover:text-[#FD741E]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </h3>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-400 shrink-0"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                        className="overflow-hidden"
                      >
                        <p className="pl-[50px] pr-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 bg-[#102A43] hover:bg-[#193b5c] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <span>About Our Company</span>
              <ArrowRight className="w-4 h-4 text-[#FD741E] group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#quick-contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FD741E] hover:text-[#e66316] transition-colors px-2 py-2"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </RevealBox>
      </div>
    </section>
  );
};

export default WhyChooseUs;
