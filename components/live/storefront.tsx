"use client";

// Live illustrations for "Instant storefront", in the apps' own words: the
// store page shoppers see (cover, logo, Follow, deals, collections, the
// product grid), the console's Store profile that builds it, the store
// address (shop.qlozet.app/s/<name>) with its link preview, and reviews.
// The example store throughout is BantuBlue.

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Camera, Check, Copy, Menu, Search, Share2, Star } from "lucide-react";
import type { ReactNode } from "react";
import { ConsolePanel, PhoneFrame, useStepLoop } from "./kit";

function Tile({ src, className = "", children }: { src: string; className?: string; children?: ReactNode }) {
  return (
    <span className={`relative block overflow-hidden rounded-xl bg-[#d8cdbf] ${className}`}>
      <Image src={src} alt="" fill className="object-cover object-top" sizes="140px" />
      {children}
    </span>
  );
}

// The example store on this page: BantuBlue, a light blue brand with a dark
// ink wordmark. Light store colours take dark text and a dark check.
const BB = {
  blue: "#95dae2",
  ink: "#373125",
  cover: "/image/bantublue-cover.jpg",
  logo: "/image/bantublue-logo.png",
  wordmark: "/image/bantublue-wordmark.png",
};

const BB_PRODUCTS = [
  { src: "/image/bantublue-denim-jacket.webp", name: "Oversized denim jacket", price: "₦45,000", jacket: true },
  { src: "/image/bantublue-dungarees.webp", name: "Light wash dungarees", price: "₦42,000", jacket: false },
  { src: "/image/bantublue-sherpa-jacket.webp", name: "Sherpa-lined denim jacket", price: "₦52,000", jacket: true },
  { src: "/image/bantublue-denim-shirt.webp", name: "Denim work shirt", price: "₦28,000", jacket: false },
];

// Store colours that suit the brand: its own sky blue, a deep indigo, sand
// and the logo's ink. The console picks sky blue in the scene below.
const ACCENTS = [
  { c: BB.blue, light: true, name: "Sky blue" },
  { c: "#1d3b5c", light: false, name: "Indigo" },
  { c: "#e9dcc8", light: true, name: "Sand" },
  { c: BB.ink, light: false, name: "Ink" },
];

// ─── Hero: the store page ────────────────────────────────────────────────

