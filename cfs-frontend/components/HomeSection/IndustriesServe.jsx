"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Landmark,
  Building,
  ShoppingBag,
  ArrowRight,
  Globe,
  Cpu,
} from "lucide-react";
import {
  RevealBox,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "@/components/Common/MotionPrimitives";

const INDUSTRY_LIST = [
  {
    id: "01",
    title: "Technology & IT",
    icon: Cpu,
    desc: "Architecting high-performance digital systems, cloud infrastructure, and enterprise software solutions.",
    href: "/industries",
  },
  {
    id: "02",
    title: "E-Commerce",
    icon: ShoppingBag,
    desc: "Optimizing retail operations and customer engagement through precision digital strategies.",
    href: "/industries",
  },
  {
    id: "03",
    title: "Banking & Finance",
    icon: Landmark,
    desc: "Empowering financial institutions with secure, scalable, and efficient operational support.",
    href: "/industries",
  },
  {
    id: "04",
    title: "Real Estate",
    icon: Building,
    desc: "Simplifying property management and financial tracking with smart business solutions.",
    href: "/industries",
  },
];

const IndustriesServe = () => {
  return (
    <section
      className="relative w-full py-14 md:py-20 px-5 sm:px-8 md:px-10 bg-gradient-to-b from-[#0b1f33] via-[#102A43] to-[#081726] overflow-hidden"
      suppressHydrationWarning
    >
      {/* Subtle Brand Ambient Glow */}
      <div className="absolute -top-24 -right-24 w-[460px] h-[460px] bg-[#FD741E]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[420px] h-[420px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <RevealBox className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-orange-300 text-[11px] font-extrabold uppercase tracking-widest">
              <Globe className="w-3.5 h-3.5 text-[#FD741E]" />
              Cross-Sector Expertise
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-[42px] font-black text-white tracking-tight leading-tight">
              Industries We <span className="text-[#FD741E]">Empower</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We bring specialized domain expertise and reliable execution across high-growth sectors, solving complex operational and technical challenges.
            </p>
          </div>

          <Link
            href="/industries"
            className="w-fit inline-flex items-center gap-2.5 bg-[#FD741E] hover:bg-[#e66316] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-[0_8px_24px_rgba(253,116,30,0.3)] hover:-translate-y-0.5 transition-all duration-200 shrink-0 group"
          >
            <span>View All Industries</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealBox>

        {/* Industry Grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
        >
          {INDUSTRY_LIST.map((ind) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.id}
                variants={fadeUpItem(20, 0.5)}
                className="h-full"
              >
                <Link
                  href={ind.href}
                  className="group flex flex-col h-full rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] backdrop-blur-md p-6 border border-white/10 hover:border-[#FD741E]/50 hover:-translate-y-1.5 transition-all duration-300 shadow-lg"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#FD741E]/15 border border-[#FD741E]/30 text-[#FD741E] group-hover:bg-[#FD741E] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-black text-white/25 group-hover:text-[#FD741E]/70 transition-colors">
                      {ind.id}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#FD741E] transition-colors mb-2 leading-snug">
                    {ind.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 flex-grow">
                    {ind.desc}
                  </p>

                  <div className="pt-3 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-bold text-orange-300 group-hover:text-[#FD741E] transition-colors">
                    <span>Explore Sector</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default IndustriesServe;
