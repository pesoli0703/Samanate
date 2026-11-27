import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Compass, Layers, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/Reveal";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "About Us — Building & Civil Engineering Company in Lagos",
  description:
    "Learn about SAMANATE CONSTRUCTION LIMITED, an indigenous Lagos-based building and civil engineering company delivering architectural design, procurement, construction, project management, and water engineering.",
};

const CORE_PILLARS = [
  {
    icon: <Compass className="w-6 h-6" />,
    title: "Design-to-Delivery Accountability",
    description:
      "We coordinate architectural design, engineering plans, procurement, and site construction so every discipline speaks the same technical language.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Multidisciplinary Technical Depth",
    description:
      "Our scope spans residential and commercial buildings, civil infrastructure, project consultancy, and water and sewage treatment engineering.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Disciplined Site Execution",
    description:
      "From foundation formwork and steel reinforcement verification to superstructure framing and interior finishing, quality stays measurable on site.",
  },
];

const CAPABILITY_LIST = [
  "Professional project execution from groundworks to handover",
  "Building construction across residential, commercial, and mixed-use assets",
  "Civil engineering works, substructure engineering, and infrastructure",
  "Architectural design, 3D visualization, remodelling, and refurbishment",
  "Quantity surveying, construction planning, and technical consultancy",
  "Transparent procurement services and materials coordination",
  "Public health engineering, water treatment, and sewage treatment systems",
  "Precision interior and exterior finishing trades",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SAMANATE"
        title="Engineering Ideas. Building Possibilities."
        description="An indigenous Building and Civil Engineering company headquartered in Lagos, Nigeria — capable of executing the design and construction of virtually any conceivable project in the construction industry."
        breadcrumbLabel="About Us"
        image="/images/projects/superstructure-beam-shoring.jpeg"
        imageAlt="Superstructure reinforced beam formwork and structural shoring by SAMANATE CONSTRUCTION LIMITED"
      />

      {/* Company Overview & Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
                  <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
                  <span>Company Profile</span>
                </div>
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy leading-tight">
                  Indigenous Engineering Capacity Built for Complex Projects
                </h2>
                <p className="text-base text-charcoal/85 leading-relaxed mt-5">
                  {COMPANY.overview}
                </p>
                <p className="text-base text-charcoal/80 leading-relaxed mt-4">
                  We provide a comprehensive range of services in Building and
                  Civil Engineering, Project Management, Consultancy Services,
                  Procurement Services, and Public Health Engineering —
                  including the design of water facilities, water treatment
                  services, and sewage treatment solutions.
                </p>

                <div className="bg-navy text-white p-7 border-l-4 border-gold mt-8">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-gold mb-2">
                    Our Mission
                  </div>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {COMPANY.mission}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Reveal delayMs={80}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden border border-slate-200 bg-navy sm:col-span-2">
                    <Image
                      src="/images/projects/site-concrete-slab-works.jpeg"
                      alt="On-site concrete mixing, formwork, and slab casting operations"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden border border-slate-200 bg-navy">
                    <Image
                      src="/images/projects/structural-slab-rebar-mat.jpeg"
                      alt="Structural steel slab reinforcement mat on site"
                      fill
                      sizes="(max-width: 1024px) 50vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden border border-slate-200 bg-navy">
                    <Image
                      src="/images/disciplines/engineering-planning.jpg"
                      alt="Architectural blueprints, engineering drawings, and planning tools"
                      fill
                      sizes="(max-width: 1024px) 50vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-16 border-t border-slate-200">
            {CORE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 80}>
                <div className="bg-concrete/65 border border-slate-200 p-7 h-full">
                  <div className="w-12 h-12 bg-navy text-gold flex items-center justify-center mb-5">
                    {pillar.icon}
                  </div>
                  <h3 className="font-heading font-bold text-xl text-navy">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-charcoal/80 leading-relaxed mt-3">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* End-to-End Scope Checklist */}
          <div className="mt-16 bg-concrete bg-architectural-grid border border-slate-200 p-8 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-navy">
                  Integrated Capabilities Across the Project Lifecycle
                </h3>
                <p className="text-sm text-charcoal/75 mt-1">
                  Operating from {COMPANY.shortAddress} for clients across
                  Lagos and Nigeria.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-navy font-heading font-bold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors shrink-0"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {CAPABILITY_LIST.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-white p-4 border border-slate-200"
                >
                  <span className="w-5 h-5 bg-navy text-gold flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="text-sm font-medium text-navy">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
