import { Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  HeaderSection,
  FooterSection,
} from "@/components/Layout/PublicLayoutElements";

import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  OFFICIAL_LOGO_URL,
  COMPANY_CONTACT,
} from "@/utils/seo";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Crossover Fintech Support | Finance, IT & Business Services",
    template: "%s | Crossover Fintech Support",
  },

  description:
    "Explore financial solutions, IT services, website development and business support from Crossover Fintech Support in Noida. Contact our team today.",

  keywords: [
    "Financial Services in Noida",
    "Best IT Company in Noida",
    "IT Company in Noida",
    "IT Services Company in Noida",
    "Business Support Services",
    "Digital Solutions in Noida",
    "BPO services in Noida",
    "Website Development Company in Noida",
    "Digital Marketing Agency in Noida",
    "Personal Loan in Noida",
    "Business Loan in Noida",
    "Loan Against Property in Noida",
  ],

  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },

  openGraph: {
    title: "Crossover Fintech Support | Finance, IT & Business Services",
    description:
      "Explore financial solutions, IT services, website development and business support from Crossover Fintech Support in Noida. Contact our team today.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Crossover Fintech Support | Finance, IT & Business Services",
    description:
      "Explore financial solutions, IT services, website development and business support from Crossover Fintech Support in Noida.",
    images: [DEFAULT_OG_IMAGE],
  },

  icons: {
    icon: "/favicon.ico",
  },

  category: "Business Services",
};

import PublicChatbotWidget from "@/components/Chatbot/PublicChatbotWidget";

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: OFFICIAL_LOGO_URL,
    email: COMPANY_CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_CONTACT.streetAddress,
      addressLocality: COMPANY_CONTACT.locality,
      addressRegion: COMPANY_CONTACT.region,
      postalCode: COMPANY_CONTACT.postalCode,
      addressCountry: COMPANY_CONTACT.country,
    },
    contactPoint: COMPANY_CONTACT.emails.map((email, index) => ({
      "@type": "ContactPoint",
      telephone: COMPANY_CONTACT.phone,
      email,
      contactType: index === 0 ? "customer service" : "sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    })),
    sameAs: [
      "https://www.facebook.com/profile.php?id=61587398464233",
      "https://www.instagram.com/crossoverfintech/",
      "https://x.com/CFintech93318",
      "https://www.linkedin.com/in/crossover-fintech-9a15b73b6/",
    ],
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    url: SITE_URL,
    image: OFFICIAL_LOGO_URL,
    telephone: COMPANY_CONTACT.phone,
    email: COMPANY_CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_CONTACT.streetAddress,
      addressLocality: COMPANY_CONTACT.locality,
      addressRegion: COMPANY_CONTACT.region,
      postalCode: COMPANY_CONTACT.postalCode,
      addressCountry: COMPANY_CONTACT.country,
    },
    areaServed: "Noida, Delhi NCR, India",
    sameAs: [
      "https://www.facebook.com/profile.php?id=61587398464233",
      "https://www.instagram.com/crossoverfintech/",
      "https://x.com/CFintech93318",
      "https://www.linkedin.com/in/crossover-fintech-9a15b73b6/",
    ],
  };

  return (
    <html lang="en" className={`${poppins.variable} `} suppressHydrationWarning={true}>
      <head suppressHydrationWarning={true}>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-V46RTWFLPB"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-V46RTWFLPB');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const observer = new MutationObserver((mutations) => {
                  for (const mutation of mutations) {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'bis_skin_checked') {
                      mutation.target.removeAttribute('bis_skin_checked');
                    }
                    mutation.addedNodes.forEach(node => {
                      if (node.nodeType === 1 && node.hasAttribute('bis_skin_checked')) {
                        node.removeAttribute('bis_skin_checked');
                      }
                      if (node.querySelectorAll) {
                        node.querySelectorAll('[bis_skin_checked]').forEach(el => el.removeAttribute('bis_skin_checked'));
                      }
                    });
                  }
                });
                observer.observe(document.documentElement, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                  attributeFilter: ['bis_skin_checked']
                });
              })();
            `,
          }}
        />
      </head>
      <body className="bg-gray-50 text-[#102A43]" suppressHydrationWarning={true}>
        <HeaderSection />
        {children}
        <FooterSection />
        <PublicChatbotWidget />
        <SpeedInsights />
      </body>
    </html>
  );
}

