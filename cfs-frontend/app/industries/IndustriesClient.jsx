"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Breadcrumbs from "@/components/Common/Breadcrumbs";
import FaqSection from "@/components/Common/FaqSection";
import {
  Landmark,
  ShoppingBag,
  Building,
  Car,
  GraduationCap,
  Rocket,
  CheckCircle2,
  CreditCard,
  Layers,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Handshake,
} from "lucide-react";

export default function IndustriesClient({ faqs = [] }) {
  const industries = [
    {
      id: 1,
      title: "Banking & Financial Services",
      href: "/financial-solutions",
      icon: <Landmark className="w-8 h-8 text-orange-500" />,
      desc: "Structured loan facilitation, KYC document checklists, and customer servicing operations tailored to banking workflows.",
      points: [
        "Personal, business, home & auto loan facilitation",
        "Customer onboarding & KYC support",
        "Maker-checker back-office processing",
      ],
    },
    {
      id: 2,
      title: "Startups & MSMEs",
      href: "/services/business-loan",
      icon: <Rocket className="w-8 h-8 text-purple-500" />,
      desc: "Integrated MSME business loan advisory, custom websites, CRM setups, and scalable support desks for growing teams.",
      points: [
        "MSME & working capital loan advisory",
        "Growth & digital lead generation support",
        "IT & back-office workflow assistance",
      ],
    },
    {
      id: 3,
      title: "Real Estate",
      href: "/services/property-loan",
      icon: <Building className="w-8 h-8 text-green-500" />,
      desc: "Home loans, Loan Against Property facilitation, property campaign lead tracking, and CRM pipeline organization.",
      points: [
        "Home Loan & Loan Against Property in Noida",
        "Lead qualification & telecalling outreach",
        "Structured CRM management & reporting",
      ],
    },
    {
      id: 4,
      title: "Automobile & EVs",
      href: "/services/vehicle-loan",
      icon: <Car className="w-8 h-8 text-red-500" />,
      desc: "New car, EV, commercial vehicle, and pre-owned car loan facilitation alongside customer coordination support.",
      points: [
        "New car, EV & Used Car Loan in Noida",
        "RC transfer & valuation coordination",
        "Inbound/outbound buyer follow-ups",
      ],
    },
    {
      id: 5,
      title: "E-Commerce & Retail",
      href: "/services/web-development",
      icon: <ShoppingBag className="w-8 h-8 text-blue-500" />,
      desc: "Responsive web storefronts, order support, refund queue management, and digital search growth for retail brands.",
      points: [
        "Website development, redesign & maintenance",
        "Order fulfillment & ticket management",
        "SEO & Google Ads lead generation",
      ],
    },
    {
      id: 6,
      title: "Education & Services",
      href: "/business-support",
      icon: <GraduationCap className="w-8 h-8 text-indigo-500" />,
      desc: "Operational student-support desks, admissions telecalling, CRM tracking, and custom web portals.",
      points: [
        "Counselor & student enquiry support",
        "CRM hygiene & MIS scheduling",
        "Web application & SEO foundations",
      ],
    },
  ];

  const capabilityPillars = [
    { value: "Finance", label: "6 Specialized Loan Verticals", icon: <CreditCard /> },
    { value: "IT & SEO", label: "Web, Software & Growth", icon: <Layers /> },
    { value: "BPO", label: "Support, Telecalling & CRM", icon: <ShieldCheck /> },
    { value: "Noida HQ", label: "Dedicated Sector Support", icon: <TrendingUp /> },
  ];

  const workflowSteps = [
    {
      num: "01",
      title: "Understand Your Needs",
      desc: "We review your sector compliance needs, customer workflow, and growth bottlenecks before proposing scope.",
    },
    {
      num: "02",
      title: "Design Smart Solutions",
      desc: "We pair relevant IT engineering, SEO, loan advisory, or BPO workflows into a cohesive plan.",
    },
    {
      num: "03",
      title: "Execute with Precision",
      desc: "Delivered with maker-checker QA, transparent communication, and milestone visibility.",
    },
    {
      num: "04",
      title: "Support & Scale",
      desc: "Ongoing website maintenance, reporting cadences, and team scaling as your volume expands.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main className="w-full bg-slate-50 min-h-screen">
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[50vh] overflow-hidden bg-[#102A43]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496952/cfs_assets/services.jpg"
            alt="Industries served by Crossover Fintech Support in Noida"
            width={1200}
            height={800}
            fetchPriority="high"
            className="w-full h-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102A43]/90 via-[#102A43]/70 to-transparent backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 container mx-auto h-full px-6 flex flex-col justify-center items-start">
          <div className="mb-6 max-w-3xl">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Industries", path: "/industries" },
              ]}
              dark
              className="mb-4 text-base"
            />
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-extrabold tracking-tight mb-4 leading-tight">
              Industries We <span className="text-orange-500">Empower</span> in Noida &amp; India
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-light leading-relaxed">
              Practical financial advisory, software and web engineering, digital marketing, and BPO workflows adapted to sector needs.
            </p>
          </div>
        </div>
      </div>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-20 px-6 bg-white relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-50 text-sky-600 rounded-full text-sm font-bold tracking-wide uppercase mb-6 border border-sky-100">
              <ShieldCheck className="w-4 h-4" />
              <span>Cross-Sector Expertise</span>
            </div>
            <h2 className="text-3xl md:text-4xl text-[#102A43] font-bold leading-tight mb-6">
              Every sector has <span className="text-orange-500">distinct workflows</span> — we align our services around them.
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed font-light">
              Crossover Fintech Support Pvt. Ltd. brings together financial coordination, IT development, SEO, and BPO operations from our Noida desk to support businesses sustainably.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. INDUSTRIES GRID */}
      <section className="py-24 px-6 bg-slate-50 relative border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                href={ind.href}
                className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 block relative overflow-hidden h-full cursor-pointer"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-gray-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {ind.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[#102A43] mb-4 group-hover:text-orange-600 transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{ind.desc}</p>

                  <ul className="space-y-3 mb-6">
                    {ind.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-gray-700">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FD741E] uppercase tracking-wider">
                    <span>Explore Relevant Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY EXPERTISE MATTERS & CAPABILITY PILLARS */}
      <section className="py-24 px-6 bg-[#102A43] text-white relative">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Why Domain Context <span className="text-orange-500">Matters</span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed font-light mb-10">
              Pairing industry familiarity with disciplined execution helps reduce onboarding friction across financial, technology, and support teams.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Sector-aligned workflows",
                "Integrated Finance, IT & BPO",
                "Structured maker-checker QA",
                "Confidential NDA governance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-gray-100">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 mb-2">
              <h3 className="text-3xl font-bold text-orange-400">Integrated Delivery Pillars</h3>
              <p className="text-gray-300 mt-2">
                Connecting financing advisory, digital engineering, and operational execution under one Noida roof.
              </p>
            </div>
            {capabilityPillars.map((stat) => (
              <div
                key={stat.value}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
              >
                <div className="text-orange-500 mx-auto w-fit mb-3">
                  {React.cloneElement(stat.icon, { className: "w-8 h-8" })}
                </div>
                <p className="text-2xl lg:text-3xl font-extrabold text-white mb-1">{stat.value}</p>
                <p className="text-xs font-medium text-gray-300 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#102A43] mb-4">
              How We <span className="text-orange-500">Work</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A clear four-stage delivery approach across finance, digital, and BPO engagements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflowSteps.map((step) => (
              <div key={step.num} className="relative text-center">
                <div className="w-20 h-20 mx-auto bg-slate-50 border-2 border-orange-500 rounded-full flex items-center justify-center text-2xl font-black text-orange-500 mb-6 shadow-md">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-[#102A43] mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <FaqSection
        title="Industries We Serve — Frequently Asked Questions"
        subtitle="Learn how our Noida finance, technology, and BPO teams collaborate across sectors."
        faqs={faqs.map((item) => ({ question: item.q, answer: item.a }))}
      />

      {/* 7. FINAL CTA */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[40px] shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496514/cfs_assets/contact1.jpg')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-[#102a43]/90"></div>
          <div className="relative z-10 px-6 py-20 text-center flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight max-w-4xl">
              Your Industry. <span className="text-orange-500">Our Support.</span> Focused Growth.
            </h2>
            <p className="text-xl text-gray-300 font-light mb-10 max-w-2xl">
              Reach out to our Noida team to discuss customized financial, technology, or BPO workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-orange-600 transition-all"
              >
                Enquire Now <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/919990782525"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-[#20bd5a] transition-all"
              >
                <Handshake className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
