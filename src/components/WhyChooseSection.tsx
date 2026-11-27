import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { WHY_CHOOSE_POINTS } from "@/lib/company";
import { Reveal } from "./Reveal";

export function WhyChooseSection() {
  return (
    <section className="bg-navy text-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Split-Screen Engineering Photography */}
        <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[680px]">
          <Image
            src="/images/projects/foundation-beam-formwork.jpeg"
            alt="Reinforced foundation beam timber formwork and structural starter columns on site by SAMANATE CONSTRUCTION LIMITED"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-navy-950/25 to-navy/85 lg:to-navy" />

          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 max-w-md bg-navy-950/90 backdrop-blur-sm border-l-4 border-gold p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gold mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Engineering Discipline</span>
            </div>
            <p className="text-sm text-white/90 leading-relaxed">
              Precision structural alignment from substructure formwork and
              rebar assembly through superstructure framing and finishing.
            </p>
          </div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 xl:px-20 py-16 lg:py-24 flex flex-col justify-center bg-architectural-grid-dark">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold mb-3">
              <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
              <span>Why Choose SAMANATE</span>
            </div>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white leading-tight mb-10">
              Built on Accountability, Technical Depth &amp; Coordinated
              Delivery
            </h2>

            <div className="space-y-6">
              {WHY_CHOOSE_POINTS.map((point, index) => (
                <div
                  key={point.title}
                  className="flex items-start gap-4 pb-6 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs font-bold text-gold bg-white/6 border border-white/15 px-2.5 py-1.5 shrink-0 mt-0.5">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white">
                      {point.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed mt-1.5">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2.5 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Consult With Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
