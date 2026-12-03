"use client";

// Live illustrations for "Explore", in the shop's own words: Discover rows,
// onboarding (pick looks, follow designers), Your Edit with its why-chips,
// asking the AI stylist,
// a store page, and saving to the wishlist.

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Check, Clock, Heart, List, Menu, PenLine, Search, Wand2 } from "lucide-react";
import type { ReactNode } from "react";
import { PhoneFrame, useStepLoop } from "./kit";

// Products on this page, from the example stores: clothing, Mojacloth's
// fabrics and accessories, so Explore shows everything the shop sells.
const P = {
  greyAgbada: "/image/afrathread-grey-agbada.webp",
  blackAgbada: "/image/afrathread-black-agbada.webp",
  tealKaftan: "/image/afrathread-teal-kaftan.webp",
  stripedKaftan: "/image/afrathread-striped-kaftan.webp",
  redGown: "/image/himba-red-gown.webp",
  corsetGown: "/image/himba-corset-gown.webp",
  plumSuit: "/image/himba-plum-suit.webp",
  setFloral: "/image/himba-set-floral.webp",
  setEmerald: "/image/himba-set-emerald.webp",
  setChocolate: "/image/himba-set-chocolate.webp",
  topHighNeck: "/image/himba-top-high-neck.webp",
  topSweetheart: "/image/himba-top-sweetheart.webp",
  topFan: "/image/himba-top-fan-sleeve.webp",
  denimJacket: "/image/bantublue-denim-jacket.webp",
  sherpaJacket: "/image/bantublue-sherpa-jacket.webp",
  dungarees: "/image/bantublue-dungarees.webp",
  denimShirt: "/image/bantublue-denim-shirt.webp",
  ankara: "/image/mojacloth-ankara.webp",
  velvet: "/image/mojacloth-velvet.webp",
  asoOke: "/image/mojacloth-aso-oke.webp",
  floral: "/image/mojacloth-floral-print.webp",
  bag: "/image/accessory-leather-bag.webp",
  jewellery: "/image/accessory-gold-jewellery.webp",
  pumps: "/image/accessory-leather-pumps.webp",
};

// Outfits for "Pick looks you love": men's and women's.
const LOOKS = [P.corsetGown, P.denimShirt, P.tealKaftan, P.topHighNeck, P.setChocolate, P.blackAgbada];

function Tile({ src, className = "", children }: { src: string; className?: string; children?: ReactNode }) {
  return (
    <span className={`relative block overflow-hidden rounded-xl bg-[#d8cdbf] ${className}`}>
      <Image src={src} alt="" fill className="object-cover object-top" sizes="120px" />
      {children}
    </span>
  );
}

