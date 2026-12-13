import React from "react";
import CustomerSupportBanner from "./CustomerSupportBanner";
import SupportServicesSection from "./SupportServicesSection";
import TargetIndustriesSection from "./TargetIndustriesSection";
import SecuritySection from "./SecuritySection";
import TechIntegrationsSection from "./TechIntegrationsSection";
import CTA from "@/components/HomeSection/CTA";
import FaqSection from "@/components/Common/FaqSection";

const CustomerSupport = ({ faqs = [] }) => {
  return (
    <div>
      <CustomerSupportBanner />
      <SupportServicesSection />
      <TargetIndustriesSection />
      <SecuritySection />
      <TechIntegrationsSection />
      <FaqSection
        title="Customer Support Outsourcing in Noida — FAQs"
        subtitle="Common questions about channels, tool integrations, and team onboarding."
        faqs={faqs}
      />
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496532/cfs_assets/customer-support-cta.avif"
        titlePart1="Strengthen Your"
        highlightedText="Customer Support"
        titlePart2="With BPO Teams in Noida"
        subtitle="Build structured voice, email, live chat, and L1/L2 helpdesk workflows managed around your SOPs and SLA expectations."
        primaryBtnText="Request a Support Quote"
        secondaryBtnText="Explore BPO Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/business-support"
      />
    </div>
  );
};

export default CustomerSupport;
