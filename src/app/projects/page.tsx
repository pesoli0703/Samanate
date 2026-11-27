import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Projects & Portfolio — Residential, Commercial & Civil Works",
  description:
    "View site engineering photography and architectural concepts from SAMANATE CONSTRUCTION LIMITED across building construction, residential developments, commercial design, civil engineering, interiors, and water infrastructure.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio & Technical Showcase"
        title="Our Work. Our Commitment. Our Standard."
        description="Browse authentic site execution photography and architectural visualizations demonstrating our scope across residential, commercial, civil engineering, and infrastructure disciplines."
        breadcrumbLabel="Projects"
        image="/images/projects/twin-three-storey-duplexes.jpeg"
        imageAlt="Contemporary twin three-storey residential duplex architectural visualization by SAMANATE"
      />

      <PortfolioGallery mode="full" />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
