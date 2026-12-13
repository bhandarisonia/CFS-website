import React from "react";
import Link from "next/link";
import {
  FaBuilding,
  FaIdCardClip,
  FaBullseye,
  FaBriefcase,
  FaBookOpen,
  FaBlog,
  FaCircleCheck,
} from "react-icons/fa6";

const TypeOfWebsite = () => {
  const websiteTypes = [
    { title: "Business Website Development", desc: "Corporate portals and B2B service sites built for trust and lead generation.", icon: <FaBuilding size={20} /> },
    { title: "Custom Website Development", desc: "Tailored Next.js and MERN architectures with custom APIs and workflows.", icon: <FaIdCardClip size={20} /> },
    { title: "Responsive Website Design", desc: "Fluid layouts engineered to adapt cleanly across mobile, tablet, and desktop.", icon: <FaBullseye size={20} /> },
    { title: "Website Redesign & Speed Overhaul", desc: "Modernize legacy sites with cleaner UX, stronger Core Web Vitals, and SEO hygiene.", icon: <FaBriefcase size={20} /> },
    { title: "Website Maintenance Services", desc: "Ongoing security updates, uptime checks, bug fixes, and CMS content support.", icon: <FaBookOpen size={20} /> },
    { title: "Full-Stack Software Development", desc: "Need mobile apps or custom business software? Explore our software engineering team.", icon: <FaBlog size={20} />, href: "/services/application-development" },
  ];

  const businessValues = [
    "Responsive design tailored for mobile-first search indexing",
    "Clean Next.js / React semantic HTML & structured schema",
    "Ongoing website maintenance keeps plugins & packages patched",
    "Conversion-ready contact forms and WhatsApp / enquiry flows",
    "Seamless pairing with SEO & Google Ads campaigns",
  ];

  return (
    <section className="py-24 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: What We Build */}
          <div>
            <p className="text-[#fd741e] font-bold tracking-widest uppercase text-sm mb-3">
              Our Expertise
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-[#094a84] mb-6 leading-tight">
              Web Development, Redesign &amp; Maintenance Services
            </h2>
            <p className="text-gray-600 mb-10 text-lg">
              Whether launching your first corporate portal, commissioning custom web development, planning a responsive website redesign, or hiring a team for website maintenance services in Noida, we align engineering with business outcomes.
            </p>

            <div className="space-y-4">
              {websiteTypes.map((type, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-100 hover:translate-x-2 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center text-[#fd741e] group-hover:bg-[#fd741e] group-hover:text-white transition-colors duration-300 shrink-0">
                    {type.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 group-hover:text-[#094a84] transition-colors">
                      {type.href ? (
                        <Link href={type.href} className="hover:underline">
                          {type.title} →
                        </Link>
                      ) : (
                        type.title
                      )}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{type.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why It Matters (Dark Premium Card) */}
          <div className="relative">
            {/* Decorative background element */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#fd741e] to-orange-400 rounded-[2.5rem] blur-lg opacity-20"></div>
            
            <div className="relative bg-[#094a84] rounded-3xl p-10 md:p-14 shadow-2xl overflow-hidden">
              {/* Abstract corner shape */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-bl-full"></div>
              
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                Why This Matters for Your Business
              </h2>
              <div className="w-16 h-1 bg-[#fd741e] rounded-full mb-8"></div>
              
              <p className="text-blue-100 mb-8 text-lg leading-relaxed">
                A fast, well-maintained website acts as your highest-converting sales asset—especially when paired with structured <Link href="/services/seo" className="text-orange-300 underline hover:text-white">SEO Services in Noida</Link>.
              </p>

              <ul className="space-y-6">
                {businessValues.map((value, index) => (
                  <li key={index} className="flex items-start gap-4 group">
                    <FaCircleCheck 
                      className="text-[#fd741e] mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" 
                      size={24} 
                    />
                    <span className="text-xl font-medium text-white tracking-wide">
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TypeOfWebsite;