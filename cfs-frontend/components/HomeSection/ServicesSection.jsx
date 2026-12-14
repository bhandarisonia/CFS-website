"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { ourService } from "@/utils/Utils";
import { ServiceCard } from "../Cards/Cards";
import {
  RevealBox,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "@/components/Common/MotionPrimitives";

const FEATURED_SOLUTIONS_LINKS = [
  { label: "Financial Solutions", href: "/financial-solutions" },
  { label: "Personal Loan", href: "/services/personal-loan" },
  { label: "Home Loan", href: "/services/home-loan" },
  { label: "Business Loan", href: "/services/business-loan" },
  { label: "Loan Against Property", href: "/services/property-loan" },
  { label: "Car Loan", href: "/services/vehicle-loan" },
  { label: "Used Car Loan", href: "/services/used-car-loan" },
  { label: "IT Company in Noida", href: "/technical-services" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "SEO Services", href: "/services/seo" },
  { label: "Business Support & BPO", href: "/business-support" },
  { label: "CRM Management", href: "/services/CRM-Management-and-Reporting" },
];

const ServicesSection = () => {
  return (
    <section
      className="relative w-full bg-gradient-to-b from-[#0b1f33] via-[#102A43] to-[#081726] py-12 md:py-16 px-5 sm:px-8 md:px-10 overflow-hidden"
      suppressHydrationWarning
    >
      {/* Subtle Brand Ambient Glows */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#FD741E]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section Matching Site Theme */}
        <RevealBox className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 md:mb-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-orange-300 text-[11px] font-extrabold uppercase tracking-widest">
              <Layers className="w-3.5 h-3.5 text-[#FD741E]" />
              Our Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              What Are You <span className="text-[#FD741E]">Here For?</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
              Crossover FinTech is here to help. Choose from our specialized
              services designed to scale your business.
            </p>
          </div>

          <Link
            href="/services"
            className="w-fit inline-flex items-center gap-2 bg-[#FD741E] hover:bg-[#e66316] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-[0_8px_24px_rgba(253,116,30,0.3)] hover:-translate-y-0.5 transition-all duration-200 shrink-0 group"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealBox>

        {/* Full 3x2 Grid - All Services Visible in One Screen */}
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          {ourService.map((item, idx) => (
            <motion.div
              key={item.link || idx}
              variants={fadeUpItem(20, 0.5)}
              className="h-full"
            >
              <ServiceCard {...item} />
            </motion.div>
          ))}
        </motion.div>

        {/* Contextual Internal Links to Core Verticals & Loan Pages */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2.5">
          {FEATURED_SOLUTIONS_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-[#FD741E] border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
