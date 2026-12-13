"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const LOAN_LINKS = [
  {
    title: "All Financial Solutions",
    desc: "Compare personal, business, home, property, and auto loans in Noida.",
    href: "/financial-solutions",
  },
  {
    title: "Personal Loan in Noida",
    desc: "Unsecured financing guidance for medical, wedding, travel, or personal needs.",
    href: "/services/personal-loan",
  },
  {
    title: "Home Loan in Noida",
    desc: "Residential property purchase, construction, and balance transfer support.",
    href: "/services/home-loan",
  },
  {
    title: "Business Loan in Noida",
    desc: "Working capital, MSME credit, and equipment finance with partner lenders.",
    href: "/services/business-loan",
  },
  {
    title: "Loan Against Property in Noida",
    desc: "Secured funding against residential or commercial real estate assets.",
    href: "/services/property-loan",
  },
  {
    title: "Car Loan in Noida",
    desc: "Financing options for new passenger cars, EVs, and commercial vehicles.",
    href: "/services/vehicle-loan",
  },
  {
    title: "Used Car Loan in Noida",
    desc: "Structured pre-owned car loan assistance with inspection & RC guidance.",
    href: "/services/used-car-loan",
  },
];

/**
 * Shared internal-linking strip and lender disclosure block across finance pages.
 */
export default function LoanInternalLinks({ currentPath = "" }) {
  const otherLoans = LOAN_LINKS.filter((item) => item.href !== currentPath);

  return (
    <section className="py-16 px-6 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-[#FD741E] text-xs font-bold uppercase tracking-widest mb-3">
              Explore Loan Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102A43]">
              Other Financial Services in <span className="text-[#FD741E]">Noida</span>
            </h2>
          </div>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#102A43] hover:text-[#FD741E] transition-colors"
          >
            <span>Speak with a Loan Advisor</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherLoans.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-5 hover:bg-white hover:border-[#FD741E]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="text-base font-bold text-[#102A43] group-hover:text-[#FD741E] transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FD741E] uppercase tracking-wider">
                <span>View Eligibility &amp; Docs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 flex items-start gap-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-[#102A43] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#102A43]">Advisory &amp; Lending Disclosure:</strong>{" "}
            Crossover Fintech Support Pvt. Ltd. acts as a loan advisory and documentation
            facilitation partner working with participating banks and NBFCs. We do not guarantee
            loan approval, specific interest rates, or instant disbursal—all sanctions, LTV ratios,
            processing charges, and repayment terms are determined solely by the lending institution
            after credit and document verification.
          </p>
        </div>
      </div>
    </section>
  );
}
