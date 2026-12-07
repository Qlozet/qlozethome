"use client";

// Live illustrations for "Fabrics", in the shop's own words: buying by the
// piece or by the yard (stock counted in yards, 0.5 yd steps, minimum cut),
// Use Fabric, reserving fabric for an event (aso ebi), the studio's fabric picker, and the "Fabric to your tailor"
// delivery leg at checkout. Fabrics come from Mojacloth, the example fabric
// store; the tailors are AfraThread and House of Himba.

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { CalendarDays, Check, Copy, Minus, Plus, Search, Sparkles, Truck, Users } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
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

function Swatch({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-xl bg-brand-light ${className}`}>
      <Image src={src} alt="" fill className="object-cover" sizes="160px" />
    </span>
  );
}

const ngn = (n: number) => `₦${n.toLocaleString("en-NG")}`;

function Stepper({ label, sub, value, minus, plus }: { label: string; sub: string; value: string; minus: string; plus: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-black/10 px-3 py-2.5">
      <span className="flex flex-col">
        <span className="font-ui text-xs font-semibold">{label}</span>
        <span className="font-ui text-[10px] text-[#3A3A3A]/60">{sub}</span>
      </span>
      <span className="flex items-center gap-2">
        <span aria-label={minus} className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15"><Minus className="h-3 w-3" /></span>
        <span className="min-w-[64px] text-center font-display text-xs font-semibold tabular-nums">{value}</span>
        <span aria-label={plus} className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-darker text-white"><Plus className="h-3 w-3" /></span>
      </span>
    </div>
  );
}

// ─── Hero: a fabric sold by the piece and by the yard ────────────────────

export function FabricProductScene() {
  // 0 one piece · 1 two pieces · 2 by the yard · 3 more yards
  const { ref, step } = useStepLoop([1800, 1800, 1800, 2600], 1);
  const byYard = step >= 2;
  const pieces = step === 0 ? 1 : 2;
  const yards = step === 3 ? 4.5 : 3;
  const price = byYard ? yards * 5500 : pieces * 30000;
  return (
    <div ref={ref}>
      <Card title="Ankara wax print · Mojacloth"
        label="A fabric product page: buy it as full 6-yard pieces or by the yard, with the price worked out as you change the amount.">
        {/* Phones: swatch and colours in a row on top, controls full width
            below. From sm up: swatch column beside the controls. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
          <div className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
            <Swatch src="/image/mojacloth-ankara.webp" className="aspect-square w-20 shrink-0 sm:aspect-[3/4] sm:w-auto" />
            <span className="flex flex-col gap-2">
              <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">Colours in this print</span>
              <span className="flex gap-1">
                {["#c2410c", "#1e3a8a", "#ca8a04", "#14532d"].map((c) => <span key={c} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c }} />)}
              </span>
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-2.5">
            <span className="flex flex-col">
              <span className="font-display text-xl font-bold tabular-nums">{ngn(price)}</span>
              <span className="font-ui text-[10px] text-[#3A3A3A]/60">
                {byYard ? `for ${yards} yd · ₦5,500/yd` : `for ${pieces} piece${pieces > 1 ? "s" : ""} (${pieces * 6} yd) · ₦30,000 per piece`}
              </span>
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <span className={`flex flex-col rounded-xl border p-2 transition-colors duration-300 ${!byYard ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
                <span className="font-ui text-[10.5px] font-semibold">Full piece (6 yd)</span>
                <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">₦30,000 each</span>
              </span>
              <span className={`flex flex-col rounded-xl border p-2 transition-colors duration-300 ${byYard ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
                <span className="font-ui text-[10.5px] font-semibold">By the yard</span>
                <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">₦5,500/yd</span>
              </span>
            </div>
            <AnimatePresence mode="wait">
              {byYard ? (
                <motion.div key="yd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-1">
                  <Stepper label="Yards" sub="₦5,500/yd" value={`${yards} yd`} minus="Fewer yards" plus="More yards" />
                  <span className="font-ui text-[9.5px] text-[#3A3A3A]/55">Minimum cut: 2 yd · only 18 yd left</span>
                </motion.div>
              ) : (
                <motion.div key="pc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-1">
                  <Stepper label="Pieces" sub="6 yd each · ₦30,000" value={`${pieces} · ${pieces * 6} yd`} minus="Fewer pieces" plus="More pieces" />
                  <span className="font-ui text-[9.5px] text-[#3A3A3A]/55">Sold in whole pieces · only 3 left</span>
                </motion.div>
              )}
            </AnimatePresence>
            <span className="rounded-full bg-brand-button py-2.5 text-center font-display text-[9.5px] font-bold uppercase tracking-[0.15em] text-white">Add to Cart</span>
            <div className="grid grid-cols-2 gap-1.5">
              <span className="rounded-full border border-brand-darker/25 py-2 text-center font-display text-[8.5px] font-bold uppercase tracking-[0.1em] text-brand-darker">Use Fabric</span>
              <span className="rounded-full border border-brand-darker/25 py-2 text-center font-display text-[8.5px] font-bold uppercase tracking-[0.1em] text-brand-darker">Reserve for Event</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Use Fabric ──────────────────────────────────────────────────────────

export function UseFabricScene() {
  // 0 choose what for · 1 Custom Clothing · 2 pick the item · 3 applied
  const { ref, step } = useStepLoop([1700, 1300, 1700, 3000], 3);
  return (
    <div ref={ref}>
      <Card title="Use Fabric"
        label="Using a fabric you found: apply it to one of your studio designs, or to a customizable outfit from your wishlist. The outfit then shows it as its applied fabric.">
        <AnimatePresence mode="wait">
          {step < 2 ? (
            <motion.div key="what" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-3">
              <span className="flex items-center gap-3">
                <Swatch src="/image/mojacloth-ankara.webp" className="h-12 w-12" />
                <span className="flex flex-col"><span className="font-ui text-[10px] text-[#3A3A3A]/55">Selected fabric</span><span className="font-ui text-xs font-semibold">Ankara wax print · Mojacloth</span></span>
              </span>
              <span className="font-ui text-xs">What would you like to use your fabric for?</span>
              {[["Bespoke", "Apply to one of your studio designs"], ["Custom Clothing", "Apply to a customizable outfit from your wishlist"]].map(([t, d], i) => (
                <span key={t} className={`flex flex-col rounded-xl border p-3 transition-colors duration-300 ${step === 1 && i === 1 ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
                  <span className="font-ui text-xs font-semibold">{t}</span>
                  <span className="font-ui text-[10.5px] text-[#3A3A3A]/65">{d}</span>
                </span>
              ))}
            </motion.div>
          ) : step === 2 ? (
            <motion.div key="pick" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
              <span className="font-ui text-xs">Select an item to customize with this fabric</span>
              <div className="grid grid-cols-3 gap-2">
                {["/image/afrathread-teal-kaftan.webp", "/image/himba-set-chocolate.webp", "/image/afrathread-striped-kaftan.webp"].map((s, i) => (
                  <span key={s} className={`rounded-xl p-0.5 ring-2 ${i === 0 ? "ring-brand-darker" : "ring-transparent"}`}><Swatch src={s} className="aspect-[3/4]" /></span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="applied" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
              <span className="font-ui text-xs font-semibold">Teal kaftan set · AfraThread</span>
              <div className="flex flex-col gap-2 rounded-xl bg-brand-light p-3">
                <span className="font-display text-xs font-semibold">Applied fabric</span>
                <span className="flex items-center gap-2.5">
                  <Swatch src="/image/mojacloth-ankara.webp" className="h-10 w-10" />
                  <span className="flex flex-1 flex-col"><span className="font-ui text-xs font-medium">Ankara wax print</span><span className="font-ui text-[10px] text-[#3A3A3A]/60">From Mojacloth · Yards: 4</span></span>
                  <Check className="h-4 w-4 text-[#2f7a4b]" strokeWidth={3} />
                </span>
                <span className="font-ui text-[10px] text-[#3A3A3A]/65">Your chosen fabric replaces this piece&apos;s own colourways.</span>
              </div>
              <span className="font-ui text-[10.5px] text-brand-darker underline underline-offset-2">Use the vendor&apos;s fabric instead</span>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}

// ─── The studio's fabric picker ──────────────────────────────────────────

const LIBRARY = [
  { src: "/image/mojacloth-ankara.webp", name: "Ankara wax print", meta: "cotton · wax print · from Mojacloth", colour: "Orange" },
  { src: "/image/mojacloth-velvet.webp", name: "Teal velvet", meta: "velvet · plain · from Mojacloth", colour: "Blue" },
  { src: "/image/mojacloth-aso-oke.webp", name: "Striped aso-oke", meta: "cotton · woven stripe · from Mojacloth", colour: "Brown" },
  { src: "/image/mojacloth-floral-print.webp", name: "Floral print", meta: "cotton · print · from Mojacloth", colour: "Teal" },
];

export function StudioFabricScene() {
  // 0 all · 1 typing "velvet" · 2 filtered
  const { ref, step } = useStepLoop([1800, 1600, 3000], 2);
  const q = "velvet";
  const [chars, setChars] = useState(step >= 1 ? q.length : 0);
  useEffect(() => {
    if (step === 0) return setChars(0);
    if (step === 2) return setChars(q.length);
    setChars(0);
    const id = setInterval(() => setChars((c) => Math.min(c + 1, q.length)), 160);
    return () => clearInterval(id);
  }, [step]);
  const list = step === 2 ? LIBRARY.filter((f) => f.meta.includes(q)) : LIBRARY;
  return (
    <div ref={ref}>
      <Card title="Studio · Fabric"
        label="Choosing a fabric in the bespoke studio: search by name, material, pattern or colour across fabrics from every vendor, or let the tailor choose.">
        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-2 rounded-full border border-black/10 px-3 py-2 font-ui text-xs">
            <Search className="h-3.5 w-3.5 text-[#3A3A3A]/50" />
            {chars ? <span>{q.slice(0, chars)}</span> : <span className="text-[#3A3A3A]/45">Search lace, silk, ankara, blue…</span>}
          </span>
          <span className="flex flex-wrap gap-1">
            {["All", "Orange", "Blue", "Brown", "Teal"].map((c, i) => (
              <span key={c} className={`rounded-full px-2 py-0.5 font-ui text-[10px] ${i === 0 ? "bg-brand-darker text-white" : "bg-brand-light text-[#3A3A3A]/75"}`}>{c}</span>
            ))}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <AnimatePresence initial={false}>
              {list.map((f) => (
                <motion.span key={f.name} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-1">
                  <Swatch src={f.src} className="aspect-[4/3]" />
                  <span className="font-ui text-[11px] font-semibold">{f.name}</span>
                  <span className="truncate font-ui text-[9.5px] text-[#3A3A3A]/60">{f.meta}</span>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
          <span className="flex items-center gap-1.5 font-ui text-[10.5px] text-[#3A3A3A]/65"><Sparkles className="h-3 w-3" /> Not sure? You can let the tailor choose.</span>
        </div>
      </Card>
    </div>
  );
}

// ─── Reserve for an event (aso ebi) ──────────────────────────────────────
// The shop's Reserve Fabric flow: the organiser holds yards for an event
// and pays a 10% reservation fee, shares a link, and guests claim and pay
// for their own yards. Unclaimed yards go back to stock after the deadline.

const RESERVE_YARDS = 60;
const RESERVE_PRICE = 7500;

export function ReserveScene() {
  // 0 organiser form · 1 reserved, link to share · 2 guests claiming · 3 nearly all claimed
  const { ref, step } = useStepLoop([2600, 2200, 2200, 3000], 3);
  const claimed = [0, 0, 24, 54][step];
  const total = RESERVE_YARDS * RESERVE_PRICE;
  return (
    <div ref={ref}>
      <Card title={step < 2 ? "Reserve Fabric" : "Adebayo Wedding"}
        meta={step >= 2 ? <span className="font-ui text-[10px] text-[#3A3A3A]/60">Organizer · Funmi A.</span> : <span className="font-ui text-[10px] text-[#3A3A3A]/60">Lock fabric for your event guests</span>}
        label="Reserving fabric for a wedding: the organiser holds 60 yards of striped aso-oke and pays a 10% fee, shares a link, and guests claim and pay for their own yards before the deadline.">
        <div className="flex items-center gap-3 pb-3">
          <Swatch src="/image/mojacloth-aso-oke.webp" className="h-12 w-12" />
          <span className="flex flex-col">
            <span className="font-ui text-xs font-semibold">Striped aso-oke</span>
            <span className="font-ui text-[10px] text-[#3A3A3A]/60">Mojacloth · {ngn(RESERVE_PRICE)}/yd</span>
          </span>
        </div>
        <AnimatePresence mode="wait">
          {step === 0 ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -16 }} className="flex flex-col gap-2.5">
              <span className="flex flex-col gap-0.5 rounded-xl border border-black/10 px-3 py-2">
                <span className="font-ui text-[9.5px] text-[#3A3A3A]/55">Event Name</span>
                <span className="font-ui text-xs font-medium">Adebayo Wedding</span>
              </span>
              <Stepper label="Yards to Reserve" sub="Enough for 10 guests at 6 yd" value={`${RESERVE_YARDS} yd`} minus="Fewer yards" plus="More yards" />
              <span className="flex items-center justify-between rounded-xl border border-black/10 px-3 py-2">
                <span className="flex items-center gap-1.5 font-ui text-[10.5px] text-[#3A3A3A]/70"><CalendarDays className="h-3.5 w-3.5" /> Reservation Deadline</span>
                <span className="font-ui text-xs font-medium">14 Feb</span>
              </span>
              <div className="flex flex-col gap-1 rounded-xl bg-brand-light/70 px-3 py-2.5 font-ui text-[11px]">
                <span className="flex justify-between"><span className="text-[#3A3A3A]/65">Total fabric value</span><span className="tabular-nums">{ngn(total)}</span></span>
                <span className="flex justify-between"><span className="text-[#3A3A3A]/65">Reservation fee (10%)</span><span className="tabular-nums">{ngn(total * 0.1)}</span></span>
                <span className="flex justify-between border-t border-black/5 pt-1 font-semibold"><span>You pay now</span><span className="tabular-nums">{ngn(total * 0.1)}</span></span>
              </div>
              <span className="font-ui text-[9.5px] leading-snug text-[#3A3A3A]/55">Guests pay the fabric price when they claim. Unclaimed yards return to stock after the deadline.</span>
            </motion.div>
          ) : step === 1 ? (
            <motion.div key="link" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 py-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ecf7ef]"><Check className="h-5 w-5 text-[#1f5c36]" strokeWidth={3} /></span>
              <span className="font-display text-base font-semibold">Reserved!</span>
              <span className="max-w-[300px] font-ui text-[11px] text-[#3A3A3A]/65">Share the link with your guests. They choose their yards and pay directly.</span>
              <span className="flex w-full items-center gap-2 rounded-xl border border-black/10 px-3 py-2.5 font-ui text-[11px]">
                <Users className="h-3.5 w-3.5 shrink-0 text-brand-darker" />
                <span className="truncate text-[#3A3A3A]/70">shop.qlozet.app/reserve/a81f2c</span>
                <span className="ml-auto flex shrink-0 items-center gap-1 font-semibold text-brand-darker"><Copy className="h-3 w-3" /> Copy</span>
              </span>
            </motion.div>
          ) : (
            <motion.div key="guests" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-2.5">
              <span className="flex items-baseline justify-between font-ui text-[11px]">
                <span><b className="tabular-nums">{claimed}</b> of {RESERVE_YARDS} yards claimed</span>
                <span className="text-[#3A3A3A]/55">{step === 3 ? "1 day left" : "6 days left"}</span>
              </span>
              <span className="h-2 overflow-hidden rounded-full bg-black/5">
                <motion.span className="block h-full rounded-full bg-[#2f7a4b]" initial={false} animate={{ width: `${(claimed / RESERVE_YARDS) * 100}%` }} transition={{ duration: 0.8 }} />
              </span>
              <div className="flex flex-col gap-1.5 rounded-xl border border-black/10 p-3">
                <span className="font-ui text-[10.5px] font-semibold">Claim your yards</span>
                <Stepper label="Yards" sub={`${ngn(RESERVE_PRICE)}/yd`} value="6 yd" minus="Fewer yards" plus="More yards" />
                <span className="flex items-center gap-2 font-ui text-[10.5px] text-[#3A3A3A]/70"><Truck className="h-3.5 w-3.5 text-brand-darker" /> Delivered to me · courier quote at checkout</span>
                <span className="mt-1 rounded-full bg-brand-button py-2.5 text-center font-display text-[9.5px] font-bold uppercase tracking-[0.15em] text-white">Pay {ngn(6 * RESERVE_PRICE)} + delivery</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}

// ─── Fabric to your tailor ───────────────────────────────────────────────

export function FabricDeliveryScene() {
  const { ref, step } = useStepLoop([1600, 3200], 1);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const range = () => {
    if (!ready) return "in 2–3 days";
    const f = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
    const a = f(2), b = f(3);
    return `${a.getDate()} – ${b.getDate()} ${b.toLocaleDateString("en-GB", { month: "short" })}`;
  };
  return (
    <div ref={ref}>
      <Card title="Checkout · Shipping"
        label="At checkout, fabric bought from one vendor for a tailor gets its own delivery leg, Fabric to your tailor, with its own courier and arrival dates.">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 rounded-xl border border-black/10 p-3">
            <span className="flex items-baseline justify-between"><span className="font-display text-xs font-semibold">AfraThread</span><span className="font-ui text-[10px] text-[#3A3A3A]/55">1 item</span></span>
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light"><Truck className="h-4 w-4 text-brand-darker" /></span>
              <span className="flex flex-1 flex-col"><span className="font-ui text-xs font-medium">Swift Courier</span><span className="font-ui text-[10px] text-[#3A3A3A]/60">Delivery to you</span></span>
              <span className="font-display text-sm font-semibold">₦3,500</span>
            </span>
          </div>
          <motion.div initial={false} animate={{ opacity: step === 1 ? 1 : 0.3, y: step === 1 ? 0 : 6 }}
            className="flex flex-col gap-2 rounded-xl border-2 border-brand-darker/70 bg-brand-light/50 p-3">
            <span className="flex flex-col">
              <span className="font-display text-xs font-semibold">Fabric to your tailor</span>
              <span className="font-ui text-[10px] text-[#3A3A3A]/65">Ankara wax print (4 yd) from Mojacloth → AfraThread</span>
            </span>
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white"><Truck className="h-4 w-4 text-brand-darker" /></span>
              <span className="flex flex-1 flex-col">
                <span className="flex items-center gap-1.5 font-ui text-xs font-medium">City Express <span className="rounded-full bg-[#ecf7ef] px-1.5 py-[1px] text-[9px] font-semibold text-[#1f5c36]">Fastest</span></span>
                <span className="font-ui text-[10px] text-[#3A3A3A]/60">Reaches the tailor {range()}</span>
              </span>
              <span className="font-display text-sm font-semibold">₦2,000</span>
            </span>
          </motion.div>
        </div>
      </Card>
    </div>
  );
}
