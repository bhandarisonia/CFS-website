import CustomerSupport from "@/page/Services/ServicesDetails/customer-support-outsourcing/CustomerSupport";
import React from "react";
import JsonLd from "@/components/Common/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
} from "@/utils/seo";

export const customerSupportFaqs = [
  {
    question: "What channels do your Customer Support Services in Noida cover?",
    answer:
      "We manage inbound and outbound voice support, email ticket queues, live website chat responses, social media comment/DM moderation, and L1/L2 troubleshooting workflows.",
  },
  {
    question: "Can Crossover support teams work inside our existing helpdesk or CRM?",
    answer:
      "Yes. Our agents integrate into common helpdesks and CRMs including Zendesk, Freshdesk, Zoho Desk, Jira Service Desk, Salesforce, and HubSpot based on your team's permissions and SOPs.",
  },
  {
    question: "What languages and industries do you support?",
    answer:
      "Our Noida BPO team handles English and Hindi customer interactions across fintech, e-commerce, SaaS, services, and logistics workflows.",
  },
];

export const metadata = buildMetadata({
  title: "Customer Support Services & Outsourcing Noida",
  description:
    "Partner with Crossover Fintech Support in Noida for Customer Support Services across voice, email, live chat, L1/L2 helpdesk & back-office ticketing.",
  path: "/services/customer-support-outsourcing",
  keywords: [
    "Customer Support Services",
    "BPO Services in Noida",
    "Business Process Outsourcing",
    "Customer Support Outsourcing Noida",
    "Helpdesk Outsourcing",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "BPO & Business Support", path: "/business-support" },
  { name: "Customer Support Services", path: "/services/customer-support-outsourcing" },
]);

const serviceSchema = buildServiceSchema({
  name: "Customer Support Services in Noida",
  description:
    "Omnichannel voice, chat, email, and L1/L2 technical helpdesk outsourcing delivered from Noida.",
  path: "/services/customer-support-outsourcing",
  serviceType: "Customer Support Outsourcing",
});

const faqSchema = buildFaqSchema(customerSupportFaqs);

const page = () => {
  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <CustomerSupport faqs={customerSupportFaqs} />
    </div>
  );
};

export default page;
