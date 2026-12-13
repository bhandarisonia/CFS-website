"use client";
import React from "react";
import { Zap, Handshake, Compass, Scale, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const WhyChooseUs = () => {
  const points = [
    {
      title: "Structured File Preparation",
      desc: "Organized financial and GST packaging helps reduce back-and-forth during lender checks.",
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: "MSME Sector Understanding",
      desc: "Advisory tailored for traders, service providers, manufacturers, and growing enterprises.",
      icon: <Handshake className="w-8 h-8" />,
    },
    {
      title: "Partner Lender Matching",
      desc: "Guidance aligned with the policy requirements of participating banks and NBFCs.",
      icon: <Compass className="w-8 h-8" />,
    },
    {
      title: "Clear Fee & Rate Disclosure",
      desc: "Transparent walkthrough of lender interest rates, processing charges, and tenure terms.",
      icon: <Scale className="w-8 h-8" />,
    },
    {
      title: "Confidential Documentation",
      desc: "Financial records are handled securely solely for authorized loan evaluation.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 60 } },
  };

  return (
    <section className="py-24 bg-[#0A192F] relative overflow-hidden">
      {/* Dark Premium Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-orange-400 text-sm font-bold tracking-wide backdrop-blur-sm">
            CORE ADVANTAGES
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16 tracking-tight">
            Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">Choose Us</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap justify-center gap-6"
        >
          {points.map((item, index) => (
            <motion.div
              variants={itemVariants}
              key={index}
              className="bg-[#112F4E]/60 backdrop-blur-md border border-white/10 p-8 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] hover:bg-[#153B61] transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(249,115,22,0.4)] relative cursor-pointer overflow-hidden"
            >
              {/* Shine Effect */}
              <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg] group-hover:left-[200%] transition-all duration-700 ease-out"></div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-br from-white/5 to-white/10 rounded-full flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 group-hover:text-white group-hover:bg-orange-500 transition-all duration-300 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="font-bold text-xl text-white mb-3 group-hover:text-orange-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;