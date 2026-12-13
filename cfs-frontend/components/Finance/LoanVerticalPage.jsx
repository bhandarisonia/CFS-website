"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgePercent,
  Banknote,
  Building2,
  CalendarClock,
  Car,
  CarFront,
  CheckCircle,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileCheck2,
  FileSearch,
  FileSpreadsheet,
  FileText,
  HandCoins,
  Headset,
  Home,
  KeyRound,
  Landmark,
  MapPin,
  MousePointerClick,
  PaintRoller,
  PhoneCall,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import Breadcrumbs from "@/components/Common/Breadcrumbs";
import FaqSection from "@/components/Common/FaqSection";
import FinalCalculator from "@/components/Calculator/FinalCalculator";
import LoanInternalLinks from "@/components/Finance/LoanInternalLinks";

const ICON_MAP = {
  home: Home,
  car: Car,
  carFront: CarFront,
  building: Building2,
  banknote: Banknote,
  percent: BadgePercent,
  calendar: CalendarClock,
  fileText: FileText,
  fileSearch: FileSearch,
  fileCheck: FileCheck2,
  fileSpreadsheet: FileSpreadsheet,
  creditCard: CreditCard,
  landmark: Landmark,
  mapPin: MapPin,
  clipboard: ClipboardList,
  shield: ShieldCheck,
  headset: Headset,
  scale: Scale,
  refresh: RefreshCw,
  key: KeyRound,
  paint: PaintRoller,
  wrench: Wrench,
  click: MousePointerClick,
  coins: HandCoins,
  check: CheckCircle2,
};

function renderIcon(name, className = "w-7 h-7") {
  const IconComp = ICON_MAP[name] || ShieldCheck;
  return <IconComp className={className} />;
}

/**
 * Reusable SEO-structured loan landing layout matching the existing finance verticals.
 */
