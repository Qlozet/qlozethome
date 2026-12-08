// Trigger Vercel deployment
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DownloadSection } from "@/components/home/Download";
import { EarlyAccessSection } from "@/components/home/EarlyAccess";
import { FAQSection } from "@/components/home/FAQ";
import { HeroSection } from "@/components/home/Hero";
import { HighlightsSection } from "@/components/home/Highlights";
import { PartnersSection } from "@/components/home/Partners";
import { ProcessSection } from "@/components/home/Process";
import { WhySection } from "@/components/home/Why";
import { VendorWorksSection } from "@/components/home/VendorWorks";

import downloadData from "@/data/home/download.json";
import earlyAccessData from "@/data/home/early-access.json";
import faqData from "@/data/home/faq.json";
import footerData from "@/data/global/footer.json";
import heroData from "@/data/home/hero.json";
import highlightsData from "@/data/home/highlights.json";
import navbarData from "@/data/global/navbar.json";
import partnersData from "@/data/home/partners.json";
import processData from "@/data/home/process.json";
import whyData from "@/data/home/why.json";
import vendorWorksData from "@/data/home/vendor-works.json";

// The home page keeps the layout's default title and share text; this just
// marks it as the canonical address.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div id="top" className="bg-white text-zinc-900 selection:bg-brand-darker selection:text-white">
      <Header data={navbarData} />
      
      <main className="flex flex-col">
        {/* Entry: Hero & Why Qlozet */}
        <HeroSection data={heroData} />
        <WhySection
          data={whyData}
          scrollPrompt={{ label: heroData.scrollPrompt.down, href: "#why-content" }}
        />

        {/* The Experience: Process & Highlights */}
        <ProcessSection data={processData} />
        <HighlightsSection data={highlightsData} />

        {/* Commerce & Tech */}
        <DownloadSection data={downloadData} />
        <VendorWorksSection data={vendorWorksData} />

        {/* Ecosystem & Community */}
        {/* <PartnersSection data={partnersData} dark={false} /> */}
        <FAQSection data={faqData} />
        <EarlyAccessSection data={earlyAccessData} />
      </main>

      <Footer data={footerData} />
    </div>
  );
}
