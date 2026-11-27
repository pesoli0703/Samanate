"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/lib/company";

const HERO_SLIDES = [
  {
    src: "/images/projects/twin-three-storey-duplexes.jpeg",
    alt: "Twin contemporary three-storey residential duplex architectural concept by SAMANATE CONSTRUCTION LIMITED",
    label: "Residential Developments",
  },
  {
    src: "/images/projects/podium-x-commercial-complex.jpeg",
    alt: "Podium X modern commercial architectural complex visualization by SAMANATE CONSTRUCTION LIMITED",
    label: "Commercial Architecture",
  },
  {
    src: "/images/projects/contemporary-semi-detached-duplex.jpeg",
    alt: "Contemporary semi-detached duplex elevation with architectural louvres and glass balconies",
    label: "Design & Build",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[94vh] lg:min-h-screen flex items-center bg-navy text-white overflow-hidden pt-20">
      {/* Cinematic Architectural Background Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isCurrent = index === activeSlide;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isCurrent ? "opacity-100 z-0" : "opacity-0 z-0"
            }`}
            aria-hidden={!isCurrent}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover animate-hero-motion"
            />
          </div>
        );
      })}

      {/* Deep Navy Architectural Scrim for Crisp Typography Contrast */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-navy-950/92 via-navy-950/78 to-navy-950/50"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/45"
        aria-hidden="true"
      />

      {/* Subtle Structural Framing Grid */}
      <div
        className="absolute inset-0 z-[2] bg-architectural-grid-dark pointer-events-none opacity-65"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="max-w-3xl">
          {/* Small Trust Indicator */}
          <div className="inline-flex items-center gap-2.5 bg-navy-950/70 backdrop-blur-sm border border-white/20 px-4 py-2 mb-7">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-white/90 uppercase">
              {COMPANY.heroTrust}
            </span>
          </div>

          {/* Primary Headline */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-white leading-[1.08] tracking-tight">
            BUILDING THE FUTURE.
            <span className="block text-gold mt-1.5">
              ENGINEERING EXCELLENCE.
            </span>
            <span className="block mt-1.5">DELIVERING DREAMS.</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg lg:text-[19px] text-white/85 leading-relaxed mt-6 max-w-2xl">
            {COMPANY.heroSubheadline}
          </p>

          {/* Hero CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-navy font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-4 transition-all shadow-lg hover:-translate-y-0.5"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2.5 border border-white/40 hover:border-gold bg-white/8 hover:bg-white/15 backdrop-blur-sm text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-4 transition-all"
            >
              <span>Explore Our Projects</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar: Scroll Indicator + Slide Switcher */}
        <div className="mt-14 sm:mt-20 pt-6 border-t border-white/15 flex items-center justify-between gap-4">
          <a
            href="#credentials"
            className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-white/75 hover:text-gold transition-colors group"
          >
            <span className="flex items-center justify-center w-8 h-8 border border-white/25 group-hover:border-gold transition-colors">
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </span>
            <span>Scroll to Explore</span>
          </a>

          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Hero showcase slides"
          >
            {HERO_SLIDES.map((slide, index) => {
              const active = index === activeSlide;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`View ${slide.label}`}
                  className={`px-3 py-1.5 text-[11px] font-mono border transition-all ${
                    active
                      ? "bg-gold text-navy border-gold font-bold"
                      : "bg-navy-950/60 text-white/70 border-white/20 hover:border-white/50"
                  }`}
                >
                  0{index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