export function StorefrontScene() {
  // 0 the top of the store · 1 scrolled to products · 2 searching
  const { ref, step } = useStepLoop([2600, 2400, 2800], 0);
  const products = step === 2 ? BB_PRODUCTS.filter((p) => p.jacket) : BB_PRODUCTS;
  return (
    <div ref={ref}>
      <PhoneFrame label="A Qlozet store page for BantuBlue: a cover photo, the store's logo and name, its rating, deals and collections in the store's light blue, then its products with search and filters.">
        <motion.div animate={{ y: step === 0 ? 0 : -168 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="flex min-h-[780px] flex-col" style={{ background: BB.blue }}>
          <div className="relative h-[230px] w-full">
            <Image src={BB.cover} alt="" fill className="object-cover object-[72%_center]" sizes="290px" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 35%, ${BB.blue}d9 72%, ${BB.blue})` }} />
            <span className="absolute left-3 top-10 flex items-center gap-1.5 rounded-full bg-white/90 py-1 pl-1 pr-2">
              <span className="relative h-5 w-5 overflow-hidden rounded-full">
                <Image src={BB.logo} alt="" fill sizes="20px" />
              </span>
              <Menu className="h-3 w-3" />
            </span>
            <span className="absolute right-3 top-10 rounded-full px-2.5 py-1 font-display text-[8px] font-bold tracking-[0.12em] text-white" style={{ background: BB.ink }}>FOLLOW</span>
            <span className="absolute bottom-10 left-0 right-0 flex justify-center">
              <Image src={BB.wordmark} alt="BantuBlue" width={150} height={24} className="h-6 w-auto" />
            </span>
            <span className="absolute bottom-4 left-0 right-0 text-center font-ui text-[10px]" style={{ color: BB.ink }}>4.8 ★ 23 Reviews</span>
          </div>
          <div className="flex flex-col gap-2.5 px-3.5 pb-3 pt-1" style={{ background: BB.blue }}>
            <div className="flex flex-wrap gap-1">
              <span className="rounded-full bg-[#b42318] px-2 py-0.5 font-ui text-[9px] font-semibold text-white">2 Deals</span>
              {["Shop all", "Jackets", "Shirts"].map((c) => (
                <span key={c} className="rounded-full bg-white/50 px-2 py-0.5 font-ui text-[9px]" style={{ color: BB.ink }}>{c}</span>
              ))}
            </div>
          </div>
          {/* Like the shop: the whole store page takes the store colour. */}
          <div className="flex flex-1 flex-col gap-2 px-3.5 pb-4 pt-3" style={{ background: BB.blue, color: BB.ink }}>
            <span className="font-display text-[13px] font-semibold">Products</span>
            <span className={`flex items-center gap-1.5 rounded-full border bg-white/40 px-2.5 py-1.5 font-ui text-[9.5px] transition-colors ${step === 2 ? "border-black/40 text-[#111]" : "border-black/10 text-[#373125]/60"}`}>
              <Search className="h-3 w-3" />{step === 2 ? "jacket" : "Search BantuBlue..."}
            </span>
            <div className="flex gap-1">
              {["Sort by", "On sale", "Price", "In-stock"].map((f) => (
                <span key={f} className="rounded-full border border-black/10 bg-white/30 px-2 py-0.5 font-ui text-[8.5px] text-[#373125]/80">{f}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <AnimatePresence initial={false}>
                {products.map((p) => (
                  <motion.span key={p.src} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-0.5">
                    <Tile src={p.src} className="aspect-[3/4]" />
                    <span className="font-ui text-[9px] font-semibold">{p.price}</span>
                    <span className="font-ui text-[8.5px] text-[#373125]/70">{p.name}</span>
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

// ─── Store profile in the console ────────────────────────────────────────

export function StoreProfileScene() {
  // 0 half done · 1 cover added · 2 colour picked · 3 about filled, complete
  const { ref, step } = useStepLoop([1600, 1500, 1500, 3400], 3);
  const accent = step >= 2 ? ACCENTS[0] : ACCENTS[1];
  const pct = [55, 70, 80, 100][step];
  return (
    <div ref={ref}>
      <ConsolePanel title="Store profile" meta={<span className="font-ui text-[10px] text-[#3A3A3A]/60">What shoppers see</span>}
        label="In the vendor console, Store profile builds your store page: add a cover photo and logo, pick your store colour, and write about the store.">
        <div className="flex flex-col gap-3">
          <div className="relative h-24 overflow-hidden rounded-xl bg-brand-light">
            <AnimatePresence>
              {step >= 1 && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                  <Image src={BB.cover} alt="" fill className="object-cover object-[72%_center]" sizes="420px" />
                  <span className="absolute inset-0 transition-colors duration-500" style={{ background: `linear-gradient(to bottom, transparent 30%, ${accent.c})` }} />
                </motion.span>
              )}
            </AnimatePresence>
            {step === 0 && <span className="absolute inset-0 flex items-center justify-center gap-1.5 font-ui text-[11px] text-[#3A3A3A]/60"><Camera className="h-3.5 w-3.5" /> Add cover photo</span>}
            <span className="absolute bottom-2 left-3 h-11 w-11 overflow-hidden rounded-full border-2 border-white">
              <Image src={BB.logo} alt="BantuBlue logo" fill sizes="44px" />
            </span>
            <span className="absolute bottom-2 right-3 rounded-full bg-white/90 px-2 py-0.5 font-ui text-[9px] font-semibold">View storefront</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/5">
              <motion.span className="block h-full rounded-full bg-[#2f7a4b]" animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }} />
            </span>
            <span className="font-ui text-[10px] font-semibold tabular-nums">Profile {pct}% complete</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-display text-[11px] font-semibold">Storefront look</span>
            <div className="flex items-center gap-2">
              {ACCENTS.map((a) => (
                <span key={a.c} title={a.name} className={`flex h-7 w-7 items-center justify-center rounded-full border border-black/10 transition-shadow ${a === accent ? "ring-2 ring-offset-2 ring-[#111]" : ""}`} style={{ background: a.c }}>
                  {a === accent && <Check className="h-3.5 w-3.5" strokeWidth={3} style={{ color: a.light ? BB.ink : "#fff" }} />}
                  <span className="sr-only">{a.name}</span>
                </span>
              ))}
              <span className="ml-1 font-ui text-[10px] text-[#3A3A3A]/60">{accent.name}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <span className="flex flex-col gap-0.5 rounded-lg border border-black/10 px-2.5 py-1.5">
              <span className="font-ui text-[9px] text-[#3A3A3A]/55">Store name</span>
              <span className="font-ui text-[11px] font-medium">BantuBlue</span>
            </span>
            <span className="flex flex-col gap-0.5 rounded-lg border border-black/10 px-2.5 py-1.5">
              <span className="font-ui text-[9px] text-[#3A3A3A]/55">City, State</span>
              <span className="font-ui text-[11px] font-medium">Lekki, Lagos</span>
            </span>
          </div>
          <span className="flex min-h-[54px] flex-col gap-0.5 rounded-lg border border-black/10 px-2.5 py-1.5">
            <span className="font-ui text-[9px] text-[#3A3A3A]/55">About the store</span>
            <span className="font-ui text-[11px] leading-relaxed">
              {step === 3 ? "Denim jackets, shirts and dungarees, cut to your measurements in Lekki." : <span className="text-[#3A3A3A]/35">Tell shoppers what you make</span>}
            </span>
          </span>
        </div>
      </ConsolePanel>
    </div>
  );
}

// ─── The store address and its link preview ──────────────────────────────

export function StoreLinkScene() {
  // 0 typing · 1 checking · 2 available, saved · 3 shared, preview
  const { ref, step } = useStepLoop([1400, 1000, 1700, 3600], 3);
  const slug = step === 0 ? "bantu" : "bantublue";
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-[460px] flex-col gap-4">
      <ConsolePanel title="Store address"
        label="Choose your store address on Qlozet, copy the link for your bio, WhatsApp and cards, and it shares with a preview of your store.">
        <div className="flex flex-col gap-3">
          <span className="font-ui text-[11px] text-[#3A3A3A]/70">The link to put in your bio, on WhatsApp and on your cards.</span>
          <span className="flex items-center rounded-xl border border-black/10 px-3 py-2.5 font-ui text-xs">
            <span className="text-[#3A3A3A]/55">shop.qlozet.app/s/</span>
            <b className="text-[#111]">{slug}</b>
            {step === 0 && <span className="ml-px h-3.5 w-px animate-pulse bg-[#111]" />}
            <span className="ml-auto pl-2">
              {step === 1 && <span className="font-ui text-[10px] text-[#3A3A3A]/60">Checking…</span>}
              {step >= 2 && <span className="flex items-center gap-1 font-ui text-[10px] font-semibold text-[#1f5c36]"><Check className="h-3 w-3" strokeWidth={3} />Available</span>}
            </span>
          </span>
          <div className="flex gap-2">
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-button py-2 font-display text-[9px] font-bold uppercase tracking-[0.15em] text-white">
              {step >= 3 ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy link</>}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-black/15 px-4 py-2 font-display text-[9px] font-bold uppercase tracking-[0.15em]"><Share2 className="h-3 w-3" /> Share</span>
          </div>
        </div>
      </ConsolePanel>
      <AnimatePresence>
        {step === 3 && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="ml-auto w-[82%] overflow-hidden rounded-2xl rounded-tr-sm bg-[#dcf3d6] p-1.5 shadow-lg">
            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative h-24">
                <Image src={BB.cover} alt="" fill className="object-cover object-[72%_center]" sizes="380px" />
                <span className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 20%, ${BB.blue})` }} />
                <span className="absolute bottom-2 left-3 flex items-center gap-2" style={{ color: BB.ink }}>
                  <span className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white">
                    <Image src={BB.logo} alt="" fill sizes="28px" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-display text-xs font-semibold">BantuBlue</span>
                    <span className="font-ui text-[9px]">Shop on Qlozet · Lekki, Lagos · 24 items</span>
                  </span>
                </span>
              </div>
              <div className="flex flex-col px-3 py-2">
                <span className="font-ui text-[11px] font-semibold">BantuBlue on Qlozet</span>
                <span className="font-ui text-[10px] text-[#3A3A3A]/55">shop.qlozet.app</span>
              </div>
            </div>
            <span className="block px-2 pb-1 pt-1.5 font-ui text-[11px] text-[#1b1714]">New denim jackets are in! shop.qlozet.app/s/bantublue</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Reviews ─────────────────────────────────────────────────────────────

const BARS = [17, 4, 1, 1, 0];

export function ReviewsScene() {
  const { ref, step } = useStepLoop([1600, 3400], 1);
  return (
    <div ref={ref}>
      <PhoneFrame label="Your store's reviews: the average rating, how the stars split, and what buyers wrote about your pieces.">
        <div className="flex h-full flex-col gap-3 px-4 pb-4 pt-11">
          <span className="font-display text-sm font-semibold">Reviews</span>
          <div className="flex items-center gap-4">
            <span className="flex flex-col items-center">
              <span className="font-display text-4xl font-semibold">4.8</span>
              <span className="flex gap-px">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-2.5 w-2.5 fill-[#e0a526] text-[#e0a526]" />)}</span>
              <span className="mt-0.5 font-ui text-[9px] text-[#3A3A3A]/60">23 ratings</span>
            </span>
            <span className="flex flex-1 flex-col gap-1">
              {BARS.map((n, i) => (
                <span key={i} className="flex items-center gap-1.5 font-ui text-[8.5px] text-[#3A3A3A]/60">
                  <span className="w-2">{5 - i}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/5">
                    <motion.span className="block h-full rounded-full bg-[#e0a526]" initial={false}
                      animate={{ width: step >= 1 ? `${(n / 23) * 100}%` : "0%" }} transition={{ duration: 0.8, delay: i * 0.08 }} />
                  </span>
                </span>
              ))}
            </span>
          </div>
          {[
            { who: "Tolu A.", text: "The fit was spot on and it came two days early. The wash is even better in person.", look: BB_PRODUCTS[0].src },
            { who: "Verified buyer", text: "Solid denim, well finished. Ordering another one for my brother.", look: BB_PRODUCTS[1].src },
          ].map((r, i) => (
            <motion.div key={r.who} initial={false} animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 8 }} transition={{ delay: 0.3 + i * 0.2 }}
              className="flex gap-2.5 rounded-xl border border-black/10 p-2.5">
              <Tile src={r.look} className="h-12 w-9 shrink-0 rounded-md" />
              <span className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5">
                  <span className="font-ui text-[10px] font-semibold">{r.who}</span>
                  <span className="flex gap-px">{[0, 1, 2, 3, 4].map((k) => <Star key={k} className="h-2 w-2 fill-[#e0a526] text-[#e0a526]" />)}</span>
                </span>
                <span className="font-ui text-[9.5px] leading-relaxed text-[#3A3A3A]/75">{r.text}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </PhoneFrame>
    </div>
  );
}
