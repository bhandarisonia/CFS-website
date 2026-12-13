"use client";
import React from "react";
import BannerSectionWebsiteDevelopment from "./BannerSectionWebsiteDevelopment";
import ProcessBar from "./ProcessBar";
import WhyChooseOurWebsiteDevelopment from "./WhyChooseOurWebsiteDevelopment ";
import FeaturedOfWebsite from "./FeaturedOfWebsite";
import TypeOfWebsite from "./TypeOfWebsite";
import FaqSection from "@/components/Common/FaqSection";
import CTA from "@/components/HomeSection/CTA";

const WebsiteDevelopment = ({ faqs = [] }) => {
  return (
    <div>
      <BannerSectionWebsiteDevelopment />
      <ProcessBar />
      <WhyChooseOurWebsiteDevelopment />
      <FeaturedOfWebsite />
      <TypeOfWebsite />
      <FaqSection
        title="Web Development &amp; Maintenance — FAQs"
        subtitle="Answers about custom websites, responsive redesigns, SEO architecture, and post-launch support."
        faqs={faqs}
      />

      {/* Dynamic CTA for Website Development */}
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775497014/cfs_assets/tech.jpg"
        titlePart1="Build Fast, Responsive &"
        highlightedText="Custom Websites"
        titlePart2="In Noida"
        subtitle="From business website development and redesigns to ongoing website maintenance services, partner with our Noida engineering team."
        primaryBtnText="Start Your Project"
        secondaryBtnText="Explore Software Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/services/application-development"
      />
    </div>
  );
};

export default WebsiteDevelopment;
