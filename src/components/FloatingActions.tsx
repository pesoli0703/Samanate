"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, ClipboardList } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";

export function FloatingActions() {
  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp CTA */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-navy text-white border border-gold/40 hover:border-gold px-4 py-3 shadow-xl hover:-translate-y-0.5 transition-all group"
        aria-label="Message SAMANATE CONSTRUCTION LIMITED on WhatsApp"
      >
        <span className="flex items-center justify-center w-8 h-8 bg-emerald-500 text-white">
          <MessageCircle className="w-4 h-4" />
        </span>
        <div className="text-left leading-tight pr-1">
          <span className="block text-[10px] uppercase tracking-widest text-gold font-semibold">
            Direct Line
          </span>
          <span className="block text-xs font-heading font-bold">
            Chat on WhatsApp
          </span>
        </div>
      </a>

      {/* Mobile Sticky Conversion Dock */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy border-t border-white/15 shadow-[0_-6px_20px_rgba(0,0,0,0.22)]"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 divide-x divide-white/10">
          <a
            href={COMPANY.phoneHref}
            className="flex items-center justify-center gap-2 py-3.5 text-white hover:bg-white/5 text-xs font-semibold"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>Call Now</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 text-white hover:bg-white/5 text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/contact#enquiry-form"
            className="flex items-center justify-center gap-2 py-3.5 bg-gold text-navy font-heading font-bold text-xs uppercase tracking-wide"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Consult</span>
          </Link>
        </div>
      </div>
    </>
  );
}
