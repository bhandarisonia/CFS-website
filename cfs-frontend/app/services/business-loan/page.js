import BusinessLoanPage from '@/page/Services/ServicesDetails/BusinessLoan/BusinessLoanPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const businessLoanFaqs = [
  {
    question: "Who can apply for a Business Loan in Noida through Crossover Fintech Support?",
    answer:
      "Proprietorships, partnerships, LLPs, private limited companies, traders, manufacturers, and service MSMEs operating in Noida and Delhi NCR can enquire. Final eligibility depends on business vintage, turnover, banking history, and partner lender policies.",
  },
  {
    question: "What types of commercial credit options do lending partners evaluate?",
    answer:
      "Depending on your profile, participating banks and NBFCs evaluate unsecured working capital term loans, MSME expansion credit, machinery financing, and overdraft facilities.",
  },
  {
    question: "What financial documents help speed up lender assessment?",
    answer:
      "Keeping KYC records, GST returns, business registration proof, audited or provisional financials, ITRs, and 6–12 months of primary current account bank statements ready helps streamline underwriting review.",
  },
  {
    question: "Does Crossover Fintech Support lend money directly?",
    answer:
      "No. Crossover Fintech Support is a facilitation and advisory firm that assists businesses with lender matching and documentation coordination alongside participating banks and NBFCs.",
  },
];

export const metadata = buildMetadata({
  title: "Business Loan in Noida",
  description:
    "Apply for a Business Loan in Noida for MSME growth, working capital, or equipment. Compare lender eligibility & documents with Crossover Fintech Support.",
  path: "/services/business-loan",
  keywords: [
    "Business Loan in Noida",
    "MSME Loan Noida",
    "Working Capital Loan",
    "Machinery Finance Noida",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
  { name: "Business Loan in Noida", path: "/services/business-loan" },
]);

const serviceSchema = buildServiceSchema({
  name: "Business Loan Advisory in Noida",
  description:
    "MSME and commercial loan facilitation in Noida for working capital, equipment financing, and business expansion with partner banks and NBFCs.",
  path: "/services/business-loan",
  serviceType: "Business Loan Facilitation",
});

const faqSchema = buildFaqSchema(businessLoanFaqs);

const page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BusinessLoanPage faqs={businessLoanFaqs} />
    </>
  );
};

export default page;