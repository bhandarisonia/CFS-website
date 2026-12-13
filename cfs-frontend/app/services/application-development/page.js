import AppDevelopmentPage from '@/page/Services/ServicesDetails/app-development/AppDevelopmentPage';
import React from 'react';
import JsonLd from '@/components/Common/JsonLd';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from '@/utils/seo';

export const softwareDevFaqs = [
  {
    question: "What software and app development services do you provide in Noida?",
    answer:
      "Our Software Development Company in Noida engineers native iOS and Android mobile apps, cross-platform Flutter and React Native builds, Windows/macOS/Linux desktop software, enterprise ERP/CRM systems, and custom API integrations.",
  },
  {
    question: "Do you handle custom software integration with existing web platforms?",
    answer:
      "Yes. Alongside building web portals on our Website Development team, we connect REST APIs, authentication layers, cloud databases, and internal CRM/ERP tools so data stays synchronized across mobile, desktop, and web.",
  },
  {
    question: "Can you modernize or maintain existing legacy business software?",
    answer:
      "Yes. We help modernize older software architectures with responsive frontends, cloud backends, dependency upgrades, bug fixes, and structured post-launch maintenance.",
  },
];

export const metadata = buildMetadata({
  title: "Software Development Company in Noida | Apps",
  description:
    "Partner with a Software Development Company in Noida for mobile apps, desktop software, custom ERP/CRM systems, API integration & ongoing maintenance.",
  path: "/services/application-development",
  keywords: [
    "Software Development Company in Noida",
    "IT Services Company in Noida",
    "Mobile App Development Noida",
    "Custom Software Development",
    "Enterprise Application Services",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Technical Services", path: "/technical-services" },
  { name: "Software & App Development", path: "/services/application-development" },
]);

const serviceSchema = buildServiceSchema({
  name: "Software & Application Development Company in Noida",
  description:
    "Custom software development, mobile application engineering, desktop platforms, and ERP/CRM integrations delivered in Noida.",
  path: "/services/application-development",
  serviceType: "Software and Application Development",
});

const faqSchema = buildFaqSchema(softwareDevFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <AppDevelopmentPage faqs={softwareDevFaqs} />
    </div>
  );
};

export default page;