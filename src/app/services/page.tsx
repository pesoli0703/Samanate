import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Building2, Compass, Briefcase, Droplets, PaintBucket } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProcessSection } from "@/components/ProcessSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/Reveal";
import { SERVICE_CATEGORIES } from "@/lib/company";

export const metadata: Metadata = {
  title: "Services — Building, Civil Engineering, Consultancy & Water Engineering",
  description:
    "Explore SAMANATE CONSTRUCTION LIMITED services in Lagos, Nigeria: building construction, residential & commercial developments, civil engineering, project management, procurement, water & sewage treatment, and interior finishing.",
};

const DIVISION_ICONS: Record<string, React.ReactNode> = {
  A: <Building2 className="w-5 h-5" />,
  B: <Compass className="w-5 h-5" />,
  C: <Briefcase className="w-5 h-5" />,
  D: <Droplets className="w-5 h-5" />,
  E: <PaintBucket className="w-5 h-5" />,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Engineering & Construction Scope"
        title="Comprehensive Services Across Five Specialized Divisions"
        description="From architectural concepts and civil infrastructure to project management, public health engineering, and interior finishing — every service is structured for dependable execution."
        breadcrumbLabel="Services"
        image="/images/disciplines/engineering-planning.jpg"
        imageAlt="Architectural floor plans, scale ruler, and structural drawings for construction planning"
      />

      {/* Sticky Quick Jump Bar */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mr-2 shrink-0">
              Jump to Division:
            </span>
            {SERVICE_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-heading font-bold border border-slate-200 hover:border-navy hover:bg-navy hover:text-white text-navy whitespace-nowrap transition-colors shrink-0"
              >
                <span className="text-gold">{category.code}.</span>
                <span>{category.title}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Expanded Five Service Divisions */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {SERVICE_CATEGORIES.map((category, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-36 pb-16 border-b border-slate-200 last:border-b-0 last:pb-0"
              >
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
                    {/* Division Visual */}
                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden border border-slate-200 bg-navy shadow-sm">
                        <Image
                          src={category.image}
                          alt={category.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                        <div className="absolute top-4 left-4 bg-gold text-navy font-heading font-extrabold text-xs uppercase tracking-widest px-3 py-1.5">
                          Division {category.code}
                        </div>
                      </div>
                    </div>

                    {/* Division Overview */}
                    <div
                      className={`lg:col-span-7 ${
                        isReversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-10 h-10 bg-navy text-gold flex items-center justify-center">
                          {DIVISION_ICONS[category.code]}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-[0.2em] text-gold-hover font-bold">
                          Category {category.code}
                        </span>
                      </div>

                      <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy">
                        {category.title}
                      </h2>

                      <p className="text-base text-charcoal/80 leading-relaxed mt-3 max-w-2xl">
                        {category.summary}
                      </p>

                      <div className="mt-6">
                        <Link
                          href={`/contact?service=${encodeURIComponent(
                            category.services[0].name
                          )}#enquiry-form`}
                          className="inline-flex items-center gap-2 bg-navy hover:bg-navy-800 text-white font-heading font-bold text-xs uppercase tracking-wider px-5 py-3 transition-colors"
                        >
                          <span>Enquire About {category.title}</span>
                          <ArrowRight className="w-4 h-4 text-gold" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Services Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {category.services.map((service) => (
                    <div
                      key={service.name}
                      className="group bg-concrete/55 hover:bg-white border border-slate-200 hover:border-navy/40 p-6 flex flex-col justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 w-6 h-6 bg-navy text-gold flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                          <h3 className="font-heading font-bold text-lg text-navy group-hover:text-gold-hover transition-colors">
                            {service.name}
                          </h3>
                        </div>
                        <p className="text-sm text-charcoal/80 leading-relaxed mt-3 pl-9">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200/70 pl-9">
                        <Link
                          href={`/contact?service=${encodeURIComponent(
                            service.name
                          )}#enquiry-form`}
                          className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-navy hover:text-gold-hover transition-colors"
                        >
                          <span>Request Consultation</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProcessSection />
      <CtaBanner />
    </>
  );
}
