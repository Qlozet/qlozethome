"use client";

// "Every store looks like its brand": the four example stores side by side,
// each store page in its own cover, logo and colours, gently scrolling
// through its products. They are examples, and the copy says so: Qlozet is
// waitlist-only, so nothing here may read as real brands already selling.

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Menu } from "lucide-react";
import { PhoneFrame } from "./kit";

type Store = {
  name: string;
  bg: string;
  ink: string;
  dark: boolean;
  cover: string;
  logo: string;
  wordmark: { src: string; w: number; h: number; className: string };
  chips: string[];
  /** Where the cover starts and finishes fading into the store colour (%). */
  fade?: [number, number];
  products: { src: string; price: string }[];
};

const STORES: Store[] = [
  {
    name: "House of Himba",
    bg: "#ebb7cb",
    ink: "#632438",
    dark: false,
    cover: "/image/himba-cover.jpg",
    logo: "/image/houseofhimba-logo.png",
    wordmark: { src: "/image/himba-wordmark.png", w: 130, h: 69, className: "h-12 w-auto" },
    chips: ["Gowns", "Sets", "Suits"],
    products: [
      { src: "/image/himba-red-gown.webp", price: "₦185,000" },
      { src: "/image/himba-set-wine.webp", price: "₦85,000" },
      { src: "/image/himba-corset-gown.webp", price: "₦165,000" },
      { src: "/image/himba-plum-suit.webp", price: "₦120,000" },
    ],
  },
  {
    name: "BantuBlue",
    bg: "#95dae2",
    ink: "#373125",
    dark: false,
    cover: "/image/bantublue-cover.jpg",
    logo: "/image/bantublue-logo.png",
    wordmark: { src: "/image/bantublue-wordmark.png", w: 150, h: 24, className: "h-6 w-auto" },
    chips: ["Jackets", "Shirts"],
    products: [
      { src: "/image/bantublue-denim-jacket.webp", price: "₦45,000" },
      { src: "/image/bantublue-dungarees.webp", price: "₦42,000" },
      { src: "/image/bantublue-sherpa-jacket.webp", price: "₦52,000" },
      { src: "/image/bantublue-denim-shirt.webp", price: "₦28,000" },
    ],
  },
  {
    name: "AfraThread",
    bg: "#071d3f",
    ink: "#ffffff",
    dark: true,
    cover: "/image/afrathread-cover.jpg",
    logo: "/image/afrathread-logo.png",
    wordmark: { src: "/image/afrathread-logo-white.png", w: 80, h: 64, className: "h-14 w-auto" },
    chips: ["Agbada", "Kaftans"],
    products: [
      { src: "/image/afrathread-black-agbada.webp", price: "₦145,000" },
      { src: "/image/afrathread-teal-kaftan.webp", price: "₦65,000" },
      { src: "/image/afrathread-grey-agbada.webp", price: "₦135,000" },
      { src: "/image/afrathread-striped-kaftan.webp", price: "₦68,000" },
    ],
  },
  {
    name: "Mojacloth",
    bg: "#f1e4cd",
    ink: "#372e2a",
    dark: false,
    cover: "/image/mojacloth-cover.jpg",
    logo: "/image/mojacloth-logo.png",
    wordmark: { src: "/image/mojacloth-wordmark.png", w: 160, h: 22, className: "h-5 w-auto" },
    chips: ["Ankara", "Aso-oke", "Velvet"],
    // A busy fabric cover: fade to cream early so the gold "MOJA" reads.
    fade: [10, 58],
    products: [
      { src: "/image/mojacloth-ankara.webp", price: "₦9,500 / yd" },
      { src: "/image/mojacloth-aso-oke.webp", price: "₦7,500 / yd" },
      { src: "/image/mojacloth-velvet.webp", price: "₦12,000 / yd" },
      { src: "/image/mojacloth-floral-print.webp", price: "₦8,000 / yd" },
    ],
  },
];

