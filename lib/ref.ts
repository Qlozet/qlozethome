// Referral links: an influencer shares www.qlozet.app/waitlist?ref=amaka.
// We remember the code for 30 days (they may join on a later visit) and send
// it with the waitlist form. Same rule as the backend (waitlist/waitlist-ref.ts).

const KEY = "qlozet_ref";
const DAYS = 30;
const PATTERN = /^[a-z0-9][a-z0-9_-]{1,39}$/;

function clean(raw: string | null): string | null {
  const code = (raw ?? "").trim().toLowerCase();
  return PATTERN.test(code) ? code : null;
}

/**
 * A cookie on .qlozet.app as well, so the shop (shop.qlozet.app) and the
 * vendor app (vendor.qlozet.app) see the code when the person makes an
 * account there. Same name and lifetime in both apps' lib/ref.ts.
 */
function setSharedCookie(code: string): void {
  const host = window.location.hostname;
  const domain = host === "qlozet.app" || host.endsWith(".qlozet.app") ? "; domain=.qlozet.app" : "";
  document.cookie = `${KEY}=${encodeURIComponent(code)}; max-age=${DAYS * 86_400}; path=/; SameSite=Lax${domain}`;
}

/** Keep the code from this page's ?ref=, if it has one. Newest link wins. */
export function captureRef(): void {
  if (typeof window === "undefined") return;
  const code = clean(new URLSearchParams(window.location.search).get("ref"));
  if (!code) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ code, at: Date.now() }));
  } catch {
    // storage blocked: currentRef still reads the address bar
  }
  setSharedCookie(code);
}

/** The code to send with a waitlist form, or undefined. */
export function currentRef(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const here = clean(new URLSearchParams(window.location.search).get("ref"));
  if (here) return here;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { code?: string; at?: number } | null;
    if (saved?.code && saved.at && Date.now() - saved.at < DAYS * 86_400_000) {
      return clean(saved.code) ?? undefined;
    }
  } catch {
    // nothing saved
  }
  return undefined;
}
