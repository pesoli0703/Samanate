import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPANY, SERVICE_CATEGORIES, getWhatsAppUrl } from "@/lib/company";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <BrandMark size={46} />
              <div>
                <div className="font-heading font-extrabold text-base tracking-wide text-white">
                  SAMANATE
                </div>
                <div className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase mt-0.5">
                  CONSTRUCTION LIMITED
                </div>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {COMPANY.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/8 hover:bg-emerald-600 border border-white/15 hover:border-emerald-500 text-white text-xs font-semibold px-4 py-2.5 transition-colors"
                aria-label="Chat with SAMANATE CONSTRUCTION LIMITED on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                <span>WhatsApp</span>
              </a>

              <a
                href={COMPANY.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/8 hover:bg-gold hover:text-navy border border-white/15 hover:border-gold text-white text-xs font-semibold px-4 py-2.5 transition-colors"
                aria-label="View SAMANATE CONSTRUCTION LIMITED on Google Maps"
              >
                <span>Google Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-gold">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-gold transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-gold transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Divisions */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-gold">
              Core Divisions
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/services#${category.id}`}
                    className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
                  >
                    <span>{category.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Lagos Head Office */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-gold">
              Lagos Office
            </h3>
            <div className="space-y-4 text-sm text-white/75">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <p className="leading-relaxed">{COMPANY.address}</p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-white hover:text-gold transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <a
                href={COMPANY.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold hover:text-white transition-colors pt-1"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-navy-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p className="font-heading font-semibold text-white/85 text-center md:text-left">
            {COMPANY.name} — {COMPANY.tagline}
          </p>
          <p className="text-center md:text-right">
            &copy; {year} {COMPANY.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
