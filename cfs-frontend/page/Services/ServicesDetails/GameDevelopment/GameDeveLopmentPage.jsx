"use client";
import React from "react";
import GameBanner from "./GameBanner";
import ProcessBar from "./ProcessBar";
import WhyChooseOurGameDevelopment from "./WhyChooseOurGameDevelopment";
import WhatWeDo from "./WhatWeDo";
import FaqSection from "@/components/Common/FaqSection";
import CTA from "@/components/HomeSection/CTA";

const GameDeveLopmentPage = ({ faqs = [] }) => {
  return (
    <div>
      <GameBanner />
      <ProcessBar />
      <WhyChooseOurGameDevelopment />
      <WhatWeDo />
      <FaqSection
        title="Game Development — Frequently Asked Questions"
        subtitle="Common questions about mobile/web game delivery, optimization, and maintenance."
        faqs={faqs}
      />

      {/* Dynamic CTA for Game Development */}
      <CTA
        backgroundImage="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775497014/cfs_assets/tech.jpg"
        titlePart1="Build Engaging,"
        highlightedText="Interactive Games"
        titlePart2="Across Web & Mobile"
        subtitle="From 2D/3D game interfaces to smooth browser and mobile mechanics, talk to our Noida tech team about your interactive build."
        primaryBtnText="Discuss Your Game Idea"
        secondaryBtnText="Explore IT Services"
        onPrimaryClick="/contact-us"
        onSecondaryClick="/technical-services"
      />
    </div>
  );
};

export default GameDeveLopmentPage;
