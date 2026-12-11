// Pages written for stores (the vendor landing page, the vendor feature pages
// and pricing). Their buttons say "Open your store" and go to sign-up in the
// vendor app; shopper pages keep the waitlist. Header and footer both use this.
const VENDOR_PATHS = [
  "/vendor",
  "/flexiblesellingoptions",
  "/instantstorefront",
  "/shipsmarter",
  "/bespokeorders",
  "/chatwithcustomers",
  "/customermeasurements",
  "/paymentsandgrowth",
  "/marketintelligence",
  "/pricing",
];

export function isVendorPath(pathname: string | null | undefined): boolean {
  return !!pathname && VENDOR_PATHS.some((p) => pathname.includes(p));
}

/** Forwards to sign-up in the vendor app (next.config.ts redirects). */
export const VENDOR_SIGNUP_PATH = "/vendor/signup";
