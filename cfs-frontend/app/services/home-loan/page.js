import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import LoanVerticalPage from "@/components/Finance/LoanVerticalPage";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

const homeLoanFaqs = [
  {
    question: "How does Crossover Fintech Support assist with a Home Loan in Noida?",
    answer:
      "We help salaried and self-employed homebuyers in Noida compare participating banks and housing finance NBFCs, review eligibility criteria, compile income and property documents, and coordinate the submission process.",
  },
  {
    question: "What housing purposes are eligible under home loan schemes?",
    answer:
      "Lending partners evaluate financing for ready-to-move apartments, under-construction builder units, resale flats, residential plot purchase with self-construction, home extension, and home loan balance transfers.",
  },
  {
    question: "What property documents do banks check in Noida & Greater Noida?",
    answer:
      "Banks normally examine the Agreement to Sell, allotment letter, builder-buyer agreement, approved building plan, previous chain deeds for resale units, and society/authority NOC along with applicant KYC and income papers.",
  },
  {
    question: "Who decides the sanctioned home loan amount and interest rate?",
    answer:
      "Loan eligibility, sanctioned quantum, Loan-to-Value (LTV) ratio, interest rate structure (floating/fixed), and processing tenure are determined independently by the partner bank or housing finance company after credit and legal verification.",
  },
];

