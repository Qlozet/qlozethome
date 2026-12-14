"use client";

// Live illustrations for the vendor "Bespoke orders" page, in the vendor
// console's own words: the Quote Requests list, the design detail ("What to
// make"), a request's status from New request to Accepted, and the one AI
// tool vendors use themselves: generating images for their style library.

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Check, Sparkles, Upload } from "lucide-react";
import { ConsolePanel, useStepLoop } from "./kit";

const PILL: Record<string, string> = {
  "New request": "bg-[#e8f0fe] text-[#1d4ed8]",
  Draft: "bg-black/5 text-[#3A3A3A]/75",
  Quoted: "bg-[#fdf3e3] text-[#7a4a0c]",
  Accepted: "bg-[#ecf7ef] text-[#1f5c36]",
};

// The gown followed through "Design your outfit", as its tailor receives it.
const GOWN = { front: "/image/himba-gown-slit.webp", back: "/image/himba-gown-back.webp" };

const REQUESTS = [
  { img: GOWN.front, name: "Floral gown", who: "Ada O. · Dress · Women" },
  { img: "/image/bespoke-agbada-orange.webp", name: "Agbada for a wedding", who: "Tunde A. · Agbada · Men" },
  { img: "/image/bespoke-kaftan-brown-2.png", name: "Long-sleeve kaftan", who: "Kunle B. · Kaftan · Men" },
];

// ─── Hero: requests arriving ─────────────────────────────────────────────

