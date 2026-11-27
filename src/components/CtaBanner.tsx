import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/company";

export function CtaBanner() {
  return (
    <section className="relative py-24 lg:py-32 bg-navy text-white overflow-hidden">
      <Image
        src="/images/projects/podium-x-commercial-complex.jpeg"
        alt="Contemporary commercial architectural complex concept by SAMANATE CONSTRUCTION LIMITED"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy/85 to-navy-950/80" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-heading font-bold uppercase tracking-[0.25em] text-gold mb-4">
          {COMPANY.tagline}
        </span>

        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
          HAVE A PROJECT IN MIND? LET&apos;S BUILD SOMETHING EXCEPTIONAL.
        </h2>

        <p className="text-base sm:text-lg text-white/80 max-w-3xl mx-auto mt-6 leading-relaxed">
          Whether you are planning a residential development, commercial
          building, civil engineering project or require professional
          construction consultancy, SAMANATE CONSTRUCTION LIMITED is ready to
          discuss your vision.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact#enquiry-form"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-navy font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 transition-colors shadow-lg"
          >
            <span>Request a Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={COMPANY.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/35 hover:border-gold bg-white/5 hover:bg-white/10 text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 transition-colors"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>Call Us Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
