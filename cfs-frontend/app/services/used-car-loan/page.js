import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import LoanVerticalPage from "@/components/Finance/LoanVerticalPage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

const usedCarLoanFaqs = [
  {
    question: "How does a Used Car Loan in Noida work with Crossover Fintech Support?",
    answer:
      "We help pre-owned car buyers in Noida compare financing options across participating banks and NBFCs, organize KYC and income documents, and coordinate vehicle valuation and RC transfer steps required for sanction.",
  },
  {
    question: "How do lenders decide loan eligibility on a second-hand car?",
    answer:
      "Lenders assess two parts: your personal credit profile (income stability, CIBIL score, existing EMIs) and the vehicle's condition, manufacturing year, valuation report, and clear RC ownership history.",
  },
  {
    question: "Are pre-owned cars bought from private individuals eligible as well as dealers?",
    answer:
      "Several partner lenders finance both certified dealership purchases and direct buyer-to-buyer private transactions, provided valid RC, insurance, and KYC documentation pass verification.",
  },
  {
    question: "What role does vehicle age play at loan maturity?",
    answer:
      "Participating banks and NBFCs generally cap the combined age of the used car plus the loan tenure, which affects both the maximum repayment period and approved Loan-to-Value (LTV) percentage.",
  },
];

export const metadata = buildMetadata({
  title: "Used Car Loan in Noida",
  description:
    "Compare Used Car Loan in Noida for pre-owned cars across partner banks and NBFCs. Check eligibility, valuation, RC transfer docs, EMI & guided support.",
  path: "/services/used-car-loan",
  keywords: [
    "Used Car Loan in Noida",
    "Pre-Owned Car Finance Noida",
    "Second Hand Car Loan Noida",
    "Used Car Refinance",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
  { name: "Used Car Loan in Noida", path: "/services/used-car-loan" },
]);

const serviceSchema = buildServiceSchema({
  name: "Used Car Loan Advisory in Noida",
  description:
    "Pre-owned passenger car financing facilitation in Noida including lender comparison, vehicle valuation coordination, and RC hypothecation guidance.",
  path: "/services/used-car-loan",
  serviceType: "Used Car Loan Facilitation",
});

const faqSchema = buildFaqSchema(usedCarLoanFaqs);

export default function UsedCarLoanRoute() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <LoanVerticalPage
        theme="blue"
        currentPath="/services/used-car-loan"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Financial Solutions", path: "/financial-solutions" },
          { name: "Used Car Loan in Noida", path: "/services/used-car-loan" },
        ]}
        badgeIcon="carFront"
        badgeLabel="Used Car Loan in Noida"
        heroTitlePrefix="Used Car Loan in Noida with"
        heroTitleHighlight="Structured Valuation & RC Support"
        heroSubtitle="Explore pre-owned car financing across participating banks and NBFCs in Noida—complete with documentation prep, valuation coordination, and RC hypothecation guidance."
        trustStats={[
          "Dealer & Individual Purchases",
          "Vehicle Valuation Coordination",
          "RC Hypothecation Guidance",
          "Partner Bank & NBFC Offers",
        ]}
        featuresTitle="Key Used Car"
        featuresHighlight="Finance Benefits"
        featuresSubtitle="Pre-owned auto lending involves both borrower credit and vehicle valuation checks—our team helps align both smoothly."
        features={[
          {
            name: "Lender-Matched LTV Rules",
            description:
              "Understand down payment requirements based on lender valuation of the pre-owned vehicle.",
            icon: "banknote",
          },
          {
            name: "Valuation & Inspection Prep",
            description:
              "Coordinate mandatory physical inspection and fair-market appraisal required by banks/NBFCs.",
            icon: "wrench",
          },
          {
            name: "Buyer-to-Buyer Support",
            description:
              "Assistance available whether buying from an organized dealership or an individual seller.",
            icon: "carFront",
          },
          {
            name: "RC & Insurance Checklist",
            description:
              "Clear checklist for Parivahan RC records, NOC (if inter-state), and active motor insurance.",
            icon: "fileCheck",
          },
          {
            name: "Tenure & Age Alignment",
            description:
              "Choose repayment schedules consistent with lender vehicle-age caps and monthly budget.",
            icon: "calendar",
          },
          {
            name: "Transparent Rate & Fee Overview",
            description:
              "Upfront clarity on pre-owned auto interest rates, valuation charges, and RTO fees.",
            icon: "percent",
          },
        ]}
        typesBadge="PRE-OWNED AUTO FINANCING"
        typesTitle="Used Car"
        typesHighlight="Financing Categories"
        types={[
          {
            title: "Dealer Certified Used Car",
            desc: "Financing evaluated for pre-owned hatchbacks, sedans, and SUVs sold via verified dealers.",
            icon: "car",
          },
          {
            title: "Direct Seller Purchase",
            desc: "Loan coordination for buying an individual owner's car with RC transfer compliance.",
            icon: "carFront",
          },
          {
            title: "Top-Up / Auto Refinance",
            desc: "Review equity-based funding or balance transfer options against an existing owned car.",
            icon: "refresh",
          },
          {
            title: "Multi-Utility & Pre-Owned EVs",
            desc: "Lender-dependent financing evaluation for late-model MUVs and pre-owned EVs.",
            icon: "shield",
          },
        ]}
        processSteps={[
          {
            title: "Share Car & Seller Info",
            desc: "Provide registration number, model year, quoted price, and your income profile.",
            icon: "click",
          },
          {
            title: "KYC & RC Compilation",
            desc: "Gather PAN, Aadhaar, salary/ITR records, existing RC copy, and valid insurance.",
            icon: "fileText",
          },
          {
            title: "Valuation & Credit Check",
            desc: "Partner lender conducts car inspection, Parivahan verification, and credit underwriting.",
            icon: "fileSearch",
          },
          {
            title: "Disbursal & RTO Hypothecation",
            desc: "Approved funds release to seller/dealer alongside RC ownership transfer & HP entry.",
            icon: "coins",
          },
        ]}
        eligibilitySubtitle="Used Car Loan in Noida applications are evaluated on both borrower income stability and the pre-owned car's manufacturing age, ownership count, and valuation."
        eligibilityPoints={[
          "Age: 21–65 years for salaried or self-employed applicants",
          "Stable monthly salary or business income proof",
          "Valid driving license, KYC, and healthy credit history",
          "Vehicle age within partner bank/NBFC policy limits at loan end",
          "Clear Registration Certificate (RC) with valid motor insurance",
        ]}
        eligibilityImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775497017/cfs_assets/vehicle-loan.jpg"
        eligibilityImageAlt="Used Car Loan in Noida inspection and eligibility advisory"
        eligibilityBadgeImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496506/cfs_assets/Business-Loan-1.jpg"
        eligibilityBadgeAlt="Pre-owned car financing consultation in Noida"
        documentsSubtitle="Keeping borrower income proofs and accurate vehicle RC/insurance copies ready prevents surprises during RTO and lender checks."
        documents={[
          { title: "PAN & Aadhaar Card", icon: "creditCard" },
          { title: "Salary Slips / ITR Proof", icon: "fileSpreadsheet" },
          { title: "Bank Statements (3–6 Mo)", icon: "landmark" },
          { title: "Vehicle RC & Insurance Copy", icon: "carFront" },
          { title: "Form 29/30 & Seller KYC", icon: "fileText" },
        ]}
        whyChoosePoints={[
          {
            title: "Dealer & Direct Support",
            desc: "Structured guidance for both Noida dealership deals and private individual car purchases.",
            icon: "carFront",
          },
          {
            title: "RC Transfer Readiness",
            desc: "Clear guidance on RTO forms, NOC verification, and hypothecation endorsement steps.",
            icon: "clipboard",
          },
          {
            title: "Multiple Lending Partners",
            desc: "Compare pre-owned car policies across participating banks and NBFCs.",
            icon: "landmark",
          },
          {
            title: "Clear Fee & LTV Explanation",
            desc: "Understand valuation percentages, down payment balance, and processing charges upfront.",
            icon: "scale",
          },
          {
            title: "Noida Advisory Coordination",
            desc: "Hands-on local support from inspection booking through loan disbursement.",
            icon: "headset",
          },
        ]}
        useCasesBadge="PRE-OWNED AUTO BUYERS"
        useCasesTitle="Popular Used Car"
        useCasesHighlight="Financing Needs"
        useCasesSubtitle="Whether upgrading your daily commute or purchasing a certified family SUV, we help align lender eligibility with the vehicle."
        useCases={[
          { title: "First Pre-Owned Car", icon: "carFront" },
          { title: "Family Sedan Upgrade", icon: "car" },
          { title: "Direct Owner Transfer", icon: "key" },
          { title: "Existing Car Refinance", icon: "refresh" },
          { title: "Dealership Purchase", icon: "shield" },
        ]}
        faqTitle="Used Car Loan in Noida — Frequently Asked Questions"
        faqSubtitle="Answers on pre-owned car valuation, RTO transfer documentation, and partner lender policies."
        faqs={usedCarLoanFaqs}
        ctaTitle="Buying a Pre-Owned Car"
        ctaHighlight="in Noida?"
        ctaSubtitle="Talk to our Noida advisory desk to compare Used Car Loan eligibility, valuation criteria, and RC documentation before finalizing your deal."
      />
    </>
  );
}
