import React from "react";
import DigitalMarketingBanner from "./DigitalMarketingBanner";
import DigitalMarketingTimeLine from "./DigitalMarketingTimeLine";
import { Divider } from "@mui/material";
import DigitalMarketingDetails from "./DigitalMarketingDetails";
import FaqSection from "@/components/Common/FaqSection";
import CTA from "@/components/HomeSection/CTA";

const DigitalMarketingPage = ({ faqs = [] }) => {
  return (
    <div className="">
      <DigitalMarketingBanner />
      <Divider />
      <DigitalMarketingDetails />
      <DigitalMarketingTimeLine />
      <FaqSection
        title="Digital Marketing Services in Noida — FAQs"
        subtitle="Clear answers on SEO, Google Ads management, social media marketing, and lead generation workflows."
        faqs={faqs}
      />

      {/* Dynamic CTA for Digital Marketing */}
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496733/cfs_assets/digital-marketing-cta.jpg"
        titlePart1="Performance-Focused"
        highlightedText="Digital Marketing"
        titlePart2="In Noida"
        subtitle="Connect with our Noida marketing specialists to audit your website funnel, search rankings, Google Ads campaigns, and social presence."
        primaryBtnText="Request a Marketing Audit"
        secondaryBtnText="Explore SEO Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/services/seo"
      />
    </div>
  );
};

export default DigitalMarketingPage;
