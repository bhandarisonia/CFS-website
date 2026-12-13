"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaChalkboardUser } from "react-icons/fa6";
import { GrSecure } from "react-icons/gr";
import { RiCustomerServiceFill } from "react-icons/ri";
import { SiGoogledocs } from "react-icons/si";
import {
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "@/components/Common/MotionPrimitives";

const TRUST_DATA_LIST = [
  {
    title: "Secure Operations",
    subtitle: "Enterprise-grade data protection",
    icon: <GrSecure />,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    title: "Trained Professionals",
    subtitle: "Certified domain specialists",
    icon: <FaChalkboardUser />,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    accent: "from-purple-500 to-indigo-400",
  },
  {
    title: "24/7 Customer Support",
    subtitle: "Always-on multi-channel care",
    icon: <RiCustomerServiceFill />,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    accent: "from-[#FD741E] to-amber-400",
  },
  {
    title: "Compliance Ready",
    subtitle: "Audit-friendly workflows",
    icon: <SiGoogledocs />,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    accent: "from-emerald-500 to-teal-400",
  },
];

const Trust = () => {
  return (
    <section
      className="w-full py-10 md:py-16 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 md:gap-6"
        >
          {TRUST_DATA_LIST.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeUpItem(22, 0.55)}
              whileHover={{ y: -6 }}
              className="group relative bg-white/90 backdrop-blur-md border border-slate-200/70 rounded-3xl p-4 sm:p-5 md:p-6 flex flex-col items-center text-center justify-center min-h-[150px] md:min-h-[205px] shadow-[0_8px_30px_rgba(16,42,67,0.05)] hover:shadow-[0_20px_45px_rgba(16,42,67,0.1)] hover:border-orange-500/30 transition-all duration-300 overflow-hidden"
            >
              {/* Top gradient accent on hover */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              {/* Number Label */}
              <span
                className={`text-lg md:text-2xl font-black opacity-25 group-hover:opacity-45 ${item.color} mb-2 transition-opacity select-none`}
              >
                {`0${idx + 1}`}
              </span>

              {/* Circular Icon Container */}
              <div
                className={`w-11 h-11 md:w-14 md:h-14 shrink-0 flex items-center justify-center rounded-2xl text-xl md:text-2xl ${item.bgColor} ${item.color} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 mb-3 shadow-sm`}
              >
                {item.icon}
              </div>

              {/* Title & Subtitle */}
              <p className="text-xs sm:text-sm md:text-base font-bold text-[#102a43] leading-snug mb-1">
                {item.title}
              </p>
              <p className="hidden sm:block text-[11px] md:text-xs text-slate-500 font-medium leading-snug">
                {item.subtitle}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Trust;
