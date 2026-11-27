"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm text-navy"
            : "bg-gradient-to-b from-navy-950/85 via-navy-950/50 to-transparent text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Identity */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="SAMANATE CONSTRUCTION LIMITED Home"
            >
              <div
                className={`p-1 transition-colors ${
                  scrolled ? "bg-navy" : "bg-navy-950/70 backdrop-blur-sm"
                }`}
              >
                <BrandMark size={38} />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={`font-heading font-extrabold tracking-wide text-sm sm:text-base transition-colors ${
                    scrolled ? "text-navy" : "text-white"
                  }`}
                >
                  SAMANATE
                </span>
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase mt-1 transition-colors ${
                    scrolled ? "text-gold-hover" : "text-gold"
                  }`}
                >
                  CONSTRUCTION LIMITED
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-8"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-2 text-sm font-semibold tracking-wide transition-colors ${
                      scrolled
                        ? isActive
                          ? "text-navy"
                          : "text-charcoal/80 hover:text-navy"
                        : isActive
                          ? "text-gold"
                          : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute bottom-0 inset-x-0 h-0.5 bg-gold"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={COMPANY.phoneHref}
                className={`flex items-center gap-2 text-xs font-semibold tracking-wider transition-colors ${
                  scrolled
                    ? "text-navy/80 hover:text-navy"
                    : "text-white/85 hover:text-gold"
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>

              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-5 py-3 transition-all shadow-sm hover:shadow"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden inline-flex items-center justify-center p-2.5 border transition-colors ${
                scrolled
                  ? "border-slate-300 text-navy hover:bg-slate-100"
                  : "border-white/25 text-white hover:bg-white/10"
              }`}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Right Sliding Navigation Tray */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Sliding Drawer */}
        <aside
          id="mobile-nav-drawer"
          className={`fixed inset-y-0 right-0 w-full max-w-sm bg-navy text-white shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
              <div className="flex items-center gap-3">
                <BrandMark size={34} />
                <div className="leading-none">
                  <div className="font-heading font-extrabold text-sm tracking-wide">
                    SAMANATE
                  </div>
                  <div className="text-[10px] tracking-[0.16em] text-gold uppercase mt-1">
                    CONSTRUCTION LIMITED
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-white/80 hover:text-white border border-white/15 hover:border-white/30 transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="px-6 py-8 space-y-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 border-l-2 font-heading font-semibold text-base transition-colors ${
                      isActive
                        ? "border-gold bg-white/8 text-gold"
                        : "border-transparent text-white/90 hover:bg-white/5 hover:border-white/30"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-mono text-white/40">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="px-6 py-6 border-t border-white/10 space-y-3 bg-navy-950/60">
            <Link
              href="/contact#enquiry-form"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-sm uppercase tracking-wider py-3.5 transition-colors"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center justify-center gap-2 border border-white/20 hover:border-gold text-white text-xs font-semibold py-3 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span>Call Office</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/20 hover:border-emerald-400 text-white text-xs font-semibold py-3 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            <p className="text-[11px] text-white/55 text-center pt-1">
              {COMPANY.shortAddress}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
