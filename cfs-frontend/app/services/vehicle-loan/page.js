import VehicleLoanPage from '@/page/Services/ServicesDetails/VehicleLoan/VehicleLoanPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const carLoanFaqs = [
  {
    question: "How can I apply for a Car Loan in Noida with Crossover Fintech Support?",
    answer:
      "Submit your enquiry online or contact our Noida advisory desk. We review your income profile, explain lender LTV and tenure terms, help compile KYC and income paperwork, and coordinate submission with participating banks and NBFCs.",
  },
  {
    question: "Do partner lenders finance both new cars and commercial vehicles?",
    answer:
      "Yes, partner lenders evaluate financing for new passenger cars, electric vehicles, two-wheelers, and eligible commercial vehicles. If you are looking specifically to finance a pre-owned car, check our Used Car Loan in Noida page.",
  },
  {
    question: "What factors affect car loan down payment and interest rate?",
    answer:
      "Lenders assess ex-showroom or on-road vehicle value, applicant credit history, income stability, employment type, and repayment tenure when determining Loan-to-Value (LTV) coverage and final interest rate.",
  },
  {
    question: "What documents are required for vehicle loan processing?",
    answer:
      "Typically KYC proof (PAN & Aadhaar), address proof, recent salary slips or ITR/business financials, bank statements, and the dealer proforma invoice for the vehicle.",
  },
];

export const metadata = buildMetadata({
  title: "Car Loan in Noida",
  description:
    "Compare Car Loan in Noida and commercial vehicle financing through partner banks and NBFCs. Review eligibility, documents, EMI estimates, and guided support.",
  path: "/services/vehicle-loan",
  keywords: [
    "Car Loan in Noida",
    "Vehicle Loan in Noida",
    "New Car Finance Noida",
    "Commercial Vehicle Loan",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Financial Solutions", path: "/financial-solutions" },
  { name: "Car Loan in Noida", path: "/services/vehicle-loan" },
]);

const serviceSchema = buildServiceSchema({
  name: "Car Loan & Vehicle Finance Advisory in Noida",
  description:
    "Guided assistance for new car loans and commercial vehicle financing in Noida across participating banking and NBFC partners.",
  path: "/services/vehicle-loan",
  serviceType: "Car and Vehicle Loan Facilitation",
});

const faqSchema = buildFaqSchema(carLoanFaqs);

const page = () => {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <VehicleLoanPage faqs={carLoanFaqs} />
    </>
  );
};

export default page;