export default function LoanVerticalPage({
  theme = "orange",
  currentPath,
  breadcrumbs = [],
  badgeIcon = "home",
  badgeLabel,
  heroTitlePrefix,
  heroTitleHighlight,
  heroSubtitle,
  trustStats = [],
  featuresTitle = "Structured",
  featuresHighlight = "Loan Features",
  featuresSubtitle,
  features = [],
  typesBadge,
  typesTitle = "Loan",
  typesHighlight = "Options Covered",
  types = [],
  processSteps = [],
  eligibilitySubtitle,
  eligibilityPoints = [],
  eligibilityImage,
  eligibilityImageAlt,
  eligibilityBadgeImage,
  eligibilityBadgeAlt,
  documentsSubtitle,
  documents = [],
  whyChoosePoints = [],
  useCasesBadge = "BORROWER NEEDS",
  useCasesTitle = "Finance Your",
  useCasesHighlight = "Goals",
  useCasesSubtitle,
  useCases = [],
  faqTitle,
  faqSubtitle,
  faqs = [],
  ctaTitle,
  ctaHighlight,
  ctaSubtitle,
}) {
  const isBlue = theme === "blue";
  const accentText = isBlue ? "text-blue-600" : "text-orange-600";
  const accentTextSoft = isBlue ? "text-blue-400" : "text-orange-400";
  const accentBgSoft = isBlue ? "bg-blue-50 text-blue-600" : "bg-orange-50 text-orange-600";
  const badgePillClass = isBlue
    ? "bg-blue-100 text-blue-700 border-blue-200"
    : "bg-orange-100 text-orange-700 border-orange-200";
  const heroBgClass = isBlue
    ? "from-blue-50/50 to-white"
    : "from-orange-50/50 to-white";
  const heroGradientText = isBlue
    ? "from-blue-600 to-blue-400"
    : "from-orange-600 to-orange-400";
  const btnGradient = isBlue
    ? "from-blue-600 to-blue-500 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.6)] hover:shadow-[0_12px_25px_-6px_rgba(37,99,235,0.8)]"
    : "from-orange-600 to-orange-500 shadow-[0_8px_20px_-6px_rgba(249,115,22,0.6)] hover:shadow-[0_12px_25px_-6px_rgba(249,115,22,0.8)]";

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER */}
      <section
        className={`relative w-full flex items-center justify-center flex-col bg-gradient-to-b ${heroBgClass} px-4 py-16 md:py-24 overflow-hidden`}
      >
        <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div
            className={`${badgePillClass} px-4 py-1.5 text-xs md:text-sm rounded-full border flex items-center gap-x-2 font-semibold shadow-sm`}
          >
            {renderIcon(badgeIcon, "w-4 h-4")}
            <span>{badgeLabel}</span>
          </div>

          <h1 className="text-center text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#102A43] leading-tight tracking-tight max-w-4xl">
            {heroTitlePrefix}{" "}
            <span
              className={`text-transparent bg-clip-text bg-gradient-to-r ${heroGradientText}`}
            >
              {heroTitleHighlight}
            </span>
          </h1>

          <p className="text-base md:text-lg text-center text-gray-600 max-w-2xl leading-relaxed px-2">
            {heroSubtitle}
          </p>

          <div className="flex items-center justify-center pt-4 w-full">
            <Link
              href="/contact-us"
              className={`w-full sm:w-auto flex items-center justify-center bg-gradient-to-r ${btnGradient} text-white px-12 py-4 text-base md:text-lg rounded-full font-bold hover:-translate-y-1 transition-all duration-300`}
            >
              Get Started
            </Link>
          </div>

          <div className="w-full max-w-4xl mt-12 pt-10 border-t border-gray-100/80">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {trustStats.map((stat) => (
                <div
                  key={stat}
                  className="flex items-center gap-2 text-gray-700 font-medium text-sm md:text-base bg-white/80 px-4 py-2 rounded-full border border-gray-200/80 shadow-sm"
                >
                  <CheckCircle2
                    className={`w-5 h-5 ${isBlue ? "text-blue-500" : "text-orange-500"}`}
                  />
                  <span>{stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMI CALCULATOR */}
      <div className="py-12 bg-slate-50 border-y border-gray-100">
        <FinalCalculator />
      </div>

      {/* 3. FEATURES & BENEFITS */}
      <section className="py-24 bg-zinc-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div
              className={`inline-flex items-center justify-center px-4 py-1.5 mb-4 bg-white border border-gray-200 rounded-full ${accentText} text-sm font-bold tracking-wide shadow-sm`}
            >
              FEATURES &amp; BENEFITS
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#102A43] tracking-tight">
              {featuresTitle}{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${heroGradientText}`}
              >
                {featuresHighlight}
              </span>
            </h2>
            <p className="mt-4 text-gray-600">{featuresSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item) => (
              <div
                key={item.name}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 ${accentBgSoft} rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-sm`}
                >
                  {renderIcon(item.icon, "w-7 h-7")}
                </div>
                <h3 className="font-bold text-xl text-[#102A43] mb-3">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LOAN VARIANTS */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-3 px-4 py-1.5 bg-gray-100 border border-gray-200 rounded-full text-gray-700 text-sm font-bold tracking-wide shadow-sm">
            {typesBadge}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#102A43] mb-12">
            {typesTitle} <span className={accentText}>{typesHighlight}</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {types.map((type) => (
              <div
                key={type.title}
                className="bg-white rounded-3xl p-8 flex flex-col items-center justify-start gap-4 hover:-translate-y-1.5 hover:shadow-xl border border-gray-100 transition-all duration-300 shadow-sm"
              >
                <div
                  className={`w-16 h-16 rounded-full ${accentBgSoft} flex items-center justify-center shadow-sm`}
                >
                  {renderIcon(type.icon, "w-8 h-8")}
                </div>
                <h3 className="font-bold text-gray-900 text-xl tracking-tight mt-2 text-center">
                  {type.title}
                </h3>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  {type.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. APPLICATION PROCESS */}
      <section className="py-24 bg-gradient-to-b from-[#0A192F] to-[#0F2A44] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white/10 border border-white/15 rounded-full text-orange-300 text-sm font-semibold tracking-wide">
            STEP-BY-STEP WORKFLOW
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-16 tracking-tight">
            Our <span className={accentTextSoft}>Loan Process</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative bg-[#112F4E]/80 border border-white/10 rounded-2xl p-8 flex flex-col items-center h-full"
              >
                <div className="absolute -top-4 w-10 h-10 bg-[#FD741E] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ring-4 ring-[#0F2A44]">
                  {index + 1}
                </div>
                <div
                  className={`w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center ${accentTextSoft} mb-6 mt-2`}
                >
                  {renderIcon(step.icon, "w-8 h-8")}
                </div>
                <h3 className="font-bold text-xl mb-3 text-white">{step.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ELIGIBILITY CRITERIA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div
              className={`inline-flex items-center px-4 py-1.5 mb-6 rounded-full text-sm font-bold tracking-wide shadow-sm ${badgePillClass}`}
            >
              ELIGIBILITY CRITERIA
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#102A43] leading-tight mb-6">
              Check Your <br />
              <span className={accentText}>Eligibility</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              {eligibilitySubtitle}
            </p>

            <ul className="space-y-4">
              {eligibilityPoints.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-full max-w-md"
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 ${accentBgSoft} rounded-full flex items-center justify-center`}
                  >
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="text-gray-700 font-medium text-base sm:text-lg">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <img
              src={eligibilityImage}
              alt={eligibilityImageAlt}
              width={800}
              height={533}
              loading="lazy"
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
            />
            {eligibilityBadgeImage && (
              <div className="hidden sm:block absolute -bottom-8 -left-6 w-[65%] max-w-[340px] aspect-[4/3] rounded-2xl shadow-2xl border-[6px] border-white overflow-hidden bg-white z-20">
                <img
                  src={eligibilityBadgeImage}
                  alt={eligibilityBadgeAlt}
                  width={340}
                  height={255}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. REQUIRED DOCUMENTS */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-3 px-4 py-1.5 bg-orange-100/60 border border-orange-200 rounded-full text-orange-700 text-sm font-bold tracking-wide">
            DOCUMENTATION
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#102A43] mb-4">
            Required <span className={accentText}>Documents</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-14 text-lg">
            {documentsSubtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {documents.map((doc) => (
              <div
                key={doc.title}
                className="bg-white p-6 w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(20%-20px)] rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[160px]"
              >
                <div
                  className={`w-14 h-14 rounded-full ${accentBgSoft} flex items-center justify-center mb-4`}
                >
                  {renderIcon(doc.icon, "w-6 h-6")}
                </div>
                <h3 className="font-semibold text-gray-800 text-center leading-tight">
                  {doc.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE US */}
      <section className="py-24 bg-[#0A192F] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-orange-300 text-sm font-bold tracking-wide">
            CORE ADVANTAGES
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16 tracking-tight">
            Why Choose <span className={accentTextSoft}>Crossover</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-6">
            {whyChoosePoints.map((item) => (
              <div
                key={item.title}
                className="bg-[#112F4E]/70 border border-white/10 p-8 rounded-2xl w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`w-16 h-16 bg-white/10 rounded-full flex items-center justify-center ${accentTextSoft} mb-5`}
                  >
                    {renderIcon(item.icon, "w-7 h-7")}
                  </div>
                  <h3 className="font-bold text-xl text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. USE CASES */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-3 px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 text-sm font-bold tracking-wide">
            {useCasesBadge}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#102A43] mb-6">
            {useCasesTitle} <span className={accentText}>{useCasesHighlight}</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-14 text-lg">
            {useCasesSubtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="bg-gray-50 rounded-2xl p-6 w-[160px] md:w-[205px] flex flex-col items-center justify-center gap-4 border border-gray-100 shadow-sm"
              >
                <div
                  className={`w-14 h-14 rounded-full ${accentBgSoft} flex items-center justify-center`}
                >
                  {renderIcon(useCase.icon, "w-6 h-6")}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm md:text-base leading-tight text-center">
                  {useCase.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <FaqSection title={faqTitle} subtitle={faqSubtitle} faqs={faqs} />

      {/* 11. SIBLING LOAN LINKS + ADVISORY DISCLOSURE */}
      <LoanInternalLinks currentPath={currentPath} />

      {/* 12. FINAL CTA */}
      <section className="relative py-24 bg-[#0F2A44] overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-8 border border-white/20">
              <Sparkles className={`w-8 h-8 ${accentTextSoft}`} />
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              {ctaTitle} <span className={accentTextSoft}>{ctaHighlight}</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              {ctaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link
                href="/contact-us"
                className={`w-full sm:w-auto bg-gradient-to-r ${btnGradient} text-white px-10 py-4 text-lg rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2`}
              >
                Enquire Now
              </Link>
              <a
                href="tel:+919990782525"
                className="w-full sm:w-auto bg-transparent border-2 border-white/20 text-white hover:bg-white/10 px-10 py-4 text-lg rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-5 h-5" />
                Talk to Advisor
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
