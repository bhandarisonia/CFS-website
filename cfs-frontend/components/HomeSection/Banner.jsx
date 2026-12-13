"use client";
import React, { useState, useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  TrendingUp,
  Headphones,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { EASE_SMOOTH } from "@/components/Common/MotionPrimitives";

const HERO_SCENES = [
  {
    id: "ecosystem",
    tab: "Digital Core",
    image: "/images/hero-ecosystem.jpg",
    alt: "Crossover Fintech Support IT services and digital solutions ecosystem in Noida",
    icon: Cpu,
    title: "IT Services & Software Engineering",
    desc: "Custom website development, application development, and digital solutions built for growing businesses.",
    metric: "IT & Web",
    metricLabel: "Noida Delivery",
    href: "/technical-services",
  },
  {
    id: "team",
    tab: "Business Support",
    image: "/images/hero-team-innovation.jpg",
    alt: "Crossover Fintech Support business support and BPO operations team in Noida",
    icon: Headphones,
    title: "BPO & Customer Support",
    desc: "Dedicated customer support outsourcing, telecalling, back-office operations, and CRM reporting.",
    metric: "BPO Desk",
    metricLabel: "Operations",
    href: "/business-support",
  },
  {
    id: "growth",
    tab: "Financial Solutions",
    image: "/images/hero-ecosystem.jpg",
    alt: "Financial services and loan assistance in Noida by Crossover Fintech Support",
    icon: TrendingUp,
    title: "Financial & Loan Assistance",
    desc: "Structured personal loan, business loan, property loan, and vehicle finance guidance with lending partners.",
    metric: "Finance",
    metricLabel: "Advisory",
    href: "/financial-solutions",
  },
];

const HERO_STATS = [
  { value: "Finance", label: "Loan & Capital Assistance" },
  { value: "IT & Web", label: "Software & Digital Growth" },
  { value: "BPO", label: "Support & Back Office" },
];

export const BannerFinTech = () => {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const scene = HERO_SCENES[activeScene];
  const SceneIcon = scene.icon;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_SMOOTH },
    },
  };

  return (
    <section
      className="relative w-full py-12 md:py-16 lg:py-20 overflow-hidden font-sans flex items-center bg-gradient-to-br from-[#071422] via-[#0d2238] to-[#09192b] text-left"
      suppressHydrationWarning
    >
      {/* Subtle Atmospheric Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" suppressHydrationWarning>
        <div className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#FD741E]/12 blur-[130px]" />
        <div className="absolute -bottom-28 right-0 w-[460px] h-[460px] rounded-full bg-sky-500/10 blur-[140px]" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT COLUMN */}
        <motion.div
          className="lg:col-span-6 flex flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full bg-white/[0.06] border border-white/15"
          >
            <span className="w-2 h-2 rounded-full bg-[#FD741E]" />
            <span className="text-[11px] font-bold tracking-[0.12em] text-orange-300 uppercase">
              Crossover Fintech Support · Noida
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-5xl xl:text-[50px] font-black text-white leading-[1.14] tracking-tight mb-5"
          >
            Financial Solutions,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD741E] to-amber-300">
              IT Services &amp; Business Support
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base lg:text-lg text-slate-300 font-normal leading-relaxed mb-7 max-w-xl border-l-4 border-[#FD741E]/80 pl-4 sm:pl-5"
          >
            Trusted partner for financial services in Noida alongside custom website development, digital marketing, and structured BPO operations for modern businesses.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8 w-full sm:w-auto"
          >
            <Link
              href="/services"
              className="group flex-1 sm:flex-initial min-w-[175px] flex items-center justify-center bg-[#FD741E] hover:bg-[#e66316] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-[0_10px_28px_rgba(253,116,30,0.3)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <span className="flex items-center gap-2.5">
                Explore Services
                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
              </span>
            </Link>

            <Link
              href="/contact-us"
              className="flex-1 sm:flex-initial min-w-[175px] flex items-center justify-center bg-white/[0.06] border border-white/20 text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl hover:bg-white hover:text-[#102A43] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 group"
            >
              <Zap className="mr-2 w-4 h-4 sm:w-5 sm:h-5 text-[#FD741E] group-hover:text-[#102A43] transition-colors" />
              Get Consultation
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="w-full max-w-lg pt-5 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-6"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-400 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: CLEAN SHOWCASE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE_SMOOTH }}
          className="lg:col-span-6 w-full max-w-[540px] mx-auto lg:ml-auto"
        >
          <div className="rounded-3xl bg-[#0b1d30] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
            {/* Visual Frame */}
            <div className="relative h-[230px] sm:h-[280px] lg:h-[300px] overflow-hidden bg-[#071422]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={scene.id}
                  src={scene.image}
                  alt={scene.alt}
                  width={1200}
                  height={800}
                  fetchPriority="high"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_SMOOTH }}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d30] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Clean Switcher & Caption */}
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.05] border border-white/10">
                {HERO_SCENES.map((item, idx) => {
                  const isActive = idx === activeScene;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveScene(idx)}
                      className={`relative flex-1 py-2 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isActive ? "text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroScenePill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-[#FD741E]"
                        />
                      )}
                      <span className="relative z-10 truncate block">{item.tab}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
                      <SceneIcon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{scene.title}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {scene.desc}
                    </p>
                    <Link
                      href={scene.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FD741E] hover:text-orange-300 pt-0.5 group"
                    >
                      <span>Explore Solution</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>

                  <div className="shrink-0 text-right bg-white/[0.04] border border-white/10 rounded-2xl px-3.5 py-2.5">
                    <div className="text-lg font-black text-white">{scene.metric}</div>
                    <div className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
                      {scene.metricLabel}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