function StorePhone({ store, delay }: { store: Store; delay: number }) {
  const reduce = useReducedMotion();
  const soft = store.dark ? "bg-white/15" : "bg-white/50";
  return (
    <PhoneFrame label={`An example store page: ${store.name}, in its own cover, logo and colours, with its products.`}>
      <motion.div
        className="flex min-h-[760px] flex-col"
        style={{ background: store.bg, color: store.ink }}
        animate={reduce ? undefined : { y: [0, 0, -190, -190, 0] }}
        transition={{ duration: 12, times: [0, 0.3, 0.5, 0.8, 1], repeat: Infinity, ease: "easeInOut", delay }}
      >
        <div className="relative h-[215px] w-full">
          <Image src={store.cover} alt="" fill className="object-cover" sizes="260px" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent ${(store.fade ?? [35, 72])[0]}%, ${store.bg}d9 ${(store.fade ?? [35, 72])[1]}%, ${store.bg})` }} />
          <span className="absolute left-3 top-10 flex items-center gap-1.5 rounded-full bg-white/90 py-1 pl-1 pr-2 text-[#111]">
            <span className="relative h-5 w-5 overflow-hidden rounded-full">
              <Image src={store.logo} alt="" fill sizes="20px" />
            </span>
            <Menu className="h-3 w-3" />
          </span>
          <span className="absolute right-3 top-10 rounded-full px-2.5 py-1 font-display text-[8px] font-bold tracking-[0.12em]"
            style={store.dark ? { background: "#fff", color: store.bg } : { background: store.ink, color: "#fff" }}>
            FOLLOW
          </span>
          <span className="absolute bottom-9 left-0 right-0 flex justify-center">
            <Image src={store.wordmark.src} alt={store.name} width={store.wordmark.w} height={store.wordmark.h} className={store.wordmark.className} />
          </span>
          <span className="absolute bottom-3 left-0 right-0 text-center font-ui text-[9.5px] opacity-85">4.8 ★ Reviews</span>
        </div>
        <div className="flex flex-wrap gap-1 px-3 pb-2.5 pt-1">
          <span className={`rounded-full px-2 py-0.5 font-ui text-[8.5px] font-semibold ${soft}`}>Shop all</span>
          {store.chips.map((c) => (
            <span key={c} className={`rounded-full px-2 py-0.5 font-ui text-[8.5px] ${soft}`}>{c}</span>
          ))}
        </div>
        <div className="flex flex-col gap-2 px-3 pb-4">
          <span className="font-display text-[12px] font-semibold">Products</span>
          <div className="grid grid-cols-2 gap-1.5">
            {store.products.map((p) => (
              <span key={p.src} className="flex flex-col gap-0.5">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-lg bg-[#d8cdbf]">
                  <Image src={p.src} alt="" fill className="object-cover object-top" sizes="120px" />
                </span>
                <span className="font-ui text-[8.5px] font-semibold">{p.price}</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </PhoneFrame>
  );
}

export function StoreRowSection({ copy }: { copy: { badge: string; title: string; description: string } }) {
  // Staggered heights: the middle two stand taller, like a shelf of stores.
  const lift = ["lg:translate-y-10", "", "", "lg:translate-y-10"];
  return (
    <section id="example-stores" className="relative w-full overflow-hidden bg-[#1b1714] py-24 sm:py-32" data-theme="dark">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 text-center"
      >
        <span className="font-display text-[10px] font-bold uppercase tracking-[0.4em] text-white/45">{copy.badge}</span>
        <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">{copy.title}</h2>
        <p className="max-w-xl font-ui text-base leading-relaxed text-white/65 sm:text-lg">{copy.description}</p>
      </motion.div>
      <div className="mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-12 sm:justify-center lg:gap-7 lg:overflow-visible lg:px-10">
        {STORES.map((s, i) => (
          <div key={s.name} className={`w-[230px] shrink-0 snap-center lg:w-[250px] ${lift[i]}`}>
            <StorePhone store={s} delay={i * 1.4} />
          </div>
        ))}
      </div>
    </section>
  );
}
