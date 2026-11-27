"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Compass,
  Briefcase,
  Droplets,
  PaintBucket,
  ArrowRight,
  Check,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/company";
import { Reveal } from "./Reveal";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  A: <Building2 className="w-4 h-4" />,
  B: <Compass className="w-4 h-4" />,
  C: <Briefcase className="w-4 h-4" />,
  D: <Droplets className="w-4 h-4" />,
  E: <PaintBucket className="w-4 h-4" />,
};

export function ServicesShowcase() {
  const [activeId, setActiveId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeId) ??
    SERVICE_CATEGORIES[0];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-concrete bg-architectural-grid border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
                <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
                <span>Our Services</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-navy leading-tight">
                Multidisciplinary Engineering &amp; Construction Capabilities
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-navy border-b-2 border-gold pb-1 hover:text-gold-hover transition-colors"
              >
                <span>View Full Services Directory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Category Selector Tabs */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mb-10"
          role="tablist"
          aria-label="Service categories"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(category.id)}
                className={`group flex items-start gap-3 p-4 text-left border transition-all ${
                  isSelected
                    ? "bg-navy text-white border-navy shadow-lg"
                    : "bg-white text-charcoal border-slate-200 hover:border-navy/40 hover:bg-white"
                }`}
              >
                <span
                  className={`flex items-center justify-center w-8 h-8 shrink-0 text-xs font-heading font-extrabold ${
                    isSelected
                      ? "bg-gold text-navy"
                      : "bg-concrete text-navy group-hover:bg-navy group-hover:text-white transition-colors"
                  }`}
                >
                  {CATEGORY_ICONS[category.code]}
                </span>
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] font-mono uppercase tracking-widest ${
                      isSelected ? "text-gold" : "text-slate-500"
                    }`}
                  >
                    Division {category.code}
                  </span>
                  <span className="block font-heading font-bold text-sm leading-snug mt-0.5">
                    {category.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Division Detail Panel */}
        <div
          role="tabpanel"
          className="bg-white border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Visual & Division Summary */}
            <div className="lg:col-span-5 bg-navy text-white flex flex-col justify-between">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <span className="bg-gold text-navy font-heading font-extrabold text-[11px] uppercase tracking-widest px-3 py-1">
                    Division {activeCategory.code}
                  </span>
                  <span className="text-xs font-mono text-white/80">
                    {activeCategory.services.length} Core Capabilities
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading font-extrabold text-2xl text-white">
                    {activeCategory.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mt-3">
                    {activeCategory.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      activeCategory.services[0].name
                    )}#enquiry-form`}
                    className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-5 py-3.5 transition-colors"
                  >
                    <span>Discuss Your Project With Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/services#${activeCategory.id}`}
                    className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-gold text-white text-xs font-semibold uppercase tracking-wider px-4 py-3.5 transition-colors"
                  >
                    <span>Division Details</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Services Grid */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeCategory.services.map((service) => (
                  <div
                    key={service.name}
                    className="group p-4 sm:p-5 border border-slate-200 hover:border-navy/40 bg-concrete/45 hover:bg-white transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex items-center justify-center w-5 h-5 bg-navy text-gold shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <h4 className="font-heading font-bold text-base text-navy group-hover:text-gold-hover transition-colors">
                          {service.name}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-[13px] text-charcoal/80 leading-relaxed mt-2.5 pl-7.5">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
