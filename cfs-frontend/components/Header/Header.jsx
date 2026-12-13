"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import { MdFacebook, MdPhone, MdClose, MdAdminPanelSettings } from "react-icons/md";
import {
  IoLogoLinkedin,
  IoLogoTwitter,
  IoMdMenu,
  IoIosArrowDown,
} from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import { FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { servicesData } from "@/utils/Utils";
import { EASE_SMOOTH } from "@/components/Common/MotionPrimitives";

const INSIGHTS_MENU = [
  { name: "Blog", href: "/blog" },
  { name: "Industry Updates", href: "/industry-update" },
  { name: "Hiring Trend", href: "/careers" },
];

const DIRECT_NAV_LINKS = [
  { name: "Industries", href: "/industries" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact-us" },
];

const SOCIAL_LINKS = [
  { href: "https://www.facebook.com/profile.php?id=61587398464233", icon: MdFacebook, label: "Facebook" },
  { href: "https://x.com/CFintech93318", icon: IoLogoTwitter, label: "Twitter" },
  { href: "https://www.instagram.com/crossoverfintech/", icon: RiInstagramFill, label: "Instagram" },
  { href: "https://www.linkedin.com/in/crossover-fintech-9a15b73b6/", icon: IoLogoLinkedin, label: "LinkedIn" },
];

const dropdownMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 6 },
  transition: { duration: 0.2, ease: EASE_SMOOTH },
};

