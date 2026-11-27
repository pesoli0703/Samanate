import type { Metadata } from "next";
import { ShieldCheck, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact Us — Request a Construction Consultation in Lagos",
  description:
    "Contact SAMANATE CONSTRUCTION LIMITED at Plot 11 Adigun Avenue, Ayodele Ipaye Street, Magodo Phase 1, Lagos or call 0802 752 8211 to discuss your residential, commercial, or civil engineering project.",
};

const CONSULTATION_BENEFITS = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-gold" />,
    title: "Structured Project Review",
    description:
      "Share your site location, drawings, or objectives and receive clear engineering and construction guidance.",
  },
  {
    icon: <Clock className="w-5 h-5 text-gold" />,
    title: "Direct Access via Phone or WhatsApp",
    description:
      "Reach our Lagos office directly on 0802 752 8211 or send a detailed project brief online at any time.",
  },
  {
    icon: <MapPin className="w-5 h-5 text-gold" />,
    title: "Magodo Phase 1, Lagos Office",
    description: COMPANY.address,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Start Your Project"
        title="Speak With SAMANATE CONSTRUCTION LIMITED"
        description="Whether you need architectural design, residential or commercial construction, civil engineering, consultancy, or water treatment engineering, our team is ready to assist."
        breadcrumbLabel="Contact"
        image="/images/projects/podium-x-commercial-complex.jpeg"
        imageAlt="Podium X commercial architectural concept by SAMANATE CONSTRUCTION LIMITED"
      />

      {/* Consultation Strip */}
      <section className="bg-navy-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONSULTATION_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-4 bg-white/5 border border-white/10"
              >
                <div className="mt-0.5 shrink-0">{item.icon}</div>
                <div>
                  <h2 className="font-heading font-bold text-sm text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs text-white/75 leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
