"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FaAndroid,
  FaApple,
  FaArrowRight,
  FaCloud,
  FaCode,
  FaDesktop,
  FaGlobe,
  FaMobileScreen,
  FaRocket,
  FaServer,
  FaUsers,
  FaWindows,
} from "react-icons/fa6";
import { FaCogs, FaShieldAlt } from "react-icons/fa";
import AppBanner from "./AppBanner";
import MobileAppDevelopment from "./MobileAppDevelopment";
import DesktopAppDevelopment from "./DesktopAppDevelopment";
import SoftwareCTA from "./SoftwareCTA";
import FaqSection from "@/components/Common/FaqSection";

const SoftwareServices = ({ faqs = [] }) => {
  
  return (
    <div className="font-sans bg-[#f8fafc] overflow-hidden">
      {/* ================= 1. HERO BANNER ================= */}
      <AppBanner />

      {/* ================= 2. MOBILE APP DEVELOPMENT ================= */}
      <MobileAppDevelopment />

      {/* ================= 3. DESKTOP APP DEVELOPMENT (Dark Premium Mode) ================= */}
      <DesktopAppDevelopment />

      {/* ================= 4. FAQs ================= */}
      <FaqSection
        title="Software &amp; Application Development — FAQs"
        subtitle="Key questions on mobile apps, desktop platforms, enterprise integrations, and maintenance."
        faqs={faqs}
      />

      {/* ================= 5. WHY CHOOSE US & CTA ================= */}
      <SoftwareCTA />
    </div>
  );
};

export default SoftwareServices;