export const metadata = buildMetadata({
  title: "Home Loan in Noida",
  description:
    "Compare Home Loan in Noida options for buying, building, or transferring a housing loan through partner banks and NBFCs. Review eligibility, documents & EMIs.",
  path: "/services/home-loan",
  keywords: [
    "Home Loan in Noida",
    "Housing Loan Noida",
    "Home Loan Balance Transfer Noida",
    "Home Loan Eligibility",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
  { name: "Home Loan in Noida", path: "/services/home-loan" },
]);

const serviceSchema = buildServiceSchema({
  name: "Home Loan Advisory in Noida",
  description:
    "Residential housing loan guidance, balance transfer support, and documentation coordination in Noida with participating banks and housing finance partners.",
  path: "/services/home-loan",
  serviceType: "Home Loan Facilitation",
});

const faqSchema = buildFaqSchema(homeLoanFaqs);

export default function HomeLoanRoute() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <LoanVerticalPage
        theme="orange"
        currentPath="/services/home-loan"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Financial Solutions", path: "/financial-solutions" },
          { name: "Home Loan in Noida", path: "/services/home-loan" },
        ]}
        badgeIcon="home"
        badgeLabel="Home Loan in Noida"
        heroTitlePrefix="Home Loan in Noida with"
        heroTitleHighlight="Guided Housing Finance Support"
        heroSubtitle="Compare home purchase, construction, and balance transfer options across participating banks and housing finance NBFCs with structured eligibility and document assistance."
        trustStats={[
          "Partner Banks & HFCs",
          "Legal & Chain Document Checklist",
          "Balance Transfer Guidance",
          "Transparent Terms Overview",
        ]}
        featuresTitle="Structured"
        featuresHighlight="Home Loan Features"
        featuresSubtitle="Navigate residential financing in Noida with clarity across lender policies, LTV caps, and documentation."
        features={[
          {
            name: "Multi-Lender Evaluation",
            description:
              "Compare public sector banks, private banks, and housing finance institutions aligned with your profile.",
            icon: "landmark",
          },
          {
            name: "Ready & Resale Properties",
            description:
              "Structured support for builder allotments, ready apartments, and registered resale flats across Noida.",
            icon: "home",
          },
          {
            name: "Long-Term EMI Planning",
            description:
              "Review repayment schedules matched to applicant income, co-applicant strength, and retirement age.",
            icon: "calendar",
          },
          {
            name: "Balance Transfer Review",
            description:
              "Evaluate switching an existing housing loan when permitted by lender foreclosure and spread rules.",
            icon: "refresh",
          },
          {
            name: "Property Chain Readiness",
            description:
              "Early checklist coordination for allotment letters, OC/CC copies, and authority permissions.",
            icon: "fileCheck",
          },
          {
            name: "Clear Fee Walkthrough",
            description:
              "Transparent breakdown of lender processing fees, MODT/stamp charges, and technical valuation steps.",
            icon: "percent",
          },
        ]}
        typesBadge="HOUSING FINANCE OPTIONS"
        typesTitle="Types of"
        typesHighlight="Home Loans Covered"
        types={[
          {
            title: "Home Purchase Loan",
            desc: "Financing evaluated for ready-to-move or under-construction apartments and independent floors.",
            icon: "home",
          },
          {
            title: "Resale Flat Finance",
            desc: "Guided lender coordination covering tripartite checks and chain deed verification.",
            icon: "key",
          },
          {
            title: "Plot & Self-Construction",
            desc: "Funding assistance for authority-approved residential plots and house construction stages.",
            icon: "building",
          },
          {
            title: "Home Extension & Renovation",
            desc: "Capital options evaluated for upgrading, expanding, or remodeling an existing residence.",
            icon: "paint",
          },
        ]}
        processSteps={[
          {
            title: "Share Property Goal",
            desc: "Discuss property type, stage of purchase, and income profile with our Noida team.",
            icon: "click",
          },
          {
            title: "Organize Income & KYC",
            desc: "Prepare PAN, Aadhaar, salary slips or ITRs, and 6-month banking statements.",
            icon: "fileText",
          },
          {
            title: "Credit & Technical Appraisal",
            desc: "Partner lender verifies credit eligibility, legal title chain, and property value.",
            icon: "fileSearch",
          },
          {
            title: "Sanction & Disbursement",
            desc: "Disbursal follows signed sanction terms and builder/seller demand stages.",
            icon: "coins",
          },
        ]}
        eligibilitySubtitle="Housing finance banks and NBFCs assess Home Loan in Noida requests based on age, stable salaried or self-employed income, existing EMIs, credit score, and property acceptability."
        eligibilityPoints={[
          "Age: Generally 21–65 years at loan maturity",
          "Salaried employees or self-employed professionals/business owners",
          "Stable income track record with clean FOIR ratio",
          "Satisfactory CIBIL / bureau credit history",
          "Property with clear marketable title and approvals",
        ]}
        eligibilityImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496904/cfs_assets/property-loan.jpg"
        eligibilityImageAlt="Home Loan in Noida eligibility and housing finance consultation"
        eligibilityBadgeImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496506/cfs_assets/Business-Loan-1.jpg"
        eligibilityBadgeAlt="Residential property loan documentation check in Noida"
        documentsSubtitle="Keeping both applicant income documents and property title records ready helps prevent bottlenecks during lender legal scrutiny."
        documents={[
          { title: "PAN & Aadhaar Card", icon: "creditCard" },
          { title: "Salary Slips / Form 16 or ITR", icon: "fileSpreadsheet" },
          { title: "6 Months Bank Statements", icon: "landmark" },
          { title: "Allotment / Agreement to Sell", icon: "fileText" },
          { title: "Approved Map & Title Chain", icon: "mapPin" },
        ]}
        whyChoosePoints={[
          {
            title: "Partner Bank Variety",
            desc: "Access advisory across leading banks and housing finance partners without branch-hopping.",
            icon: "landmark",
          },
          {
            title: "Co-Applicant Structuring",
            desc: "Guidance on combining family co-applicant income to optimize lender eligibility assessment.",
            icon: "shield",
          },
          {
            title: "Title & Builder Checklist",
            desc: "Proactive review of property paperwork common to Noida and Greater Noida projects.",
            icon: "clipboard",
          },
          {
            title: "Rate & Spread Clarity",
            desc: "Clear explanation of repo-linked floating options, processing charges, and prepayment terms.",
            icon: "scale",
          },
          {
            title: "End-to-End Follow-Up",
            desc: "Noida-based coordination from sanction letter issuance through property registration.",
            icon: "headset",
          },
        ]}
        useCasesBadge="HOMEOWNER SCENARIOS"
        useCasesTitle="Residential Goals We"
        useCasesHighlight="Support"
        useCasesSubtitle="From first-time apartment buyers in Noida to families switching high-rate housing loans, our advisors help structure every step."
        useCases={[
          { title: "First Home Buyer", icon: "home" },
          { title: "Builder Apartment Unit", icon: "building" },
          { title: "Resale Housing Purchase", icon: "key" },
          { title: "Home Balance Transfer", icon: "refresh" },
          { title: "Home Renovation Upgrade", icon: "paint" },
        ]}
        faqTitle="Home Loan in Noida — Frequently Asked Questions"
        faqSubtitle="Answers on residential loan eligibility, Noida property paperwork, and balance transfers."
        faqs={homeLoanFaqs}
        ctaTitle="Planning to Buy a Home"
        ctaHighlight="in Noida?"
        ctaSubtitle="Connect with our Noida advisory desk to review Home Loan eligibility, estimated EMIs, and document checklists before booking."
      />
    </>
  );
}
