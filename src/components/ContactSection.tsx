import React, { Suspense } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Building2,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-concrete bg-architectural-grid border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Company Contact Details & Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
                  <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
                  <span>Contact Our Lagos Office</span>
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy leading-tight">
                  Let&apos;s Discuss Your Project
                </h2>
                <p className="text-sm sm:text-base text-charcoal/80 mt-3 leading-relaxed">
                  Speak directly with {COMPANY.name} for residential builds,
                  commercial developments, civil infrastructure, or engineering
                  consultancy across Lagos and Nigeria.
                </p>
              </div>
            </Reveal>

            <div className="bg-navy text-white p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 bg-white/8 border border-white/15 text-gold flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-gold">
                    Head Office
                  </div>
                  <div className="font-heading font-bold text-base text-white mt-0.5">
                    {COMPANY.name}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-1">
                    Office Address
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {COMPANY.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-1">
                    Direct Telephone
                  </div>
                  <a
                    href={COMPANY.phoneHref}
                    className="font-heading font-extrabold text-xl text-white hover:text-gold transition-colors"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-4 py-3 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs uppercase tracking-wider px-4 py-3 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <a
                href={COMPANY.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full border border-white/20 hover:border-gold text-white/90 hover:text-gold text-xs font-semibold uppercase tracking-wider py-3 transition-colors"
              >
                <Navigation className="w-4 h-4 text-gold" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>

            {/* Interactive Google Map Embed */}
            <div className="bg-white border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-white border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-navy">
                  Magodo Phase 1, Lagos Location Map
                </span>
                <a
                  href={COMPANY.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-gold-hover hover:underline"
                >
                  Open Map
                </a>
              </div>
              <div className="relative w-full h-64 bg-slate-200">
                <iframe
                  title="SAMANATE CONSTRUCTION LIMITED Office Location — Plot 11 Adigun Avenue, Magodo Phase 1, Lagos"
                  src={COMPANY.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Right Column: Validated Supabase-Backed Enquiry Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-white border border-slate-200 p-8 text-sm text-charcoal/70">
                  Loading enquiry form...
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
