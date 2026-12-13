import PropertyLoanPage from '@/page/Services/ServicesDetails/PropertyLoan/PropertyLoanPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const propertyLoanFaqs = [
  {
    question: "What is a Loan Against Property in Noida used for?",
    answer:
      "A Loan Against Property (LAP) allows residential or commercial property owners to unlock capital against real estate equity for business expansion, debt consolidation, medical expenses, or major personal requirements, subject to lender underwriting.",
  },
  {
    question: "How does a Loan Against Property differ from a Home Loan?",
    answer:
      "A Home Loan is specifically sanctioned to purchase, construct, or renovate a residential house, whereas a Loan Against Property uses an existing owned residential or commercial property as collateral for broader financial needs.",
  },
  {
    question: "What property and income documents do partner lenders review?",
    answer:
      "Banks and NBFCs typically require KYC documents, income proof (ITR, financials, or salary slips), bank statements, and the complete title chain, approved map, and occupancy/allotment records of the collateral property.",
  },
  {
    question: "Who decides property valuation, LTV ratio, and interest rate?",
    answer:
      "Technical valuation, legal title verification, Loan-to-Value (LTV) ratio, interest rate, and tenure are determined independently by the sanctioning bank or NBFC.",
  },
];

export const metadata = buildMetadata({
  title: "Loan Against Property in Noida",
  description:
    "Explore Loan Against Property in Noida for residential or commercial assets. Compare partner bank & NBFC eligibility, required documents, and flexible tenures.",
  path: "/services/property-loan",
  keywords: [
    "Loan Against Property in Noida",
    "Property Loan in Noida",
    "Mortgage Loan Noida",
    "Commercial Property Finance",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
  { name: "Loan Against Property in Noida", path: "/services/property-loan" },
]);

const serviceSchema = buildServiceSchema({
  name: "Loan Against Property Advisory in Noida",
  description:
    "Guidance and lender coordination for Loan Against Property and secured real estate financing in Noida with partner banks and NBFCs.",
  path: "/services/property-loan",
  serviceType: "Loan Against Property Facilitation",
});

const faqSchema = buildFaqSchema(propertyLoanFaqs);

const page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <PropertyLoanPage faqs={propertyLoanFaqs} />
    </>
  );
};

export default page;
