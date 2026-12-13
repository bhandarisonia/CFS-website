import CTA from "@/components/HomeSection/CTA";
import React from "react";
import SEOBanner from "./SEOBanner";
import CoreSEOServices from "./CoreSEOServices";
import SEOProcess from "./SEOProcess";
import FaqSection from "@/components/Common/FaqSection";

const SEOPage = ({ faqs = [] }) => {
  return (
    <div>
      {/* =========== Banner Section ========== */}
      <SEOBanner />

      {/* ======== Core SEO Services =========== */}
      <CoreSEOServices />

      {/* ================ SEOProcess ============== */}
      <SEOProcess />

      {/* ================ FAQs ============== */}
      <FaqSection
        title="SEO Services in Noida — Frequently Asked Questions"
        subtitle="Common questions on technical audits, local rankings, and search-safe organic optimization."
        faqs={faqs}
      />

      {/* Dynamic CTA for SEO Services */}
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496733/cfs_assets/digital-marketing-cta.jpg"
        titlePart1="Strengthen Search Rankings &"
        highlightedText="Grow Organic Leads"
        titlePart2="In Noida"
        subtitle="Partner with our Noida SEO specialists for clean technical architecture, high-intent keyword targeting, and Search Console reporting."
        primaryBtnText="Request Your SEO Audit"
        secondaryBtnText="Explore Digital Marketing"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/services/digital-marketing"
      />
    </div>
  );
};

export default SEOPage;
