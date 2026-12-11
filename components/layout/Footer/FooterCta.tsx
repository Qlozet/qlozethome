"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isVendorPath, VENDOR_SIGNUP_PATH } from "@/lib/vendor-pages";

/** The footer button: open a store on store pages, the waitlist elsewhere. */
export function FooterCta() {
  const vendor = isVendorPath(usePathname());
  return (
    <Link
      href={vendor ? VENDOR_SIGNUP_PATH : "/waitlist"}
      className="w-fit rounded-full bg-white px-8 py-4 font-ui text-xs font-semibold uppercase tracking-widest text-brand-darker transition-all hover:bg-brand-light active:scale-[0.98]"
    >
      {vendor ? "Open your store" : "Join the waitlist"}
    </Link>
  );
}
