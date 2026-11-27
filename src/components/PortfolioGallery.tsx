"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Layers,
} from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from "@/lib/company";
import { Reveal } from "./Reveal";

interface PortfolioGalleryProps {
  mode?: "home" | "full";
}

export function PortfolioGallery({ mode = "home" }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === "All") {
      return mode === "home"
        ? PORTFOLIO_ITEMS.filter((item) => item.isAuthenticUpload)
        : PORTFOLIO_ITEMS;
    }
    return PORTFOLIO_ITEMS.filter((item) =>
      item.tags.includes(activeCategory)
    );
  }, [activeCategory, mode]);

  const currentIndex = lightboxItem
    ? visibleItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = useCallback(() => {
    if (visibleItems.length === 0 || currentIndex < 0) return;
    const prevIdx =
      (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[prevIdx]);
  }, [currentIndex, visibleItems]);

  const showNext = useCallback(() => {
    if (visibleItems.length === 0 || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  }, [currentIndex, visibleItems]);

  useEffect(() => {
    if (!lightboxItem) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem, showPrev, showNext]);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
                <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
                <span>Featured Capabilities &amp; Portfolio</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-navy leading-tight">
                Our Work. Our Commitment. Our Standard.
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 mt-3 leading-relaxed">
                Explore authentic site engineering photography and contemporary
                architectural visualizations across residential, commercial, and
                civil construction scopes.
              </p>
            </div>

            {mode === "home" && (
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-navy border-b-2 border-gold pb-1 hover:text-gold-hover transition-colors shrink-0"
              >
                <span>Open Full Portfolio Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Category Filter Controls */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-200"
          role="group"
          aria-label="Filter portfolio by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-heading font-bold uppercase tracking-wider border transition-all ${
                  active
                    ? "bg-navy text-white border-navy"
                    : "bg-concrete/70 text-charcoal border-slate-200 hover:border-navy/40 hover:bg-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {visibleItems.map((item, idx) => {
            // Create tasteful asymmetric spanning across rows on large screens
            const isWideFeature =
              activeCategory === "All" && (idx === 0 || idx === 3 || idx === 6);
            const colSpanClass = isWideFeature
              ? "lg:col-span-7"
              : activeCategory === "All" && (idx === 1 || idx === 2 || idx === 4 || idx === 5 || idx === 7 || idx === 8)
                ? idx % 3 === 1
                  ? "lg:col-span-5"
                  : "lg:col-span-6"
                : "lg:col-span-6";

            // Fix balanced 12-col rows when showing all 9 items:
            // Row 1: idx 0 (7) + idx 1 (5) = 12
            // Row 2: idx 2 (6) + idx 3 (6) = 12
            // Row 3: idx 4 (5) + idx 5 (7) = 12
            // Row 4: idx 6 (4) + idx 7 (4) + idx 8 (4) = 12
            let exactSpan = "lg:col-span-6";
            if (activeCategory === "All") {
              if (idx === 0) exactSpan = "lg:col-span-7";
              else if (idx === 1) exactSpan = "lg:col-span-5";
              else if (idx === 2) exactSpan = "lg:col-span-6";
              else if (idx === 3) exactSpan = "lg:col-span-6";
              else if (idx === 4) exactSpan = "lg:col-span-5";
              else if (idx === 5) exactSpan = "lg:col-span-7";
              else if (idx === 6 || idx === 7 || idx === 8)
                exactSpan = "lg:col-span-4";
              else exactSpan = "lg:col-span-6";
            } else {
              exactSpan =
                visibleItems.length === 1
                  ? "lg:col-span-12"
                  : visibleItems.length % 3 === 0
                    ? "lg:col-span-4"
                    : "lg:col-span-6";
            }

            void colSpanClass;

            return (
              <article
                key={item.id}
                className={`${exactSpan} group relative bg-navy overflow-hidden border border-slate-200 flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative w-full aspect-[16/10] overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={`Inspect ${item.title} in full screen`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="bg-navy-950/85 backdrop-blur-sm border border-white/15 text-gold text-[10px] font-heading font-bold uppercase tracking-widest px-3 py-1.5">
                      {item.category}
                    </span>

                    <span className="inline-flex items-center justify-center w-9 h-9 bg-white/15 backdrop-blur-sm text-white group-hover:bg-gold group-hover:text-navy transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-white/75 mb-1.5">
                      <Layers className="w-3.5 h-3.5 text-gold" />
                      <span>{item.visualType}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/75 mt-1.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Bottom Portfolio CTA */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-charcoal/70 text-center sm:text-left">
            Click any architectural visualization or site photograph above to
            inspect full details.
          </p>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2.5 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors shadow-sm"
          >
            <span>Discuss Your Next Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-navy border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-navy-950/60">
              <div className="flex items-center gap-3 min-w-0">
                <span className="bg-gold text-navy font-heading font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 shrink-0">
                  {lightboxItem.category}
                </span>
                <span className="text-xs text-white/60 truncate hidden sm:inline">
                  {lightboxItem.visualType}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {visibleItems.length > 1 && (
                  <span className="text-xs font-mono text-white/60 mr-2">
                    {currentIndex + 1} / {visibleItems.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="p-2 text-white/80 hover:text-white border border-white/15 hover:border-gold transition-colors"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative w-full h-[55vh] sm:h-[64vh] bg-navy-950 flex items-center justify-center">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                sizes="95vw"
                className="object-contain p-2 sm:p-4"
                priority
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-navy/85 hover:bg-gold text-white hover:text-navy border border-white/20 transition-colors"
                    aria-label="Previous project image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-navy/85 hover:bg-gold text-white hover:text-navy border border-white/20 transition-colors"
                    aria-label="Next project image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption & Action */}
            <div className="p-5 sm:p-6 bg-navy border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-2xl">
                  {lightboxItem.description}
                </p>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(
                  lightboxItem.category
                )}#enquiry-form`}
                onClick={() => setLightboxItem(null)}
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-5 py-3 shrink-0 transition-colors"
              >
                <span>Enquire Similar Scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
