import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  image: string;
  imageAlt: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative bg-navy text-white pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy/85 to-navy-950/70" />
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/65 mb-6"
        >
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gold" />
          <span className="text-gold">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold mb-3">
            <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed mt-5">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