export function QuoteRequestsScene() {
  const { ref, step } = useStepLoop([900, 900, 900, 3200], 3);
  const shown = REQUESTS.slice(0, Math.min(step + 1, REQUESTS.length));
  return (
    <div ref={ref}>
      <ConsolePanel title="Quote Requests"
        label="The Quote Requests list in the vendor console: customers' AI-designed outfits arrive as cards with the design, the customer and garment, and Tap to quote.">
        <p className="font-ui text-xs text-[#3A3A3A]/70">Custom design requests from customers. Open one to send your quote.</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <AnimatePresence initial={false}>
            {shown.map((r) => (
              <motion.div key={r.name} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex flex-col overflow-hidden rounded-xl border border-black/10">
                <span className="relative aspect-[3/4] bg-[#f9fafb]">
                  <Image src={r.img} alt="" fill className="object-contain px-1 pb-1 pt-6" sizes="130px" />
                  <span className={`absolute left-1.5 top-1.5 rounded-full px-1.5 py-[1px] font-ui text-[8px] font-semibold ${PILL["New request"]}`}>New request</span>
                </span>
                <span className="flex flex-col gap-0.5 p-2">
                  <span className="truncate font-ui text-[10.5px] font-semibold">{r.name}</span>
                  <span className="truncate font-ui text-[9px] text-[#3A3A3A]/55">{r.who}</span>
                  <span className="mt-1 font-ui text-[9.5px] font-semibold text-brand-darker">Tap to quote</span>
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ConsolePanel>
    </div>
  );
}

// ─── What to make ────────────────────────────────────────────────────────

const STYLE_ROWS = [["Neckline", "Halter Neck"], ["Silhouette", "Ball Gown"], ["Length", "Full Length"]];

/** A design on the console's plain tile, the whole garment in view. */
function DesignTile({ src, tag, className = "", sizes }: { src: string; tag?: string; className?: string; sizes: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-xl border border-black/10 bg-[#f9fafb] ${className}`}>
      <Image src={src} alt="" fill className="object-contain p-1.5" sizes={sizes} />
      {tag && <span className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 font-ui text-[9px] font-semibold text-white">{tag}</span>}
    </span>
  );
}

export function DesignDetailScene() {
  const { ref, step } = useStepLoop([1500, 1500, 3400], 2);
  const lit = (from: number) => ({ opacity: step >= from ? 1 : 0.3 });
  return (
    <div ref={ref}>
      <ConsolePanel title="Floral gown"
        label="The design detail a tailor sees: the gown to make, front and back, the style choices, the fabric, the customer's note, and the other versions they liked for ideas only."
        meta={<span className="rounded-full bg-brand-darker px-2.5 py-1 font-ui text-[10px] font-semibold text-white">Bespoke</span>}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-display text-xs font-semibold">What to make</span>
            <div className="grid grid-cols-2 gap-2">
              <DesignTile src={GOWN.front} tag="Front" className="aspect-[3/4]" sizes="200px" />
              <DesignTile src={GOWN.back} tag="Back" className="aspect-[3/4]" sizes="200px" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex min-w-0 flex-col gap-3">
              <motion.div initial={false} animate={lit(1)} className="flex flex-col gap-1">
                <span className="font-display text-xs font-semibold">Style</span>
                {STYLE_ROWS.map(([k, v]) => (
                  <span key={k} className="flex justify-between gap-2 border-b border-black/5 py-1 font-ui text-[11px]">
                    <span className="text-[#3A3A3A]/65">{k}</span><span className="text-right font-medium">{v}</span>
                  </span>
                ))}
              </motion.div>
              <motion.div initial={false} animate={lit(1)} className="flex flex-col gap-1.5">
                <span className="font-display text-xs font-semibold">Fabric</span>
                <span className="flex items-center gap-2 font-ui text-[11px] leading-snug text-[#3A3A3A]/80">
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg"><Image src="/image/mojacloth-floral-print.webp" alt="" fill className="object-cover" sizes="32px" /></span>
                  Floral print cotton, teal
                </span>
              </motion.div>
            </div>
            <div className="flex min-w-0 flex-col gap-3">
              <motion.div initial={false} animate={lit(2)} className="flex flex-col gap-1">
                <span className="font-display text-xs font-semibold">Customer note</span>
                <span className="font-ui text-[11px] italic leading-relaxed text-[#3A3A3A]/80">&ldquo;For my sister&apos;s wedding. A soft lining, please.&rdquo;</span>
              </motion.div>
              <motion.div initial={false} animate={lit(2)} className="flex flex-col gap-1.5">
                <span className="font-display text-xs font-semibold">Other versions they liked</span>
                <span className="flex gap-1.5">
                  {["/image/himba-gown-halter.webp", "/image/himba-gown-puff-sleeves.webp"].map((s) => (
                    <DesignTile key={s} src={s} className="h-14 w-11" sizes="44px" />
                  ))}
                </span>
                <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">For ideas only. Make the version above.</span>
              </motion.div>
            </div>
          </div>
        </div>
      </ConsolePanel>
    </div>
  );
}

// ─── From request to order ───────────────────────────────────────────────

const LIFE = ["New request", "Draft", "Quoted", "Accepted"] as const;
// The same quote the customer accepts on "Design your outfit".
const LINES = [["Base Tailoring", "₦135,000"], ["Fabric", "₦45,000"]];

export function RequestStatusScene() {
  const { ref, step } = useStepLoop([1500, 2400, 1800, 3400], 3);
  const status = LIFE[step];
  const priced = step >= 1;
  return (
    <div ref={ref}>
      <ConsolePanel title="Quote Requests"
        label="Quoting a gown: enter your prices and the days until you ship, submit the quote for ₦180,000, and the customer accepts it and pays a ₦90,000 deposit.">
        <div className="flex items-center gap-4 rounded-2xl border border-black/10 p-3">
          <DesignTile src={GOWN.front} className="h-28 w-20 shrink-0" sizes="80px" />
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <AnimatePresence mode="wait">
              <motion.span key={status} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`w-fit rounded-full px-2 py-0.5 font-ui text-[10px] font-semibold ${PILL[status]}`}>{status}</motion.span>
            </AnimatePresence>
            <span className="font-ui text-sm font-semibold">Floral gown</span>
            <span className="font-ui text-[11px] text-[#3A3A3A]/55">Ada O. · Dress · Women</span>
            <span className="mt-1 font-ui text-[11px] font-semibold text-brand-darker">{step >= 2 ? "Your quote" : "Tap to quote"}</span>
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-2 rounded-2xl border border-black/10 p-4">
          {LINES.map(([k, v]) => (
            <span key={k} className="flex items-center justify-between font-ui text-xs">
              <span className="text-[#3A3A3A]/70">{k}</span>
              <motion.span initial={false} animate={{ opacity: priced ? 1 : 0.35 }} className="tabular-nums">{priced ? v : "₦0"}</motion.span>
            </span>
          ))}
          <span className="flex items-center justify-between border-t border-black/5 pt-2 font-ui text-xs font-semibold">
            Total <span className="font-display text-sm tabular-nums">{priced ? "₦180,000" : "₦0"}</span>
          </span>
          <span className="flex items-center justify-between font-ui text-xs">
            <span className="text-[#3A3A3A]/70">Days until you ship</span>
            <motion.span initial={false} animate={{ opacity: priced ? 1 : 0.35 }}>{priced ? "21 days" : "0 days"}</motion.span>
          </span>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-1.5">
          {LIFE.map((l, i) => (
            <span key={l} className="flex flex-col items-center gap-1">
              <span className={`h-1.5 w-full rounded-full transition-colors duration-500 ${i <= step ? "bg-brand-darker" : "bg-black/10"}`} />
              <span className={`text-center font-ui text-[9px] ${i <= step ? "text-[#111]" : "text-[#3A3A3A]/40"}`}>{l}</span>
            </span>
          ))}
        </div>

        {/* One slot, so the panel keeps its height from step to step. */}
        <div className="relative mt-4 h-11">
          <AnimatePresence mode="wait">
            {step === 3 ? (
              <motion.p key="won" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center gap-2 rounded-xl bg-[#ecf7ef] px-3 font-ui text-xs text-[#1f5c36]">
                <Check className="h-4 w-4 shrink-0" strokeWidth={3} /> They chose you and paid the ₦90,000 deposit.
              </motion.p>
            ) : step === 2 ? (
              <motion.p key="sent" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#fdf3e3] px-3 font-ui text-xs text-[#7a4a0c]">
                Quote sent. Waiting for the customer.
              </motion.p>
            ) : (
              <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className={`absolute inset-0 flex items-center justify-center rounded-full font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors ${priced ? "bg-brand-button" : "bg-brand-button/30"}`}>
                Submit quote
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </ConsolePanel>
    </div>
  );
}

// ─── AI images for your style library ────────────────────────────────────

export function StyleImageScene() {
  // 0 typing · 1 generating · 2 image
  const { ref, step } = useStepLoop([2000, 1800, 3200], 2);
  return (
    <div ref={ref}>
      <ConsolePanel title="Add Styles"
        label="Adding a style to your library: name it, describe it, and press Generate with AI to get an image for it, or upload your own image or sketch.">
        <div className="grid grid-cols-[1fr_0.8fr] gap-4">
          <div className="flex min-w-0 flex-col gap-2.5">
            <span className="font-ui text-xs font-medium">Style name</span>
            <span className="rounded-xl border border-black/15 px-3 py-2 font-ui text-xs">Puff sleeves</span>
            <span className="font-ui text-xs font-medium">Description</span>
            <span className="min-h-[56px] rounded-xl border border-black/15 px-3 py-2 font-ui text-[11px] leading-relaxed text-[#111]">
              Big off-the-shoulder puff sleeves, gathered at the elbow.
            </span>
            <span className="flex items-center justify-center gap-1.5 rounded-full border border-brand-darker/20 whitespace-nowrap px-2 py-2 font-ui text-[9.5px] text-brand-darker sm:text-[11px]"><Upload className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" /> Upload image or sketch</span>
            <span className="text-center font-ui text-[10px] text-[#3A3A3A]/50">Or</span>
            <span className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-2.5 font-display text-[8px] font-bold uppercase tracking-[0.04em] text-white transition-colors sm:text-[10px] sm:tracking-[0.15em] ${step === 1 ? "bg-brand" : "bg-brand-button"}`}>
              <Sparkles className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" /> {step === 2 ? "Regenerate with AI" : "Generate with AI"}
            </span>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-brand-light">
            <AnimatePresence mode="wait">
              {step === 2 ? (
                <motion.div key="img" className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                  <Image src="/image/himba-gown-puff-sleeves.webp" alt="" fill className="origin-top scale-[1.12] object-cover object-top pt-2" sizes="260px" />
                </motion.div>
              ) : step === 1 ? (
                <motion.div key="busy" className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.span className="h-7 w-7 rounded-full border-2 border-brand-darker/20 border-t-brand-darker" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }} />
                </motion.div>
              ) : (
                <motion.span key="empty" className="absolute inset-0 flex items-center justify-center p-3 text-center font-ui text-[10px] text-[#3A3A3A]/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  The style&apos;s image shows here
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence>
          {step === 2 && (
            <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mt-4 flex items-center gap-2 rounded-xl bg-[#ecf7ef] px-3 py-2.5 font-ui text-xs text-[#1f5c36]">
              <Check className="h-4 w-4" strokeWidth={3} /> Image generated successfully
            </motion.p>
          )}
        </AnimatePresence>
      </ConsolePanel>
    </div>
  );
}