function Logo({ src, className = "", square = false }: { src: string; className?: string; square?: boolean }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden border border-black/5 ${square ? "rounded-xl" : "rounded-full"} ${className}`}>
      <Image src={src} alt="" fill className="object-cover" sizes="48px" />
    </span>
  );
}

// ─── Hero: Discover ──────────────────────────────────────────────────────

const ROWS: { title: string; shops?: boolean; deal?: boolean; items?: string[] }[] = [
  { title: "Top Shops", shops: true },
  { title: "Curated For You", items: [P.redGown, P.denimJacket, P.greyAgbada, P.setFloral, P.bag] },
  { title: "Worth the Hype", items: [P.plumSuit, P.ankara, P.dungarees, P.blackAgbada, P.jewellery] },
  { title: "Vendor Deals", deal: true, items: [P.setEmerald, P.sherpaJacket, P.velvet, P.stripedKaftan, P.pumps] },
];
// The example stores used across the site, each with its own logo.
const SHOPS = [
  { name: "House of Himba", logo: "/image/houseofhimba-logo.png" },
  { name: "BantuBlue", logo: "/image/bantublue-logo.png" },
  { name: "AfraThread", logo: "/image/afrathread-logo.png" },
  { name: "Mojacloth", logo: "/image/mojacloth-logo.png" },
];

export function DiscoverScene() {
  const { ref, step } = useStepLoop([2400, 2400, 2400, 2400], 0);
  return (
    <div ref={ref}>
      <PhoneFrame label="The Discover page in the Qlozet shop: Top Shops as logo tiles, then rows of Curated For You, Worth the Hype and Vendor Deals mixing clothing, fabric and accessories.">
        <div className="flex h-full flex-col gap-3 px-3.5 pb-4 pt-11">
          <span className="font-display text-[20px] font-semibold">Discover</span>
          <span className="flex items-center gap-2 rounded-full bg-brand-light px-3 py-2 font-ui text-[10px] text-[#3A3A3A]/55">
            <Search className="h-3 w-3" /> What are you looking for today?
          </span>
          <div className="flex flex-col gap-3 overflow-hidden">
            {ROWS.map((r, ri) => (
              <div key={r.title} className="flex flex-col gap-1.5">
                <span className={`font-display text-[11px] font-semibold transition-colors ${ri === step ? "text-[#111]" : "text-[#3A3A3A]/55"}`}>{r.title}</span>
                <motion.div className="flex gap-1.5" animate={{ x: ri === step && !r.shops ? -40 : 0 }} transition={{ duration: 2, ease: "easeInOut" }}>
                  {r.shops
                    ? SHOPS.map((s) => (
                        <span key={s.name} title={s.name} className="shrink-0">
                          <Logo src={s.logo} square className="h-[54px] w-[54px]" />
                          <span className="sr-only">{s.name}</span>
                        </span>
                      ))
                    : (r.items ?? []).map((src, i) => (
                        <Tile key={src + i} src={src} className="h-[78px] w-[56px] shrink-0">
                          {r.deal && i === 0 && <span className="absolute left-1 top-1 rounded-full bg-[#b42318] px-1 font-ui text-[7px] font-bold text-white">20% off</span>}
                        </Tile>
                      ))}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

// ─── Onboarding: pick looks, follow designers ────────────────────────────

export function OnboardingScene() {
  // 0..3 picking · 4 follow designers · 5 following
  const { ref, step } = useStepLoop([900, 700, 700, 1300, 1700, 2600], 3);
  const picked = Math.min(step, 3);
  const follow = step >= 4;
  return (
    <div ref={ref}>
      <PhoneFrame label="Getting started: pick at least three looks you love, then follow designers whose work matches them.">
        <div className="flex h-full flex-col px-3.5 pb-4 pt-11">
          <AnimatePresence mode="wait">
            {!follow ? (
              <motion.div key="looks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="flex h-full flex-col gap-2">
                <span className="font-display text-[17px] font-semibold leading-tight">Pick looks you love</span>
                <span className="font-ui text-[9.5px] leading-snug text-[#3A3A3A]/65">Tap at least 3. Each one you pick brings up more like it, and your home feed starts from these.</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {LOOKS.map((src, i) => {
                    const on = [0, 2, 4].slice(0, picked).includes(i);
                    return (
                      <Tile key={src} src={src} className={`aspect-[3/4] ring-2 transition-all ${on ? "ring-brand-darker" : "ring-transparent"}`}>
                        {on && <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-darker text-white"><Check className="h-2.5 w-2.5" strokeWidth={3} /></span>}
                      </Tile>
                    );
                  })}
                </div>
                <span className={`mt-auto rounded-full py-2.5 text-center font-display text-[9px] font-bold uppercase tracking-[0.15em] text-white transition-colors ${picked >= 3 ? "bg-brand-button" : "bg-brand-button/30"}`}>
                  {picked >= 3 ? `Continue · ${picked} picked` : `${picked} of 3 picked`}
                </span>
              </motion.div>
            ) : (
              <motion.div key="follow" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex h-full flex-col gap-2">
                <span className="font-display text-[17px] font-semibold leading-tight">Follow designers</span>
                <span className="font-ui text-[9.5px] leading-snug text-[#3A3A3A]/65">Stores and tailors whose work matches your picks. You&apos;ll see their new pieces first.</span>
                {SHOPS.slice(0, 3).map((s, i) => {
                  const on = step === 5 && i < 2;
                  return (
                    <span key={s.name} className="flex items-center gap-2 rounded-xl border border-black/10 p-2">
                      <Logo src={s.logo} className="h-9 w-9" />
                      <span className="flex-1 font-ui text-[11px] font-medium">{s.name}</span>
                      <span className={`rounded-full px-2 py-1 font-display text-[8px] font-bold uppercase tracking-[0.1em] ${on ? "bg-brand-darker text-white" : "border border-brand-darker/25 text-brand-darker"}`}>{on ? "Following" : "Follow"}</span>
                    </span>
                  );
                })}
                <span className="mt-auto rounded-full bg-brand-button py-2.5 text-center font-display text-[9px] font-bold uppercase tracking-[0.15em] text-white">
                  {step === 5 ? "Finish · following 2" : "Finish · following 0"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}

// ─── Your Edit ───────────────────────────────────────────────────────────

const PILLARS = ["Your style", "Your fit", "Your budget", "Your favorites", "Trending"];
const PICKS = [
  { src: P.topSweetheart, name: "Sweetheart wrap set", price: "₦87,000", why: "Fits you" },
  { src: P.asoOke, name: "Striped aso-oke", price: "₦7,500 / yd", why: "In your budget" },
  { src: P.greyAgbada, name: "Embroidered agbada", price: "₦135,000", why: "Trusted vendor" },
  { src: P.bag, name: "Leather satchel", price: "₦38,000", why: "Your style" },
];

export function YourEditScene() {
  const { ref, step } = useStepLoop([2000, 2000, 2000, 2000], 0);
  return (
    <div ref={ref}>
      <div role="img" aria-label="Your Edit: picks for you based on your style, fit, budget and favourites, each with a chip saying why it was picked."
        className="mx-auto w-full max-w-[480px] overflow-hidden rounded-[2rem] border border-brand-darker/10 bg-white p-5 shadow-[0_40px_80px_-40px_rgba(30,16,8,0.35)]">
        <span className="font-display text-[9px] font-bold uppercase tracking-[0.25em] text-[#3A3A3A]/50">Curated for you</span>
        <p className="mt-1 font-display text-xl font-semibold">Ada&apos;s Edit</p>
        <p className="mt-1 font-ui text-[11px] leading-relaxed text-[#3A3A3A]/70">Handpicked from your style, your fit, your budget and the pieces you love, refreshed as you shop.</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {PILLARS.map((p) => <span key={p} className="rounded-full bg-brand-light px-2 py-0.5 font-ui text-[9.5px] text-[#3A3A3A]/75">{p}</span>)}
        </div>
        <span className="mt-4 block font-display text-xs font-semibold">Picked for you</span>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {PICKS.map((p, i) => (
            <span key={p.name} className="flex flex-col gap-1">
              <Tile src={p.src} className="aspect-[3/4]">
                <motion.span initial={false} animate={{ opacity: i === step ? 1 : 0.85, scale: i === step ? 1.05 : 1 }}
                  className={`absolute inset-x-1 bottom-1 rounded-full px-1 py-[1px] text-center font-ui text-[7.5px] font-semibold ${i === step ? "bg-brand-darker text-white" : "bg-white/90 text-[#111]"}`}>{p.why}</motion.span>
              </Tile>
              <span className="truncate font-ui text-[9.5px]">{p.name}</span>
              <span className="font-display text-[10px] font-semibold">{p.price}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── A store page ────────────────────────────────────────────────────────

// House of Himba's store page, like the other example stores: its cover,
// logo and colour (a soft pink with the logo's plum ink) run the whole page.
const HB = {
  pink: "#ebb7cb",
  ink: "#632438",
  cover: "/image/himba-cover.jpg",
  wordmark: "/image/himba-wordmark.png",
};
const HIMBA = [
  { src: P.redGown, name: "Rose mermaid gown", price: "₦185,000", was: "₦220,000" },
  { src: "/image/himba-set-wine.webp", name: "Fan sleeve wrap set", price: "₦85,000", was: "₦98,000" },
  { src: P.corsetGown, name: "One-shoulder corset gown", price: "₦165,000" },
  { src: "/image/himba-plum-suit.webp", name: "Plum trouser suit", price: "₦120,000" },
];

export function StoreScene() {
  // 0 the top of the store · 1 following · 2 scrolled, filtered to On sale
  const { ref, step } = useStepLoop([2000, 1800, 3200], 1);
  const items = step === 2 ? HIMBA.filter((p) => p.was) : HIMBA;
  return (
    <div ref={ref}>
      <PhoneFrame label="House of Himba's store page on Qlozet: its cover, logo and colours, a Follow button, rating, collections and filters, then its products, with On sale showing the discounted pieces.">
        <motion.div animate={{ y: step === 2 ? -150 : 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[760px] flex-col" style={{ background: HB.pink, color: HB.ink }}>
          <div className="relative h-[220px] w-full">
            <Image src={HB.cover} alt="" fill className="object-cover" sizes="290px" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 40%, ${HB.pink})` }} />
            <span className="absolute left-3 top-10 flex items-center gap-1.5 rounded-full bg-white/90 py-1 pl-1 pr-2">
              <span className="relative h-5 w-5 overflow-hidden rounded-full"><Image src={SHOPS[0].logo} alt="" fill sizes="20px" /></span>
              <Menu className="h-3 w-3" />
            </span>
            <span className={`absolute right-3 top-10 rounded-full px-2.5 py-1 font-display text-[8px] font-bold tracking-[0.12em] transition-colors ${step >= 1 ? "bg-white" : "text-white"}`}
              style={step >= 1 ? { color: HB.ink } : { background: HB.ink }}>
              {step >= 1 ? "FOLLOWING" : "FOLLOW"}
            </span>
            <span className="absolute bottom-11 left-0 right-0 flex justify-center">
              <Image src={HB.wordmark} alt="House of Himba" width={130} height={69} className="h-14 w-auto" />
            </span>
            <span className="absolute bottom-4 left-0 right-0 text-center font-ui text-[10px]">4.8 ★ 23 Reviews</span>
          </div>
          <div className="flex flex-wrap gap-1 px-3.5 pb-3 pt-1">
            <span className="rounded-full bg-[#b42318] px-2 py-0.5 font-ui text-[9px] font-semibold text-white">2 Deals</span>
            {["Shop all", "Gowns", "Sets", "Suits"].map((c) => (
              <span key={c} className="rounded-full bg-white/50 px-2 py-0.5 font-ui text-[9px]">{c}</span>
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-2 px-3.5 pb-4 pt-1">
            <span className="font-display text-[13px] font-semibold">Products</span>
            <div className="flex gap-1">
              {["Sort by", "On sale", "Price", "In-stock"].map((f) => (
                <span key={f} className={`rounded-full border px-2 py-0.5 font-ui text-[8.5px] transition-colors ${f === "On sale" && step === 2 ? "border-black/40 bg-white font-semibold" : "border-black/10 bg-white/30"}`}>{f}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <AnimatePresence initial={false}>
                {items.map((p) => (
                  <motion.span key={p.src} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-0.5">
                    <Tile src={p.src} className="aspect-[3/4]">
                      {step === 2 && p.was && <span className="absolute left-1 top-1 rounded-full bg-[#b42318] px-1 font-ui text-[7px] font-bold text-white">Sale</span>}
                    </Tile>
                    <span className="flex items-baseline gap-1">
                      <span className="font-ui text-[9px] font-semibold">{p.price}</span>
                      {step === 2 && p.was && <span className="font-ui text-[8px] line-through opacity-60">{p.was}</span>}
                    </span>
                    <span className="truncate font-ui text-[8.5px] opacity-75">{p.name}</span>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </PhoneFrame>
    </div>
  );
}

// ─── Ask the stylist ─────────────────────────────────────────────────────
// The shop's search page in stylist mode: suggested questions, the chat
// thread, then "Recommended for you" with real products from the stores.

const ASK_SUGGESTIONS = [
  "A comfortable wedding attire for hot weather",
  "Silk agbada for a naming ceremony",
  "Ankara styles for a date night",
];
const ASK_PICKS = [
  { src: P.tealKaftan, name: "Teal kaftan set", store: "AfraThread", price: "₦65,000" },
  { src: P.stripedKaftan, name: "Striped kaftan set", store: "AfraThread", price: "₦68,000" },
  { src: P.denimShirt, name: "Denim work shirt", store: "BantuBlue", price: "₦28,000" },
];

export function AskScene() {
  // 0 suggestions · 1 asked, thinking · 2 answer and picks
  const { ref, step } = useStepLoop([2400, 1700, 4600], 2);
  return (
    <div ref={ref}>
      <PhoneFrame label="Asking Qlozet's AI stylist for a wedding outfit in hot weather: it answers in a chat and recommends real pieces from Qlozet stores, with the store and price.">
        <div className="flex h-full flex-col px-3.5 pb-4 pt-11">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10"><Clock className="h-3.5 w-3.5" /></span>
            <span className="flex overflow-hidden rounded-lg border border-black/10">
              <span className="flex h-7 w-8 items-center justify-center"><Search className="h-3 w-3 text-[#3A3A3A]/50" /></span>
              <span className="flex h-7 w-8 items-center justify-center bg-brand-darker"><List className="h-3 w-3 text-white" /></span>
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10"><PenLine className="h-3.5 w-3.5" /></span>
          </div>

          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col items-center gap-5 pt-8">
                <span className="flex flex-col items-center gap-1.5 text-center">
                  <Wand2 className="h-6 w-6 text-[#D4AF37]" strokeWidth={1.5} />
                  <span className="font-display text-[14px] font-bold">What are you looking for?</span>
                  <span className="max-w-[200px] font-ui text-[9.5px] text-[#3A3A3A]/60">Search for products or ask our AI stylist anything about fashion</span>
                </span>
                <div className="flex w-full flex-col gap-1.5">
                  <span className="font-display text-[8.5px] font-bold uppercase tracking-[0.1em]">Try asking</span>
                  {ASK_SUGGESTIONS.map((q, i) => (
                    <span key={q} className={`rounded-xl border px-3 py-2 font-ui text-[10px] transition-colors ${i === 0 ? "border-brand-darker/40 bg-brand-light" : "border-black/10"}`}>{q}</span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col gap-2.5 pt-4">
                <span className="ml-auto max-w-[85%] rounded-[16px_16px_4px_16px] bg-brand-darker px-3 py-2 font-ui text-[10.5px] leading-snug text-white">
                  {ASK_SUGGESTIONS[0]}
                </span>
                {step === 1 ? (
                  <span className="flex items-center gap-1.5 py-2">
                    {[0, 150, 300].map((d) => (
                      <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d / 1000 }} />
                    ))}
                    <span className="ml-1 font-ui text-[9.5px] text-[#3A3A3A]/55">Thinking...</span>
                  </span>
                ) : (
                  <>
                    <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                      className="max-w-[95%] rounded-[16px_16px_16px_4px] border border-black/10 bg-[#faf8f5] px-3 py-2 font-ui text-[10px] leading-relaxed text-[#3A3A3A]">
                      For a hot day, keep it light and loose. A kaftan set in a regular fit lets air move, and from your measurements a regular fit will sit well across your shoulders. These would work:
                    </motion.span>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex flex-col gap-1.5">
                      <span className="font-display text-[11px] font-bold">Recommended for you</span>
                      <div className="flex gap-1.5">
                        {ASK_PICKS.map((p) => (
                          <span key={p.src} className="flex w-[31%] shrink-0 flex-col gap-0.5">
                            <Tile src={p.src} className="aspect-[3/4]" />
                            <span className="truncate font-ui text-[8.5px] font-semibold">{p.name}</span>
                            <span className="truncate font-ui text-[8px] text-[#3A3A3A]/55">{p.store}</span>
                            <span className="font-ui text-[8.5px] font-bold">{p.price}</span>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}

// ─── Save it for later ───────────────────────────────────────────────────

export function WishlistScene() {
  // 0 browsing · 1 saved · 2 wishlist
  const { ref, step } = useStepLoop([1500, 1800, 3000], 2);
  return (
    <div ref={ref}>
      <div role="img" aria-label="Tap the heart to save a piece. It goes to your Wishlist, and what you save shapes what Qlozet shows you."
        className="relative mx-auto w-full max-w-[480px] overflow-hidden rounded-[2rem] border border-brand-darker/10 bg-white p-5 shadow-[0_40px_80px_-40px_rgba(30,16,8,0.35)]">
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.div key="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3">
              <Tile src={P.topFan} className="aspect-[3/4] w-48">
                <motion.span animate={{ scale: step === 1 ? [1, 1.3, 1] : 1 }} transition={{ duration: 0.4 }}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow">
                  <Heart className={`h-4 w-4 ${step === 1 ? "fill-[#b42318] text-[#b42318]" : "text-[#111]"}`} />
                </motion.span>
              </Tile>
              <span className="font-ui text-sm font-medium">Striped fan sleeve set · ₦85,000</span>
              <AnimatePresence>
                {step === 1 && (
                  <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="rounded-xl bg-[#1b1714] px-4 py-2 font-ui text-xs text-white">Saved to wishlist</motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
              <span className="flex items-baseline justify-between">
                <span className="font-display text-lg font-semibold">Wishlist</span>
                <span className="font-ui text-xs text-[#3A3A3A]/60">3 Items</span>
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[P.topFan, P.floral, P.denimJacket].map((src) => (
                  <Tile key={src} src={src} className="aspect-[3/4]">
                    <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white"><Heart className="h-3 w-3 fill-[#b42318] text-[#b42318]" /></span>
                  </Tile>
                ))}
              </div>
              <span className="font-ui text-[11px] text-[#3A3A3A]/65">Sorted by Recently Added</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
