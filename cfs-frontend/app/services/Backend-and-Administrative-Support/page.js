import CTA from '@/components/HomeSection/CTA';
import FaqSection from '@/components/Common/FaqSection';
import JsonLd from '@/components/Common/JsonLd';
import BackendOnboarding from '@/page/Services/ServicesDetails/BackendSupport/BackendOnboarding';
import BackendQASection from '@/page/Services/ServicesDetails/BackendSupport/BackendQASection';
import BackendSecuritySection from '@/page/Services/ServicesDetails/BackendSupport/BackendSecuritySection';
import BackendServicesSection from '@/page/Services/ServicesDetails/BackendSupport/BackendServicesSection';
import BackendSupportBanner from '@/page/Services/ServicesDetails/BackendSupport/BackendSupportBanner';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';
import React from 'react';

export const backOfficeFaqs = [
  {
    question: "What tasks are included in Back Office Support Services in Noida?",
    answer:
      "Our Noida BPO team manages online and offline data entry, CRM hygiene and cleansing, KYC and application form checking, e-commerce order and catalog updates, and daily/weekly MIS reporting.",
  },
  {
    question: "How do you maintain quality control across repetitive administrative tasks?",
    answer:
      "Every critical batch follows a maker-checker workflow with field-validation rules and periodic QA supervisor sampling aligned to agreed operational SLAs.",
  },
  {
    question: "Can Back Office Support connect with our internal portal or PMIS?",
    answer:
      "Yes. Our onboarding team reviews your Standard Operating Procedure (SOP), configures permissioned access to your portal or spreadsheet workflow, and maintains clear daily reporting.",
  },
];

export const metadata = buildMetadata({
  title: "Back Office Support Services in Noida | BPO Admin",
  description:
    "Delegate data entry, KYC checks, MIS reporting & order admin with Back Office Support Services in Noida from Crossover Fintech Support.",
  path: "/services/Backend-and-Administrative-Support",
  keywords: [
    "Back Office Support Services",
    "BPO Services in Noida",
    "Business Process Outsourcing",
    "Data Entry Services Noida",
    "MIS Reporting & KYC Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "BPO Services", path: "/business-support" },
  { name: "Back Office Support Services", path: "/services/Backend-and-Administrative-Support" },
]);

const serviceSchema = buildServiceSchema({
  name: "Back Office & Administrative Support Services in Noida",
  description:
    "Data digitization, KYC verification support, PMIS workflow administration, and e-commerce order processing in Noida.",
  path: "/services/Backend-and-Administrative-Support",
  serviceType: "Back Office Support Services",
});

const faqSchema = buildFaqSchema(backOfficeFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BackendSupportBanner />
      <BackendServicesSection />
      <BackendSecuritySection />
      <BackendQASection />
      <BackendOnboarding />
      <FaqSection
        title="Back Office Support Services in Noida — FAQs"
        subtitle="Common questions about maker-checker QA, SOP alignment, and administrative outsourcing."
        faqs={backOfficeFaqs}
      />
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496505/cfs_assets/bulk-hiring-cta.jpg"
        titlePart1="Focus on Core Growth,"
        highlightedText="Outsource Back-Office"
        titlePart2="Operations in Noida"
        subtitle="Routine data entry, MIS reporting, and application checking shouldn't slow your core team down. Partner with Crossover Fintech Support for structured back-office workflows."
        primaryBtnText="Outsource Your Backend Now"
        secondaryBtnText="Explore BPO Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/business-support"
      />
    </div>
  );
};

export default page;