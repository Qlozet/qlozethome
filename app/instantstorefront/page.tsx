import { pageMeta } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FAQSection } from "@/components/home/FAQ";
import { ClosingSection } from "@/components/vendor/VendorDropdownPages/InstantStorefront/Closing/ClosingSection";
import { FeatureSection, LiveHero } from "@/components/live/kit";
import { ReviewsScene, StoreLinkScene, StoreProfileScene, StorefrontScene } from "@/components/live/storefront";
import { StoreRowSection } from "@/components/live/store-row";
import { VerifiedScene } from "@/components/live/more";

import navbarData from "@/data/global/navbar.json";
import footerData from "@/data/global/footer.json";
import faqData from "@/data/vendor/faq.json";
import page from "@/data/vendor/vendordropdown/instantstorefront/instantstorefront.json";

export const metadata = pageMeta(
  "/instantstorefront",
  "Your Own Online Store",
  "Every Qlozet vendor gets a store page shoppers can browse, follow and buy from, with your cover photo, logo, colours and pieces. No website to build.",
);

export default function InstantStorefrontPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header data={navbarData} />
      <LiveHero copy={page.hero} cta={page.hero.cta} visual={<StorefrontScene />} />
      <StoreRowSection copy={page.showcase} />
      <FeatureSection id="profile" copy={page.profile} visual={<StoreProfileScene />} flip tint />
      <FeatureSection id="address" copy={page.address} visual={<StoreLinkScene />} />
      <FeatureSection id="reviews" copy={page.reviews} visual={<ReviewsScene />} flip tint />
      <FeatureSection id="verified" copy={page.verified} visual={<VerifiedScene />} />
      <FAQSection data={faqData} />
      <ClosingSection data={page.closing} />
      <Footer data={footerData} />
    </div>
  );
}
