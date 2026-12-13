"use client";
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Accessible breadcrumb bar matching light and dark header backgrounds.
 */
export default function Breadcrumbs({ items = [], dark = false, className = "" }) {
  if (!items.length) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium ${
        dark ? "text-slate-300" : "text-slate-600"
      } ${className}`}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.path || item.name}>
            {idx > 0 && (
              <ChevronRight
                className={`w-3.5 h-3.5 shrink-0 ${
                  dark ? "text-slate-500" : "text-slate-400"
                }`}
                aria-hidden="true"
              />
            )}
            {isLast ? (
              <span
                aria-current="page"
                className={dark ? "text-orange-300 font-semibold" : "text-[#FD741E] font-semibold"}
              >
                {item.name}
              </span>
            ) : (
              <Link
                href={item.path}
                className={`transition-colors ${
                  dark
                    ? "hover:text-white text-slate-300"
                    : "hover:text-[#FD741E] text-slate-600"
                }`}
              >
                {item.name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
