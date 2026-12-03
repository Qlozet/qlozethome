"use client";

// Live illustrations for "Custom & ready-to-wear", in the shop's own words:
// the product page (AI size recommendation, Add to Cart), Customize Outfit
// (styles show "Included" or "+₦X"; the listing price already includes the
// default style for each part), the FIT tab, using your own fabric, and
// the cart's price breakdown. The example piece is House of Himba's fan
// sleeve wrap set.

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Check, Ruler } from "lucide-react";
import type { ReactNode } from "react";
import { useStepLoop } from "./kit";

function Card({ title, meta, children, label }: { title: string; meta?: ReactNode; children: ReactNode; label: string }) {
  return (
    <div role="img" aria-label={label}
      className="mx-auto w-full max-w-[480px] overflow-hidden rounded-[2rem] border border-brand-darker/10 bg-white shadow-[0_40px_80px_-40px_rgba(30,16,8,0.35)]">
      <div className="flex items-center justify-between gap-3 border-b border-brand-darker/5 bg-brand-light/60 px-5 py-3.5">
        <span className="font-display text-sm font-semibold text-brand-darker">{title}</span>
        {meta}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

// The example piece on this page: House of Himba's fan sleeve wrap set,
// shown in each fabric it comes in and with each top style.
const COLOURS = [
  { name: "Wine", swatch: "#7d0f14", img: "/image/himba-set-wine.webp" },
  { name: "Teal velvet", swatch: "#1f4f6b", img: "/image/himba-set-teal.webp" },
  { name: "Chocolate", swatch: "#8a4b25", img: "/image/himba-set-chocolate.webp" },
  { name: "Emerald", swatch: "#0f4d47", img: "/image/himba-set-emerald.webp" },
  { name: "Floral print", swatch: "url(/image/himba-swatch-floral.webp) center / cover", img: "/image/himba-set-floral.webp" },
];
const SIZES = ["S", "M", "L", "XL"];

// ─── Hero: a ready-to-wear product page ──────────────────────────────────

export function ProductScene() {
  // 0 page · 1 colour picked, AI analysing · 2 your size · 3 added to cart
  const { ref, step } = useStepLoop([1800, 1500, 2000, 2800], 2);
  const picked = step >= 2 ? "L" : null;
  const colour = step >= 1 ? COLOURS[1] : COLOURS[0];
  return (
    <div ref={ref}>
      <Card title="Fan sleeve wrap set · House of Himba"
        label="A ready-to-wear product page: pick a fabric colour and the photo changes, then sizes with an AI size recommendation based on your measurements, and Add to Cart.">
        <div className="relative grid grid-cols-[0.85fr_1fr] gap-4">
          <span className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#cecece]">
            <AnimatePresence initial={false}>
              <motion.span key={colour.img} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
                <Image src={colour.img} alt="" fill className="object-cover object-top" sizes="220px" />
              </motion.span>
            </AnimatePresence>
          </span>
          <div className="flex min-w-0 flex-col gap-2.5">
            <span className="flex items-baseline gap-2">
              <span className="font-display text-[22px] font-bold">₦85,000</span>
              <span className="font-ui text-xs text-[#3A3A3A]/45 line-through">₦98,000</span>
            </span>
            <span className="font-ui text-[11px] text-[#3A3A3A]/75">Colour: <b className="text-[#111]">{colour.name}</b></span>
            <span className="flex gap-1.5">
              {COLOURS.map((c) => (
                <span key={c.name} title={c.name}
                  className={`h-6 w-6 rounded-full border border-black/10 ring-offset-2 transition-shadow ${c === colour ? "ring-2 ring-brand-darker" : ""}`}
                  style={{ background: c.swatch }} />
              ))}
            </span>
            <span className="flex items-center gap-1 font-ui text-[10.5px] text-brand-darker underline underline-offset-2"><Ruler className="h-3 w-3" /> Size Guide</span>
            <span className="flex flex-wrap items-center gap-1.5">
              {SIZES.map((s) => (
                <span key={s} className={`flex h-7 min-w-7 items-center justify-center rounded-full border px-2 font-ui text-[11px] transition-colors duration-300 ${picked === s ? "border-brand-darker bg-brand-darker text-white" : "border-black/15"}`}>{s}</span>
              ))}
              <span className={`rounded-full px-2 py-1 font-display text-[10px] font-bold text-white transition-colors ${step === 1 ? "bg-[#6d28d9]" : "bg-[#7c3aed]"}`}>AI</span>
            </span>
            <AnimatePresence>
              {(step === 1 || step === 2) && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex flex-col gap-0.5 rounded-xl border border-[#7c3aed]/25 bg-[#f6f1ff] px-3 py-2">
                  <span className="font-ui text-[10.5px] font-semibold text-[#5b21b6]">AI Size Recommendation</span>
                  {step === 1 ? (
                    <span className="font-ui text-[10.5px] text-[#5b21b6]/80">Analyzing your measurements…</span>
                  ) : (
                    <span className="font-ui text-[10.5px] text-[#5b21b6]/90">Your size <b>L</b> · 92% match</span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            <span className="mt-auto rounded-full bg-brand-button py-2.5 text-center font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white">Add to Cart</span>
          </div>

          <AnimatePresence>
            {step === 3 && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 rounded-xl bg-[#1b1714] px-4 py-3 text-white shadow-xl">
                <span className="flex flex-col">
                  <span className="flex items-center gap-1.5 font-ui text-xs font-semibold"><Check className="h-3.5 w-3.5" strokeWidth={3} /> Added to your cart</span>
                  <span className="font-ui text-[10.5px] text-white/65">Fan sleeve wrap set · Size L · {colour.name}</span>
                </span>
                <span className="font-ui text-[11px] font-semibold underline underline-offset-2">View cart</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
}

// ─── Customize Outfit ────────────────────────────────────────────────────

const PANEL_TABS = ["Style", "Fabric", "Accessories", "Fit", "Add-ons"];
// The set's top, in the striped aso-oke version. Fan sleeve is the default
// (already in the price); the others show what they add.
const TOPS = [
  { name: "Fan sleeve", price: 0, img: "/image/himba-top-fan-sleeve.webp" },
  { name: "Sweetheart, cap sleeve", price: 2000, img: "/image/himba-top-sweetheart.webp" },
  { name: "High neck, sleeveless", price: 3000, img: "/image/himba-top-high-neck.webp" },
];

function Option({ name, price, on }: { name: string; price: number; on: boolean }) {
  return (
    <span className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors duration-300 ${on ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
      <span className="flex items-center gap-2">
        <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border ${on ? "border-brand-darker" : "border-black/25"}`}>
          {on && <span className="h-1.5 w-1.5 rounded-full bg-brand-darker" />}
        </span>
        <span className="font-ui text-[11px]">{name}</span>
      </span>
      <span className={`shrink-0 font-ui text-[10px] ${price ? "font-semibold text-[#111]" : "text-[#3A3A3A]/55"}`}>{price ? `+₦${price.toLocaleString("en-NG")}` : "Included"}</span>
    </span>
  );
}

export function CustomizeScene() {
  // 0 default top · 1 sweetheart · 2 high neck · 3 summary
  const { ref, step } = useStepLoop([1800, 1700, 1700, 3000], 3);
  const top = TOPS[Math.min(step, 2)];
  return (
    <div ref={ref}>
      <Card title="Customize Outfit"
        label="Customizing a wrap set: the top starts on the style already included in the price, other styles show what they add, and the preview and price change as you choose."
        meta={<span className="font-display text-sm font-semibold tabular-nums">₦85,000{top.price ? <span className="ml-1.5 rounded-full bg-brand-darker px-2 py-0.5 font-ui text-[10px] text-white">+₦{top.price.toLocaleString("en-NG")} styling</span> : null}</span>}>
        <div className="flex flex-col gap-3">
          <span className="font-ui text-[11px] text-[#3A3A3A]/65">Personalize this outfit to your taste</span>
          <div className="flex flex-wrap gap-1">
            {PANEL_TABS.map((t, i) => (
              <span key={t} className={`rounded-full px-2 py-1 font-display text-[8.5px] font-bold uppercase tracking-[0.12em] ${i === 0 ? "bg-brand-darker text-white" : "bg-brand-light text-[#3A3A3A]/60"}`}>{t}</span>
            ))}
          </div>
          <div className="grid grid-cols-[0.7fr_1fr] gap-3">
            <span className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#cecece]">
              <AnimatePresence initial={false}>
                <motion.span key={top.img} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="absolute inset-0">
                  <Image src={top.img} alt="" fill className="object-cover object-top" sizes="180px" />
                </motion.span>
              </AnimatePresence>
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="font-display text-[11px] font-semibold">Top</span>
              {TOPS.map((t) => <Option key={t.name} name={t.name} price={t.price} on={top.name === t.name} />)}
              <span className="mt-1 font-display text-[11px] font-semibold">Skirt</span>
              <Option name="Wrap, rosette tie" price={0} on />
            </div>
          </div>
          <motion.div initial={false} animate={{ opacity: step === 3 ? 1 : 0.35 }} className="flex flex-col gap-1.5 rounded-xl bg-brand-light/70 p-3">
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#3A3A3A]/55">Selected Customizations</span>
            <span className="flex flex-wrap gap-1">
              <span className="rounded-full bg-white px-2 py-0.5 font-ui text-[10px] ring-1 ring-black/5">Top: {top.name}</span>
              <span className="rounded-full bg-white px-2 py-0.5 font-ui text-[10px] ring-1 ring-black/5">Fabric: Striped aso-oke</span>
            </span>
          </motion.div>
          <div className="grid grid-cols-2 gap-2">
            <span className="rounded-full border border-brand-darker/20 py-2.5 text-center font-display text-[10px] font-bold uppercase tracking-[0.15em] text-brand-darker">Preview outfit</span>
            <span className="rounded-full bg-brand-button py-2.5 text-center font-display text-[10px] font-bold uppercase tracking-[0.15em] text-white">Done</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── FIT: whose measurements ─────────────────────────────────────────────

const SETS = [
  { name: "My body scan", note: "From a body scan", active: true },
  { name: "My estimate", note: "Estimated from height & weight", active: false },
];

export function FitScene() {
  // 0 preference · 1 length · 2 measurements picked
  const { ref, step } = useStepLoop([1500, 1500, 3000], 2);
  return (
    <div ref={ref}>
      <Card title="Fit"
        label="The Fit tab when customizing: choose how it should fit, the length, and which saved measurements it's made to.">
        <div className="flex flex-col gap-3">
          <span className="font-display text-[11px] font-semibold">Preference</span>
          <div className="grid grid-cols-3 gap-1.5">
            {["Fitted", "Regular", "Tailor decides"].map((p) => (
              <span key={p} className={`rounded-xl border py-2 text-center font-ui text-[11px] transition-colors duration-300 ${p === "Regular" && step >= 0 ? "border-brand-darker bg-brand-light font-semibold" : "border-black/10"}`}>{p}</span>
            ))}
          </div>
          <span className="font-display text-[11px] font-semibold">Length</span>
          <div className="grid grid-cols-3 gap-1.5">
            {["Knee", "Mid-calf", "Ankle"].map((l) => (
              <span key={l} className={`rounded-xl border py-2 text-center font-ui text-[11px] transition-colors duration-300 ${l === "Ankle" && step >= 1 ? "border-brand-darker bg-brand-light font-semibold" : "border-black/10"}`}>{l}</span>
            ))}
          </div>
          <span className="font-display text-[11px] font-semibold">Measurements for</span>
          <div className="flex flex-col gap-1.5">
            {SETS.map((s) => {
              const on = s.active && step >= 2;
              return (
                <span key={s.name} className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-colors duration-300 ${on ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
                  <span className="flex flex-col">
                    <span className="font-ui text-xs font-medium">{s.name}</span>
                    <span className="font-ui text-[10px] text-[#3A3A3A]/55">{s.note}</span>
                  </span>
                  {s.active && <span className="rounded-full bg-[#ecf7ef] px-2 py-0.5 font-ui text-[9.5px] font-semibold text-[#1f5c36]">Active</span>}
                </span>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── The cart, broken down ───────────────────────────────────────────────

export function CartScene() {
  const { ref, step } = useStepLoop([700, 700, 700, 900, 3200], 4);
  const rows: [string, string][] = [["Base", "₦85,000"], ["Styles", "₦3,000"], ["Applied fabric", "₦18,000"]];
  return (
    <div ref={ref}>
      <Card title="My Cart"
        label="The cart shows each outfit's price broken down: base, styles, and your own applied fabric, then the final price.">
        <div className="flex gap-3">
          <span className="relative h-24 w-16 shrink-0 overflow-hidden rounded-xl bg-[#d8cdbf]">
            <Image src="/image/himba-set-chocolate.webp" alt="" fill className="object-cover object-top" sizes="64px" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold">Fan sleeve wrap set</span>
              <span className="font-ui text-[10.5px] text-brand-darker underline underline-offset-2">Edit</span>
            </span>
            <span className="font-ui text-[10.5px] text-[#3A3A3A]/65">Using your fabric: <b className="text-[#111]">Brushed cotton, chocolate</b> · 4 yd</span>
          </span>
        </div>
        <div className="mt-3 flex flex-col">
          {rows.map(([k, v], i) => (
            <motion.span key={k} initial={false} animate={{ opacity: step >= i ? 1 : 0.2 }}
              className="flex justify-between border-b border-black/5 py-2 font-ui text-xs">
              <span className="text-[#3A3A3A]/70">{k}</span><span className="font-semibold tabular-nums">{v}</span>
            </motion.span>
          ))}
          <motion.span initial={false} animate={{ opacity: step >= 3 ? 1 : 0.2 }}
            className="flex justify-between py-2.5 font-display text-sm font-semibold">
            <span>Final</span><span className="tabular-nums">₦106,000</span>
          </motion.span>
        </div>
        <span className="mt-1 block rounded-full bg-brand-button py-3 text-center font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white">Check Out</span>
      </Card>
    </div>
  );
}
