"use client";
import React from "react";
import { FaLaptopCode } from "react-icons/fa6";
import { motion } from "framer-motion";
import Link from "next/link";
import Breadcrumbs from "@/components/Common/Breadcrumbs";

const BannerSectionWebsiteDevelopment = () => {
  // Animation Variants (thoda fast kiya hai snappy feel ke liye)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    // Height ko kam karne ke liye min-h-[50vh] aur padding (py-10) adjust ki hai
    <section className="relative w-full flex items-center justify-center flex-col bg-gradient-to-b from-orange-50/50 to-white px-4 py-10 md:py-12 overflow-hidden">
      {/* Smaller Background Decorative Blobs */}
      <div className="absolute top-5 left-10 w-48 h-48 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-10 right-10 w-48 h-48 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center max-w-4xl mx-auto space-y-5" // Gap kam kiya (space-y-5)
      >
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Technical Services", path: "/technical-services" },
            { name: "Website Development in Noida", path: "/services/web-development" },
          ]}
        />

        {/* Compact Badge */}
        <motion.div
          variants={itemVariants}
          className="bg-orange-100 text-orange-600 px-4 py-1.5 text-xs md:text-sm rounded-full border border-orange-200 flex items-center gap-x-2 font-semibold shadow-sm"
        >
          <FaLaptopCode size={18} />
          <span>Website Development Company in Noida</span>
        </motion.div>

        {/* Scaled Down Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-center text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight"
        >
          Website Development{" "}
          <span
            style={{
              WebkitTextFillColor: "transparent",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#fd741e",
              letterSpacing: "0.5px",
            }}
            className="bg-clip-text "
          >
            Company in Noida
          </span>
        </motion.h1>

        {/* Compact Description Paragraph */}
        <motion.p
          variants={itemVariants}
          className="text-sm md:text-base text-center text-gray-600 max-w-3xl leading-relaxed px-2"
        >
          <span className="text-gray-900 font-bold">
            Crossover Fintech Support Pvt. Ltd.
          </span>{" "}
          delivers business website development, custom web platforms, responsive UI engineering, website redesigns, and ongoing website maintenance services tailored for reliability, speed, and search engine readiness.
        </motion.p>

        {/* Smaller Call to Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full sm:w-auto"
        >
          <Link href="/contact-us" className="w-full cursor-pointer sm:w-auto bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2.5 text-sm md:text-base rounded-full font-semibold shadow-md hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center">
              Get Free Consultancy
          </Link>
          <Link href="/technical-services" className="w-full cursor-pointer sm:w-auto bg-white border border-orange-200 text-orange-600 px-6 py-2.5 text-sm md:text-base rounded-full font-semibold shadow-sm hover:border-orange-500 hover:bg-orange-50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center">
              Know More
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BannerSectionWebsiteDevelopment;
