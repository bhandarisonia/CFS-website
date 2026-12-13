import CTA from "@/components/HomeSection/CTA";
import FaqSection from "@/components/Common/FaqSection";
import JsonLd from "@/components/Common/JsonLd";
import TelecallingBanner from "@/page/Services/ServicesDetails/TelecallingSupport/TelecallingBanner";
import TelecallingProcessSection from "@/page/Services/ServicesDetails/TelecallingSupport/TelecallingProcessSection";
import TelecallingQASection from "@/page/Services/ServicesDetails/TelecallingSupport/TelecallingQASection";
import TelecallingServicesSection from "@/page/Services/ServicesDetails/TelecallingSupport/TelecallingServicesSection";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";
import React from "react";

export const telecallingFaqs = [
  {
    question: "What Telecalling Services do you offer from Noida?",
    answer:
      "We manage B2B and B2C lead qualification calls, appointment setting for sales teams, renewal and payment follow-ups, onboarding check-ins, and structured customer feedback surveys.",
  },
  {
    question: "How do callers log outcomes and follow-ups during outreach campaigns?",
    answer:
      "Our callers work directly inside your CRM or structured call-disposition sheets so every call status, callback window, and meeting note stays visible to your internal sales team.",
  },
  {
    question: "How do you maintain quality and compliance during outbound calling?",
    answer:
      "Every campaign starts with script alignment, objection-handling calibration, TRAI DND list screening for opted data, and regular supervisor call audits.",
  },
];

export const metadata = buildMetadata({
  title: "Telecalling Services in Noida | Outreach BPO",
  description:
    "Launch structured B2B & B2C Telecalling Services in Noida: lead qualification, appointment setting, customer follow-ups & CRM reporting by Crossover.",
  path: "/services/Telecalling-and-Outreach-Support",
  keywords: [
    "Telecalling Services",
    "Telecalling Services in Noida",
    "BPO Services in Noida",
    "Business Process Outsourcing",
    "Lead Generation Services",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "BPO Services", path: "/business-support" },
  { name: "Telecalling Services", path: "/services/Telecalling-and-Outreach-Support" },
]);

const serviceSchema = buildServiceSchema({
  name: "Telecalling & Outreach Support Services in Noida",
  description:
    "Managed inbound/outbound telecalling, B2B appointment setting, lead qualification, and survey follow-ups in Noida.",
  path: "/services/Telecalling-and-Outreach-Support",
  serviceType: "Telecalling and Outreach Support",
});

const faqSchema = buildFaqSchema(telecallingFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <TelecallingBanner />
      <TelecallingServicesSection />
      <TelecallingQASection />
      <TelecallingProcessSection />
      <FaqSection
        title="Telecalling &amp; Outreach Services in Noida — FAQs"
        subtitle="Common questions about calling scripts, CRM dispositions, and supervisor QA reviews."
        faqs={telecallingFaqs}
      />
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496505/cfs_assets/bulk-hiring-cta.jpg"
        titlePart1="Strengthen Your"
        highlightedText="Sales & Follow-Up"
        titlePart2="Outreach in Noida"
        subtitle="Free your account closers from repetitive prospecting calls. Let our Noida telecalling specialists qualify leads and coordinate calendar follow-ups."
        primaryBtnText="Plan Your Calling Campaign"
        secondaryBtnText="Explore BPO Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/business-support"
      />
    </div>
  );
};

export default page;
