import type { Metadata } from "next";

// The one public address of the marketing site. Every canonical link,
// share card and sitemap entry is built from it, so ?ref= influencer links
// and the bare qlozet.app redirect all count as the same page.
export const SITE_URL = "https://www.qlozet.app";

export const SITE_NAME = "Qlozet";

export const SITE_DESCRIPTION =
  "Clothes made to your measurements by independent tailors and designers, or ready to wear from their stores. Design outfits, get quotes and pay securely on Qlozet.";

export const SOCIAL_PROFILES = [
  "https://instagram.com/qlozet_app",
  "https://linkedin.com/company/qlozet",
];

const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Qlozet: clothes made to your measurements by independent tailors and designers",
};

/**
 * Metadata for one page: its own title (the layout adds "| Qlozet"), its
 * own description, a canonical address and matching share-card text. The
 * share picture comes from app/opengraph-image.tsx for every page.
 */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page's openGraph/twitter replace the layout's whole object, so the
    // shared fields and the site share card (app/opengraph-image.tsx) are
    // repeated here.
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en",
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

/**
 * Every page in the sitemap. A new page under app/ should be added here
 * with its own pageMeta() export.
 */
export const SITE_PAGES: Array<{ path: string; priority: number }> = [
  { path: "/", priority: 1 },
  { path: "/vendor", priority: 0.9 },
  { path: "/pricing", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/waitlist", priority: 0.8 },
  { path: "/designyouroutfit", priority: 0.7 },
  { path: "/custom-ready-to-wear", priority: 0.7 },
  { path: "/measurement", priority: 0.7 },
  { path: "/fabric", priority: 0.7 },
  { path: "/explore", priority: 0.7 },
  { path: "/ordering-and-delivery", priority: 0.6 },
  { path: "/bespokeorders", priority: 0.7 },
  { path: "/instantstorefront", priority: 0.6 },
  { path: "/flexiblesellingoptions", priority: 0.6 },
  { path: "/customermeasurements", priority: 0.6 },
  { path: "/chatwithcustomers", priority: 0.6 },
  { path: "/shipsmarter", priority: 0.6 },
  { path: "/paymentsandgrowth", priority: 0.6 },
  { path: "/marketintelligence", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];
