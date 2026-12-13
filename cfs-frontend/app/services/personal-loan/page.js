import PersonalLoanPage from '@/page/Services/ServicesDetails/PersonalLoan/PersonalLoanPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const personalLoanFaqs = [
  {
    question: "How does Crossover Fintech Support assist with a Personal Loan in Noida?",
    answer:
      "Crossover Fintech Support acts as a financial facilitation and advisory partner. We help evaluate your profile, explain lender eligibility criteria, organize KYC and income documents, and connect your application with participating banks and NBFCs.",
  },
  {
    question: "What documents are typically required for a personal loan application?",
    answer:
      "Lenders generally ask for PAN card, Aadhaar card or address proof, recent salary slips or ITR/business financials, and bank statements for the last 3 to 6 months, depending on whether you are salaried or self-employed.",
  },
  {
    question: "Are loan approval, interest rate, and disbursal timelines guaranteed?",
    answer:
      "No. Final loan approval, sanctioned amount, interest rate, processing fees, and disbursal timelines are determined solely by the lending bank or NBFC based on your credit score, income verification, and internal underwriting policies.",
  },
  {
    question: "Can I estimate my monthly installment before applying?",
    answer:
      "Yes. You can use the interactive EMI and eligibility estimation calculator on this page to plan monthly cash flows before submitting an enquiry.",
  },
];

export const metadata = buildMetadata({
  title: "Personal Loan in Noida",
  description:
    "Looking for a Personal Loan in Noida? Crossover Fintech Support helps compare RBI-regulated bank and NBFC offers, check eligibility, documents, and EMI.",
  path: "/services/personal-loan",
  keywords: [
    "Personal Loan in Noida",
    "Unsecured Personal Loan Noida",
    "Personal Loan Eligibility",
    "Personal Loan Documents",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
  { name: "Personal Loan in Noida", path: "/services/personal-loan" },
]);

const serviceSchema = buildServiceSchema({
  name: "Personal Loan Advisory in Noida",
  description:
    "Guided personal loan comparison, eligibility preparation, and documentation assistance in Noida with participating bank and NBFC partners.",
  path: "/services/personal-loan",
  serviceType: "Personal Loan Facilitation",
});

const faqSchema = buildFaqSchema(personalLoanFaqs);

const page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <PersonalLoanPage faqs={personalLoanFaqs} />
    </>
  );
};

export default page;
