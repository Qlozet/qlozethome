import { pageMeta } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FAQSection } from "@/components/home/FAQ";
import { ClosingSection } from "@/components/user/ExplorePage/Closing/ClosingSection";
import { FeatureSection, LiveHero } from "@/components/live/kit";
import { AskScene, DiscoverScene, OnboardingScene, StoreScene, WishlistScene, YourEditScene } from "@/components/live/explore";

import navbarData from "@/data/global/navbar.json";
import footerData from "@/data/global/footer.json";
import faqData from "@/data/home/faq.json";
import page from "@/data/user/explore/explore.json";

export const metadata = pageMeta(
  "/explore",
  "Discover Designers",
  "Find independent designers and tailors on Qlozet: top shops, picks chosen for you and the deals vendors are running.",
);

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header data={navbarData} />
      <LiveHero copy={page.hero} cta={page.hero.cta} visual={<DiscoverScene />} />
      <FeatureSection id="start" copy={page.onboarding} visual={<OnboardingScene />} flip tint />
      <FeatureSection id="your-edit" copy={page.edit} visual={<YourEditScene />} />
      <FeatureSection id="ask" copy={page.ask} visual={<AskScene />} flip tint />
      <FeatureSection id="stores" copy={page.store} visual={<StoreScene />} />
      <FeatureSection id="save" copy={page.save} visual={<WishlistScene />} flip tint />
      <FAQSection data={faqData} />
      <ClosingSection data={page.closing} />
      <Footer data={footerData} />
    </div>
  );
}
