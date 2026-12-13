import React from "react";
import BulkHiringBanner from "./BulkHiringBanner";
import BulkHiringServices from "./BulkHiringServices";
import WhyChooseBulkHiring from "./WhyChooseBulkHiring";
import FaqSection from "@/components/Common/FaqSection";
import CTA from "@/components/HomeSection/CTA";

const BulkHiringServicesPage = ({ faqs = [] }) => {
  return (
    <div>
      <BulkHiringBanner />
      <BulkHiringServices />
      <WhyChooseBulkHiring />
      <FaqSection
        title="Bulk Hiring Services in Noida — FAQs"
        subtitle="Common questions about screening criteria, drive logistics, and SPOC coordination."
        faqs={faqs}
      />

      {/* Dynamic CTA for B2B Bulk Hiring */}
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496505/cfs_assets/bulk-hiring-cta.jpg"
        titlePart1="Scale Your Hiring Pipeline"
        highlightedText="With Structured Screening"
        titlePart2="In Noida"
        subtitle="Share your role specifications, headcount goals, and screening benchmarks with our Noida recruitment support team."
        primaryBtnText="Share Your Hiring Needs"
        secondaryBtnText="Explore BPO Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/business-support"
      />
    </div>
  );
};

export default BulkHiringServicesPage;
