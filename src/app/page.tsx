import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Compass,
  ClipboardCheck,
  Droplets,
  Check,
  ArrowRight,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { COMPANY } from "@/lib/company";

const CREDENTIAL_PILLARS = [
  {
    code: "01",
    title: "Building & Civil Engineering",
    description:
      "Structural foundations, reinforced concrete frames, residential and commercial construction, and civil infrastructure.",
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    code: "02",
    title: "Architectural Design & Construction",
    description:
      "Integrated design-and-build delivery transforming architectural concepts into buildable, durable structures.",
    icon: <Compass className="w-6 h-6" />,
  },
  {
    code: "03",
    title: "Project Management & Consultancy",
    description:
      "Construction planning, quantity surveying, procurement services, and technical oversight from start to handover.",
    icon: <ClipboardCheck className="w-6 h-6" />,
  },
  {
    code: "04",
    title: "Water & Sewage Engineering",
    description:
      "Public health engineering covering water facility design, water treatment systems, and sewage treatment solutions.",
    icon: <Droplets className="w-6 h-6" />,
  },
];

const ABOUT_HIGHLIGHTS = [
  "Professional project execution",
  "Building and civil engineering expertise",
  "Architectural design and development",
  "Integrated construction solutions",
  "Procurement and consultancy services",
  "Water and sewage treatment engineering",
];

export default function HomePage() {
  return (
    <>
      {/* 4. Homepage Hero Section */}
      <HeroSection />

      {/* 5. Trust & Company Credentials Strip */}
      <section
        id="credentials"
        className="bg-navy-950 text-white border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {CREDENTIAL_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 70}>
                <div className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-11 h-11 bg-white/8 border border-white/15 text-gold flex items-center justify-center">
                        {pillar.icon}
                      </span>
                      <span className="text-xs font-mono text-gold/80">
                        {pillar.code}
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-base sm:text-lg text-white leading-snug">
                      {pillar.title}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed mt-2">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. About Us Section */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Engineering Photography Composition */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative">
                  <div className="relative aspect-[16/11] w-full overflow-hidden border border-slate-200 shadow-md bg-navy">
                    <Image
                      src="/images/projects/site-concrete-slab-works.jpeg"
                      alt="SAMANATE CONSTRUCTION LIMITED engineering crew and concrete slab works on site"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Secondary Structural Engineering Inset */}
                  <div className="hidden sm:block absolute -bottom-8 -right-4 w-56 aspect-[4/3] border-4 border-white shadow-xl bg-navy overflow-hidden">
                    <Image
                      src="/images/projects/structural-slab-rebar-mat.jpeg"
                      alt="Structural steel slab reinforcement inspection on site"
                      fill
                      sizes="240px"
                      className="object-cover"
                    />
                  </div>

                  {/* Bottom Left Architectural Caption Bar */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:left-4 bg-navy text-white px-4 py-3 border-l-4 border-gold max-w-xs shadow-lg">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-gold">
                      Headquartered in Lagos, Nigeria
                    </div>
                    <div className="font-heading font-bold text-xs sm:text-sm mt-0.5">
                      {COMPANY.tagline}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Narrative & Capabilities */}
            <div className="lg:col-span-6 lg:pl-4">
              <Reveal delayMs={90}>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
                  <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
                  <span>About SAMANATE</span>
                </div>

                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-navy leading-tight">
                  Engineering Ideas. Building Possibilities.
                </h2>

                <p className="text-base text-charcoal/85 leading-relaxed mt-5">
                  {COMPANY.overview}
                </p>

                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mt-4">
                  From initial planning and architectural design through
                  procurement, construction, project management, and final
                  delivery, {COMPANY.name} provides structured engineering and
                  contracting capabilities tailored to every development.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 bg-concrete/70 border border-slate-200/80"
                    >
                      <span className="w-5 h-5 bg-navy text-gold flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold text-navy leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2.5 bg-navy hover:bg-navy-800 text-white font-heading font-bold text-xs uppercase tracking-wider px-7 py-4 transition-colors"
                  >
                    <span>Discover Our Company</span>
                    <ArrowRight className="w-4 h-4 text-gold" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Services Section */}
      <ServicesShowcase />

      {/* 8. Featured Projects / Our Portfolio Section */}
      <PortfolioGallery mode="home" />

      {/* 9. Why Choose Samanate? */}
      <WhyChooseSection />

      {/* 10. Our Construction Process */}
      <ProcessSection />

      {/* 11. Client Testimonials */}
      <TestimonialsSection />

      {/* 12. Call-To-Action Banner */}
      <CtaBanner />

      {/* 13. Contact Section */}
      <ContactSection />
    </>
  );
}
