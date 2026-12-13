"use client";
import React from "react";
import { motion } from "framer-motion";
import { MdKeyboardArrowRight } from "react-icons/md";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import { VIEWPORT_ONCE, EASE_SMOOTH } from "@/components/Common/MotionPrimitives";

const CTA = ({
  backgroundImage = "https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496531/cfs_assets/CTA.jpg",
  titlePart1 = "Smart IT, Finance &",
  highlightedText = "BPO Solutions",
  titlePart2 = "That Drive Growth",
  subtitle = "We deliver scalable IT services, secure financial solutions, and reliable BPO support to help businesses grow faster.",
  primaryBtnText = "Get Free Consultation",
  secondaryBtnText = "Our Services",
  onPrimaryClick = "/contact-us",
  onSecondaryClick = "/services",
}) => {
  return (
    <section className="w-full py-6 md:py-10 px-4 sm:px-6 md:px-10 bg-slate-50/70" suppressHydrationWarning>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.55, ease: EASE_SMOOTH }}
        className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(16,42,67,0.16)] border border-white/15 group"
      >
        {/* Subtle Background Image */}
        <img
          src={backgroundImage}
          alt="Crossover Fintech Support finance, IT and business services consultation"
          width={1600}
          height={900}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Deep Navy Overlay Matching Site Theme */}
        <div className="relative z-10 bg-gradient-to-r from-[#081726]/95 via-[#102A43]/90 to-[#0e2238]/80 px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
          {/* Left Copy */}
          <div className="max-w-2xl text-center lg:text-left space-y-2.5 mx-auto lg:mx-0">
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-white leading-tight tracking-tight">
              {titlePart1}{" "}
              <span className="text-[#FD741E]">{highlightedText}</span>{" "}
              {titlePart2}
            </h2>
            <p className="text-slate-200 text-sm sm:text-base font-normal leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3.5 shrink-0">
            <Link
              href={onPrimaryClick}
              className="inline-flex items-center justify-center gap-1.5 bg-[#FD741E] hover:bg-[#e66316] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 shadow-[0_8px_22px_rgba(253,116,30,0.35)] hover:-translate-y-0.5 active:scale-95 group/btn whitespace-nowrap"
            >
              <span>{primaryBtnText}</span>
              <MdKeyboardArrowRight className="text-xl group-hover/btn:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href={onSecondaryClick}
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-[#102A43] px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95 group/btn2 whitespace-nowrap"
            >
              <span>{secondaryBtnText}</span>
              <GoArrowUpRight className="text-lg group-hover/btn2:translate-x-0.5 group-hover/btn2:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