const Header = () => {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubMenu, setMobileSubMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileSubMenu(null);
  };

  const isNavActive = (key) => {
    if (key === "services") return pathname?.startsWith("/services");
    if (key === "industries") return pathname?.startsWith("/industries");
    if (key === "insights") {
      return (
        pathname?.startsWith("/insight") ||
        pathname?.startsWith("/blog") ||
        pathname?.startsWith("/industry-update")
      );
    }
    if (key === "careers") return pathname?.startsWith("/careers");
    if (key === "contact") return pathname?.startsWith("/contact-us");
    return false;
  };

  return (
    <header className="w-full sticky top-0 right-0 z-50" suppressHydrationWarning={true}>
      {/* --- Top Navbar --- */}
      <nav
        className="bg-[#102a43] w-full py-2 flex flex-wrap items-center justify-between text-white px-4 md:px-10 gap-x-4 gap-y-2 border-b border-white/10"
        suppressHydrationWarning={true}
      >
        <section className="flex items-center">
          <a
            href="tel:+919990782525"
            className="flex items-center gap-2 text-gray-100 hover:text-orange-400 transition-colors duration-200 text-xs sm:text-sm font-medium"
          >
            <MdPhone className="w-4 h-4 text-[#FD741E]" />
            <span>+91 99907 82525</span>
          </a>
        </section>

        <section className="flex items-center gap-4 ml-auto" suppressHydrationWarning={true}>
          <div className="hidden md:flex items-center gap-4" suppressHydrationWarning={true}>
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-gray-300 hover:text-[#FD741E] transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>

          <span className="hidden md:block h-4 w-px bg-white/20" aria-hidden="true" />

          <Link
            href="/admin/login"
            rel="nofollow"
            className="flex items-center gap-1.5 bg-[#FD741E] hover:bg-[#e66316] text-white px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 shadow-sm active:scale-95 whitespace-nowrap"
          >
            <MdAdminPanelSettings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Admin Login</span>
          </Link>
        </section>
      </nav>

      {/* --- Main Navbar --- */}
      <nav
        className={`w-full h-16 md:h-20 items-center justify-between flex px-4 md:px-10 relative transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(16,42,67,0.08)] border-slate-200/80"
            : "bg-white/95 backdrop-blur-sm shadow-sm border-slate-100"
        }`}
        suppressHydrationWarning={true}
      >
        {/* Clean Logo with Smooth Load & Hover Motion */}
        <Link href="/" className="shrink-0 flex items-center">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          >
            <Image
              src="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496900/cfs_assets/logo.png"
              width={180}
              height={75}
              className="w-28 sm:w-32 md:w-36 max-h-[42px] md:max-h-[52px] h-auto object-contain contrast-[1.15] brightness-95 drop-shadow-sm"
              alt="Crossover FinTech Support"
              unoptimized={true}
              priority
            />
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <menu className="hidden md:flex items-center gap-7 lg:gap-8 h-full" suppressHydrationWarning={true}>
          {/* Services Dropdown */}
          <div
            className="h-full flex items-center relative"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
            suppressHydrationWarning
          >
            <Link
              href="/services"
              className={`flex items-center gap-1 font-semibold text-sm lg:text-[15px] h-full border-b-2 transition-colors duration-200 ${
                activeDropdown === "services" || isNavActive("services")
                  ? "border-[#fd741e] text-[#fd741e]"
                  : "border-transparent text-[#102a43] hover:text-[#fd741e]"
              }`}
            >
              <span>Services</span>
              <motion.span
                animate={{ rotate: activeDropdown === "services" ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex"
              >
                <IoIosArrowDown />
              </motion.span>
            </Link>
            <AnimatePresence>
              {activeDropdown === "services" && (
                <motion.div
                  {...dropdownMotion}
                  className="absolute top-full left-0 p-6 w-[520px] bg-white shadow-[0_20px_50px_rgba(16,42,67,0.14)] rounded-b-2xl border border-slate-100 border-t-2 border-t-[#fd741e] grid grid-cols-2 gap-6 z-50"
                >
                  {servicesData.map((item, i) => (
                    <div key={i}>
                      <p className="text-xs font-bold text-[#fd741e] uppercase tracking-wider mb-3 pb-1 border-b border-orange-100">
                        {item.mainServiceName}
                      </p>
                      <ul className="space-y-2">
                        {item.ServicesName.map((sub, idx) => (
                          <li key={idx}>
                            <Link
                              href={sub.link}
                              onClick={() => setActiveDropdown(null)}
                              className="text-gray-600 text-sm hover:text-[#fd741e] hover:translate-x-1 inline-block transition-all duration-200"
                            >
                              • {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/industries"
            className={`relative font-semibold text-sm lg:text-[15px] py-2 transition-colors duration-200 group ${
              isNavActive("industries")
                ? "text-[#fd741e]"
                : "text-[#102a43] hover:text-[#fd741e]"
            }`}
          >
            Industries
            <span
              className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#fd741e] rounded-full transition-transform duration-200 origin-left ${
                isNavActive("industries") ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>

          {/* Insights Dropdown */}
          <div
            className="h-full flex items-center relative"
            onMouseEnter={() => setActiveDropdown("insights")}
            onMouseLeave={() => setActiveDropdown(null)}
            suppressHydrationWarning={true}
          >
            <Link
              href="/insight"
              className={`flex items-center gap-1 font-semibold text-sm lg:text-[15px] h-full border-b-2 transition-colors duration-200 ${
                activeDropdown === "insights" || isNavActive("insights")
                  ? "border-[#fd741e] text-[#fd741e]"
                  : "border-transparent text-[#102a43] hover:text-[#fd741e]"
              }`}
            >
              <span>Insight</span>
              <motion.span
                animate={{ rotate: activeDropdown === "insights" ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex"
              >
                <IoIosArrowDown />
              </motion.span>
            </Link>
            <AnimatePresence>
              {activeDropdown === "insights" && (
                <motion.div
                  {...dropdownMotion}
                  className="absolute top-full left-0 w-56 bg-white shadow-[0_20px_50px_rgba(16,42,67,0.14)] p-3 flex flex-col gap-1 rounded-b-2xl border border-slate-100 border-t-2 border-t-[#fd741e] z-50"
                >
                  {INSIGHTS_MENU.map((item, i) => (
                    <Link
                      key={i}
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      className="text-[#102a43] hover:text-[#fd741e] hover:bg-orange-50/70 px-3 py-2 rounded-xl font-medium text-sm transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            { name: "Careers", href: "/careers", key: "careers" },
            { name: "Contact Us", href: "/contact-us", key: "contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative font-semibold text-sm lg:text-[15px] py-2 transition-colors duration-200 group whitespace-nowrap ${
                isNavActive(item.key)
                  ? "text-[#fd741e]"
                  : "text-[#102a43] hover:text-[#fd741e]"
              }`}
            >
              {item.name}
              <span
                className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#fd741e] rounded-full transition-transform duration-200 origin-left ${
                  isNavActive(item.key) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </menu>

        <div className="flex items-center gap-2.5 sm:gap-4" suppressHydrationWarning={true}>
          <Link
            href="/contact-us"
            className="hidden md:flex px-5 h-10 text-white text-sm font-semibold bg-[#FD741E] hover:bg-[#e66316] items-center justify-center gap-2 rounded-full transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 whitespace-nowrap group"
          >
            <span>Get A Quote</span>
            <FaLocationArrow className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <Link
            href="/contact-us"
            className="md:hidden px-3.5 py-1.5 text-xs text-white font-bold bg-[#FD741E] flex items-center justify-center gap-1 rounded-full hover:bg-[#e66316] transition-colors active:scale-95 whitespace-nowrap"
          >
            Contact Now
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden text-3xl text-[#102a43] p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <IoMdMenu />
          </button>
        </div>
      </nav>

      {/* --- Mobile Sidebar --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[100] md:hidden"
            onClick={closeMobileMenu}
            suppressHydrationWarning={true}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="w-[82%] max-w-[310px] h-full bg-white flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              suppressHydrationWarning={true}
            >
              <div className="p-5 flex justify-between items-center border-b border-slate-100" suppressHydrationWarning={true}>
                <Image
                  src="https://res.cloudinary.com/dcgxjwv68/image/upload/v1775496900/cfs_assets/logo.png"
                  width={160}
                  height={64}
                  alt="Crossover Fintech Support logo"
                  className="w-28 max-h-[42px] h-auto object-contain"
                  unoptimized={true}
                />
                <button
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                >
                  <MdClose className="text-2xl text-[#102a43]" />
                </button>
              </div>

              <nav className="p-6 flex flex-col gap-4 overflow-y-auto flex-1">
                <div suppressHydrationWarning>
                  <button
                    onClick={() =>
                      setMobileSubMenu(mobileSubMenu === "services" ? null : "services")
                    }
                    className="flex items-center justify-between w-full font-bold text-[#102a43] py-1"
                  >
                    Services
                    <motion.span
                      animate={{ rotate: mobileSubMenu === "services" ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IoIosArrowDown />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSubMenu === "services" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="pl-4 mt-2 flex flex-col gap-3 border-l-2 border-orange-200 overflow-hidden"
                      >
                        {servicesData.map((item, i) => (
                          <div key={i} className="mb-1">
                            <p className="text-xs font-bold text-orange-500 uppercase mb-1">
                              {item.mainServiceName}
                            </p>
                            {item.ServicesName.map((sub, idx) => (
                              <Link
                                key={idx}
                                href={sub.link}
                                onClick={closeMobileMenu}
                                className="block py-1 text-sm text-gray-600 hover:text-orange-500 transition-colors"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div suppressHydrationWarning>
                  <button
                    onClick={() =>
                      setMobileSubMenu(mobileSubMenu === "insights" ? null : "insights")
                    }
                    className="flex items-center justify-between w-full font-bold text-[#102a43] py-1"
                  >
                    Insights
                    <motion.span
                      animate={{ rotate: mobileSubMenu === "insights" ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <IoIosArrowDown />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSubMenu === "insights" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="pl-4 mt-2 flex flex-col gap-2 border-l-2 border-orange-200 overflow-hidden"
                      >
                        {INSIGHTS_MENU.map((item, i) => (
                          <Link
                            key={i}
                            href={item.href}
                            onClick={closeMobileMenu}
                            className="text-sm text-gray-600 py-1 hover:text-orange-500 transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {DIRECT_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="font-bold text-[#102a43] py-1 hover:text-[#fd741e] transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div className="p-6 border-t border-slate-100 space-y-3" suppressHydrationWarning>
                <a
                  href="tel:+919990782525"
                  className="flex items-center justify-center gap-2 w-full bg-slate-100 text-[#102a43] py-2.5 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors"
                >
                  <MdPhone className="w-4 h-4 text-[#FD741E]" />
                  +91 99907 82525
                </a>
                <Link
                  href="/admin/login"
                  rel="nofollow"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center gap-2 w-full bg-[#102a43] text-white py-2.5 rounded-xl font-bold text-sm hover:bg-[#193b5c] transition-colors"
                >
                  <MdAdminPanelSettings className="w-4 h-4 text-[#FD741E]" />
                  Admin Login
                </Link>
                <Link
                  href="/contact-us"
                  onClick={closeMobileMenu}
                  className="block w-full text-center bg-[#FD741E] text-white py-3 rounded-xl font-bold"
                >
                  Get A Quote
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
