"use client";
import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";
import FloatingIconsSection from "./FloatingIconsSection";
import Link from "next/link";
import Breadcrumbs from "@/components/Common/Breadcrumbs";

const serviceData = {
  title: "IT, Finance & BPO Solutions in Noida",
  headline: "Empowering Businesses with Smart Infrastructure",
  description:
    "From scalable website and software engineering to guided financial advisory, digital marketing, and structured BPO support in Noida, we help your business scale reliably.",
  tags: ["Managed IT", "Financial Services", "BPO Solutions"],
};

export const ServicesBanner = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      className="w-full md:min-h-[600px] md:h-[80vh] relative overflow-hidden font-sans flex items-center bg-[#0d2238] md:bg-[#102a43] py-12 md:py-0"
      suppressHydrationWarning={true}
    >
      {/* Background Image */}
      <motion.img
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775497014/cfs_assets/tech.jpg"
        alt="Crossover Fintech Support IT, Financial and BPO Services in Noida"
        width={1200}
        height={800}
        fetchPriority="high"
        className="absolute inset-0 brightness-[20%] w-full h-full object-cover"
      />

      {/* Desktop Slanted Shapes */}
      <div className="hidden md:block absolute inset-0 w-full h-full">
        <div
          className="absolute top-0 left-0 h-full w-[85%] lg:w-[65%] bg-[#ff6b00] z-0 opacity-20"
          style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}
        />
        <div
          className="absolute top-0 left-0 h-full w-[80%] lg:w-[60%] bg-[#102a43] z-10"
          style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}
        />
      </div>

      {/* Mobile Gradient Overlay */}
      <div className="md:hidden absolute inset-0 bg-gradient-to-b from-[#102a43]/90 via-[#0d2238]/95 to-[#080f1a]" />

      {/* Content Area (Single Semantic H1 for Desktop & Mobile) */}
      <div className="relative z-30 container mx-auto px-5 md:px-12 lg:px-24 h-full flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="w-full md:w-1/2 flex flex-col justify-center text-white z-40 max-w-md md:max-w-3xl mx-auto md:mx-0">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
              ]}
              dark
              className="mb-4"
            />

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-5">
              {serviceData.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] md:text-xs font-bold tracking-widest bg-orange-500 border border-orange-500 px-3 py-1 rounded-full"
                >
                  {tag.toUpperCase()}
                </span>
              ))}
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-start leading-[1.15] mb-5"
            >
              IT, Financial &amp; BPO{" "}
              <span className="text-orange-500">Services in Noida</span>
            </motion.h1>

            {/* Mobile Preview Image */}
            <div className="md:hidden relative rounded-2xl overflow-hidden shadow-lg border border-white/10 aspect-video my-4">
              <img
                src="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775497014/cfs_assets/tech.jpg"
                alt="Crossover Fintech Support digital infrastructure and team in Noida"
                width={640}
                height={360}
                className="w-full h-full object-cover"
              />
            </div>

            <motion.p
              variants={itemVariants}
              className="text-sm md:text-lg text-gray-200 mb-8 max-w-xl text-start leading-relaxed border-l-2 border-orange-500/50 pl-3 md:border-none md:pl-0"
            >
              {serviceData.description}
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-start">
              <Link
                href="/contact-us"
                className="group relative overflow-hidden inline-flex items-center bg-[#ff6b00] text-white font-bold py-3.5 md:py-4 px-6 md:px-8 rounded-xl transition-all duration-300 hover:bg-[#e65c00] shadow-xl"
              >
                <span className="relative z-10 flex items-center gap-3 text-sm md:text-base">
                  Start Your Project{" "}
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Floating Icons Area (Desktop) */}
        <div className="hidden md:flex w-1/2 items-center justify-end h-full">
          <div className="w-[400px] lg:w-[500px] aspect-square relative">
            <FloatingIconsSection />
          </div>
        </div>
      </div>
    </section>
  );
};