import GameDeveLopmentPage from "@/page/Services/ServicesDetails/GameDevelopment/GameDeveLopmentPage";
import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

export const gameDevFaqs = [
  {
    question: "What types of game development does Crossover Fintech Support handle?",
    answer:
      "Our Noida tech team develops Android and iOS mobile games, responsive browser-based games, interactive 2D/3D product experiences, multiplayer back-ends, and custom game UI/UX systems.",
  },
  {
    question: "Can Crossover handle testing and ongoing updates after launch?",
    answer:
      "Yes. Our delivery workflow covers concept planning, core development, device compatibility and performance testing, launch coordination, and post-launch maintenance.",
  },
];

export const metadata = buildMetadata({
  title: "Game Development Services in Noida",
  description:
    "Interactive 2D/3D mobile and web game development in Noida by Crossover Fintech Support—UI/UX, multiplayer backends, QA testing, and post-launch updates.",
  path: "/services/game-development",
  keywords: [
    "Game Development Services in Noida",
    "Mobile Game Development",
    "Web-Based Games India",
    "IT Services Company in Noida",
    "Crossover Fintech Support",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Technical Services", path: "/technical-services" },
  { name: "Game Development", path: "/services/game-development" },
]);

const serviceSchema = buildServiceSchema({
  name: "Game Development Services in Noida",
  description:
    "Mobile, browser, 2D/3D, and multiplayer game development and QA support delivered from Noida.",
  path: "/services/game-development",
  serviceType: "Game Development",
});

const faqSchema = buildFaqSchema(gameDevFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <GameDeveLopmentPage faqs={gameDevFaqs} />
    </div>
  );
};

export default page;
