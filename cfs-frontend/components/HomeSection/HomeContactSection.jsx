"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Phone,
  Mail,
  Briefcase,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";
import api from "@/utils/api";
import { EASE_SMOOTH } from "@/components/Common/MotionPrimitives";
import { COMPANY_CONTACT } from "@/utils/seo";

const SERVICE_OPTIONS = [
  "BPO & Customer Support",
  "Finance & Accounting",
  "IT-Enabled Services",
  "Web & App Development",
  "Digital Marketing & SEO",
  "Corporate Travel Support",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  service: "BPO & Customer Support",
  message: "",
};

const HomeContactSection = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.text) setStatus({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const { data } = await api.post("/leads", {
        type: "contact",
        firstName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        subject: `Homepage Inquiry - ${formData.service}`,
        message:
          formData.message.trim() || `Consultation request for ${formData.service}`,
      });

      if (data.success) {
        setStatus({
          type: "success",
          text: "Request sent! Our specialist will reach out within 24 hours.",
        });
        setFormData(INITIAL_FORM);
      }
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.response?.data?.message ||
          "Could not submit right now. Please call +91 99907 82525.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quick-contact"
      className="relative w-full py-10 md:py-14 px-4 sm:px-6 md:px-10 bg-slate-100/80 border-b border-slate-200/70"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="rounded-3xl bg-white border border-slate-200 shadow-[0_20px_50px_rgba(16,42,67,0.09)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* LEFT INFO COLUMN */}
          <div className="lg:col-span-4 bg-[#102A43] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-orange-300 text-[11px] font-bold uppercase tracking-wider">
                Free Consultation
              </span>

              <h2 className="text-2xl sm:text-[26px] font-black tracking-tight leading-snug">
                Talk to Our <span className="text-[#FD741E]">Experts</span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Share your goals and get a tailored FinTech, BPO, or IT solution plan within 24 hours.
              </p>

              <div className="space-y-2.5 pt-2">
                <a
                  href="tel:+919990782525"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#FD741E]/20 text-[#FD741E] group-hover:bg-[#FD741E] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      24/7 Helpline
                    </p>
                    <p className="text-sm font-bold text-white">+91 99907 82525</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.06] border border-white/10 transition-colors group">
                  <span className="w-9 h-9 rounded-lg bg-[#FD741E]/20 text-[#FD741E] group-hover:bg-[#FD741E] group-hover:text-white flex items-center justify-center transition-colors shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex flex-col gap-0.5">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      Email Support
                    </p>
                    {COMPANY_CONTACT.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="text-xs font-semibold text-white hover:text-[#FD741E] transition-colors break-all"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Confidential &amp; NDA Protected</span>
            </div>
          </div>

          {/* RIGHT FORM COLUMN */}
          <div className="lg:col-span-8 p-6 sm:p-8 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#102A43]">
                  Request Your Free Consultation
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Fill in your details below and our team will call you back.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                Replies in &lt; 24 hrs
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/80 pl-10 pr-4 py-2.5 text-sm font-medium text-[#102A43] placeholder:text-slate-400 focus:bg-white focus:border-[#FD741E] focus:ring-2 focus:ring-orange-500/15 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 99999 99999"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/80 pl-10 pr-4 py-2.5 text-sm font-medium text-[#102A43] placeholder:text-slate-400 focus:bg-white focus:border-[#FD741E] focus:ring-2 focus:ring-orange-500/15 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                    Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/80 pl-10 pr-4 py-2.5 text-sm font-medium text-[#102A43] placeholder:text-slate-400 focus:bg-white focus:border-[#FD741E] focus:ring-2 focus:ring-orange-500/15 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                    Service Needed
                  </label>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/80 pl-10 pr-4 py-2.5 text-sm font-semibold text-[#102A43] focus:bg-white focus:border-[#FD741E] focus:ring-2 focus:ring-orange-500/15 outline-none transition-all cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-8 space-y-1.5">
                  <label className="text-xs font-bold text-[#102A43] uppercase tracking-wider">
                    Message / Requirement
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      rows={2}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe what you're looking for..."
                      className="w-full rounded-xl border border-slate-300 bg-slate-50/80 pl-10 pr-4 py-2.5 text-sm font-medium text-[#102A43] placeholder:text-slate-400 focus:bg-white focus:border-[#FD741E] focus:ring-2 focus:ring-orange-500/15 outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-[64px] inline-flex items-center justify-center gap-2 bg-[#FD741E] hover:bg-[#e66316] text-white font-bold text-sm px-5 rounded-xl shadow-[0_8px_22px_rgba(253,116,30,0.28)] hover:shadow-[0_12px_28px_rgba(253,116,30,0.38)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 disabled:opacity-60 cursor-pointer group"
                  >
                    <span>{submitting ? "Sending..." : "Send Request"}</span>
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status.text && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border ${
                        status.type === "success"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-red-50 border-red-200 text-red-600"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
                      )}
                      <span>{status.text}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HomeContactSection;
