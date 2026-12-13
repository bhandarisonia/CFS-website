"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LatestBlogCard } from "../Cards/Cards";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import api from "@/utils/api";
import {
  RevealBox,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "@/components/Common/MotionPrimitives";

const LatestPost = ({ initialBlogs = [] }) => {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [loading, setLoading] = useState(initialBlogs.length === 0);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialBlogs.length > 0) return;
    const fetchLatestBlogs = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/blogs");
        if (data.success) {
          setBlogs(data.data.slice(0, 4));
        }
      } catch (err) {
        console.error("Error fetching latest blogs:", err);
        setError("Failed to load latest updates.");
      } finally {
        setLoading(false);
      }
    };

    fetchLatestBlogs();
  }, [initialBlogs.length]);

  return (
    <section
      className="px-4 md:px-10 bg-gradient-to-b from-white to-slate-50/70 py-14 md:py-20 max-w-[1440px] mx-auto"
      suppressHydrationWarning
    >
      {/* Header Section */}
      <RevealBox className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-100 rounded-full">
            <Sparkles className="text-[#fd741e] w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#fd741e]">
              Insights & Stories
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-[#102A43]">
            Latest Blog{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fd741e] to-orange-400">
              Insights
            </span>
          </h2>
        </div>

        <Link
          href="/blog"
          className="w-full sm:w-fit flex items-center justify-center gap-3 bg-orange-50 rounded-full px-6 py-3 group hover:bg-[#fd741e] text-[#102A43] hover:text-white duration-300 transition-all shadow-sm hover:shadow-[0_12px_25px_rgba(253,116,30,0.28)] border border-orange-200/70 hover:-translate-y-0.5"
        >
          <span className="font-bold text-sm md:text-base">View All</span>
          <GoArrowUpRight className="text-xl group-hover:translate-x-1 group-hover:-translate-y-1 duration-300 transition-transform" />
        </Link>
      </RevealBox>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[0, 1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="rounded-3xl bg-white border border-slate-100 overflow-hidden shadow-sm animate-pulse"
            >
              <div className="h-52 bg-slate-200/70" />
              <div className="p-5 space-y-4">
                <div className="h-3 bg-slate-200 rounded w-2/3" />
                <div className="h-5 bg-slate-200 rounded w-full" />
                <div className="h-5 bg-slate-200 rounded w-4/5" />
                <div className="h-4 bg-orange-100 rounded w-1/3 pt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-16 bg-red-50/50 rounded-3xl border border-red-100">
          <p className="text-red-500 font-medium">{error}</p>
        </div>
      ) : blogs.length > 0 ? (
        <motion.section
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {blogs.map((blog) => (
            <motion.div key={blog._id} variants={fadeUpItem(24, 0.55)} className="h-full">
              <LatestBlogCard
                title={blog.title}
                image={blog.image}
                author={{ name: blog.author || "Admin" }}
                createAt={blog.createdAt}
                slug={blog.slug}
                category={blog.category}
              />
            </motion.div>
          ))}
        </motion.section>
      ) : (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
          <p className="text-gray-500 italic">No recent blog insights found.</p>
        </div>
      )}
    </section>
  );
};

export default LatestPost;
