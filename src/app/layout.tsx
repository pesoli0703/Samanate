import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { COMPANY } from "@/lib/company";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://samanate.vercel.app";

export const viewport: Viewport = {
  themeColor: "#101C2C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "SAMANATE CONSTRUCTION LIMITED | Building & Civil Engineering Company in Lagos, Nigeria",
    template: "%s | SAMANATE CONSTRUCTION LIMITED",
  },
  description:
    "SAMANATE CONSTRUCTION LIMITED is an indigenous building and civil engineering company in Lagos, Nigeria offering architectural design, residential & commercial construction, project management, consultancy, and water & sewage engineering.",
  keywords: [
    "Construction Company in Lagos",
    "Building Construction Company in Lagos",
    "Civil Engineering Company in Nigeria",
    "Building Contractors in Lagos",
    "Architectural Design and Construction in Lagos",
    "Project Management Services Lagos",
    "Commercial Building Construction Nigeria",
    "Residential Building Construction Lagos",
    "Water Treatment Engineering Nigeria",
    "Sewage Treatment Solutions Lagos",
    "SAMANATE CONSTRUCTION LIMITED",
    "Magodo Phase 1 Construction Company",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: COMPANY.name,
    title:
      "SAMANATE CONSTRUCTION LIMITED | We Build Dreams Into Reality.",
    description:
      "Lagos-based Building and Civil Engineering company delivering architectural design, building construction, project management, procurement, and water & sewage infrastructure.",
    images: [
      {
        url: "/images/projects/twin-three-storey-duplexes.jpeg",
        width: 1289,
        height: 956,
        alt: "SAMANATE CONSTRUCTION LIMITED — Twin Three-Storey Contemporary Residential Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAMANATE CONSTRUCTION LIMITED | Building & Civil Engineering Lagos",
    description: COMPANY.overview,
    images: ["/images/projects/twin-three-storey-duplexes.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: COMPANY.name,
    slogan: COMPANY.tagline,
    description: COMPANY.overview,
    url: siteUrl,
    telephone: "+2348027528211",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 11 Adigun Avenue, Ayodele Ipaye Street, Magodo Phase 1",
      addressLocality: "Lagos",
      postalCode: "105102",
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
    areaServed: ["Lagos", "Nigeria"],
    image: `${siteUrl}/images/projects/twin-three-storey-duplexes.jpeg`,
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
