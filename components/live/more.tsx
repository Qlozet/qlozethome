"use client";

// Live illustrations for features the site hadn't shown yet, in the apps'
// own words: measurement profiles for the whole family (shop), deals and
// collections, listing preview and size guides, team roles and several
// stores, and the verified badge (vendor console). Products and stores are
// the site's example stores.

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { BadgeCheck, Check, ChevronDown, Clock, Eye, Plus, Ruler, ShieldCheck, Tag, UserPlus, Video } from "lucide-react";
import { ConsolePanel, PhoneFrame, useStepLoop } from "./kit";

function Photo({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-[#d8cdbf] ${className}`}>
      <Image src={src} alt="" fill className="object-cover object-top" sizes="120px" />
    </span>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`relative h-4 w-7 shrink-0 rounded-full transition-colors duration-300 ${on ? "bg-[#2f7a4b]" : "bg-black/15"}`}>
      <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all duration-300 ${on ? "left-3.5" : "left-0.5"}`} />
    </span>
  );
}

// ─── Measurements for the whole family (shop) ────────────────────────────

const PEOPLE = [
  { name: "Me", how: "Body scan", tag: "Default" },
  { name: "Tunde", how: "Two photos" },
  { name: "Mum", how: "Quick estimate" },
  { name: "Ife, age 7", how: "Typed in" },
];
const FAMILY_ORDER = [
  { src: "/image/himba-set-wine.webp", title: "Fan sleeve wrap set", who: "Mum" },
  { src: "/image/afrathread-teal-kaftan.webp", title: "Teal kaftan set", who: "Tunde" },
  { src: "/image/himba-red-gown.webp", title: "Rose mermaid gown", who: "Me" },
];

export function FamilyScene() {
  // 0 saved people · 1 adding someone · 2 checkout, each outfit for someone
  const { ref, step } = useStepLoop([2400, 1600, 3800], 2);
  return (
    <div ref={ref}>
      <PhoneFrame label="Measurements saved for a whole family: me, Tunde, Mum and Ife. At checkout each made-to-measure outfit says who it is for, and is made to that person's measurements.">
        <div className="flex h-full flex-col gap-3 px-3.5 pb-4 pt-11">
          <AnimatePresence mode="wait">
            {step < 2 ? (
              <motion.div key="people" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -16 }} className="flex flex-col gap-2">
                <span className="font-display text-[15px] font-semibold">My measurements</span>
                <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">One set for each person you dress.</span>
                {PEOPLE.map((p, i) => (
                  <motion.span key={p.name} initial={false} animate={{ opacity: step === 1 && i === 3 ? [0.4, 1] : 1 }}
                    className={`flex items-center gap-2.5 rounded-xl border p-2.5 ${step === 1 && i === 3 ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-light font-display text-[11px] font-bold text-brand-darker">{p.name[0]}</span>
                    <span className="flex flex-1 flex-col">
                      <span className="font-ui text-[11px] font-semibold">{p.name}</span>
                      <span className="font-ui text-[9px] text-[#3A3A3A]/55">{p.how}</span>
                    </span>
                    {p.tag && <span className="rounded-full bg-[#ecf7ef] px-1.5 py-0.5 font-ui text-[8.5px] font-semibold text-[#1f5c36]">{p.tag}</span>}
                  </motion.span>
                ))}
                <span className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-black/20 py-2.5 font-ui text-[10.5px] font-semibold text-brand-darker">
                  <Plus className="h-3.5 w-3.5" /> Add someone
                </span>
              </motion.div>
            ) : (
              <motion.div key="checkout" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-2">
                <span className="font-display text-[15px] font-semibold">Checkout</span>
                <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">Each outfit is made to the measurements of the person it&apos;s for.</span>
                {FAMILY_ORDER.map((o, i) => (
                  <motion.span key={o.title} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.25 }}
                    className="flex items-center gap-2.5 rounded-xl border border-black/10 p-2">
                    <Photo src={o.src} className="h-12 w-10 rounded-lg" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-ui text-[10.5px] font-semibold">{o.title}</span>
                      <span className="font-ui text-[9px] text-[#3A3A3A]/55">Who is this for</span>
                    </span>
                    <span className="rounded-full bg-brand-darker px-2 py-0.5 font-ui text-[9px] font-semibold text-white">{o.who}</span>
                  </motion.span>
                ))}
                <span className="flex items-center gap-1.5 rounded-xl bg-[#ecf7ef] px-3 py-2 font-ui text-[10px] font-semibold text-[#1f5c36]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} /> Everyone&apos;s measurements are ready
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}

// ─── Deals and collections (vendor) ──────────────────────────────────────

const DISCOUNT_TYPES = ["Percentage Off", "Fixed Amount Off", "Store-Wide", "Category Specific"];

export function DealsScene() {
  // 0 the discount · 1 flash deal on · 2 live on the store
  const { ref, step } = useStepLoop([2200, 1800, 3600], 2);
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-[480px] flex-col gap-4">
      <ConsolePanel title="Discount Details"
        label="Creating a discount in the vendor console: 15% off agbada for wedding season, as a flash deal with a countdown. On the store page the pieces show the sale price and the time left.">
        <div className="flex flex-col gap-2.5">
          <span className="flex flex-col gap-0.5 rounded-lg border border-black/10 px-3 py-1.5">
            <span className="font-ui text-[9px] text-[#3A3A3A]/55">Name</span>
            <span className="font-ui text-[11px] font-medium">Wedding season 15% off</span>
          </span>
          <div className="flex flex-wrap gap-1">
            {DISCOUNT_TYPES.map((t, i) => (
              <span key={t} className={`rounded-full px-2 py-0.5 font-ui text-[9.5px] ${i === 0 ? "bg-brand-darker text-white" : "bg-brand-light text-[#3A3A3A]/70"}`}>{t}</span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <span className="flex flex-col gap-0.5 rounded-lg border border-black/10 px-3 py-1.5">
              <span className="font-ui text-[9px] text-[#3A3A3A]/55">Value</span>
              <span className="font-ui text-[11px] font-medium">15%</span>
            </span>
            <span className="flex flex-col gap-0.5 rounded-lg border border-black/10 px-3 py-1.5">
              <span className="font-ui text-[9px] text-[#3A3A3A]/55">Applies to</span>
              <span className="flex items-center justify-between font-ui text-[11px] font-medium">Agbada <ChevronDown className="h-3 w-3 opacity-50" /></span>
            </span>
          </div>
          <span className="flex items-center justify-between border-t border-black/5 pt-2">
            <span className="flex flex-col">
              <span className="font-ui text-[11px] font-semibold">Flash deal</span>
              <span className="font-ui text-[9.5px] text-[#3A3A3A]/55">Shows a countdown on your store</span>
            </span>
            <Toggle on={step >= 1} />
          </span>
        </div>
      </ConsolePanel>
      <AnimatePresence>
        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="ml-auto w-[88%] overflow-hidden rounded-2xl bg-[#071d3f] p-3 text-white shadow-xl">
            <div className="flex items-center justify-between pb-2">
              <span className="font-display text-xs font-semibold">AfraThread</span>
              <span className="flex items-center gap-1 rounded-full bg-[#b42318] px-2 py-0.5 font-ui text-[9px] font-bold"><Clock className="h-3 w-3" /> Ends in 2d 14h</span>
            </div>
            <span className="mb-2 flex gap-1">
              {["Owambe edit", "Agbada", "Kaftans"].map((c, i) => (
                <span key={c} className={`rounded-full px-2 py-0.5 font-ui text-[9px] ${i === 0 ? "bg-white text-[#071d3f]" : "bg-white/15"}`}>{c}</span>
              ))}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[{ src: "/image/afrathread-black-agbada.webp", was: 145000 }, { src: "/image/afrathread-grey-agbada.webp", was: 135000 }].map((p) => (
                <span key={p.src} className="flex flex-col gap-1">
                  <span className="relative">
                    <Photo src={p.src} className="aspect-[4/5] w-full rounded-lg" />
                    <span className="absolute left-1 top-1 flex items-center gap-0.5 rounded-full bg-[#b42318] px-1.5 font-ui text-[8px] font-bold"><Tag className="h-2.5 w-2.5" /> 15% off</span>
                  </span>
                  <span className="flex items-baseline gap-1.5 font-ui text-[10px]">
                    <b>₦{Math.round(p.was * 0.85).toLocaleString("en-NG")}</b>
                    <span className="text-white/55 line-through">₦{p.was.toLocaleString("en-NG")}</span>
                  </span>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Preview a listing, size guides, videos (vendor) ─────────────────────

export function PreviewScene() {
  // 0 the listing, under review · 1 Preview opens the shop page · 2 size guide
  const { ref, step } = useStepLoop([2000, 2400, 3200], 2);
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-[480px] flex-col gap-4">
      <ConsolePanel title="Products"
        label="A listing under review in the vendor console. Preview opens it on the real shop page and says why shoppers can't see it yet; its size guide shows which sizes it comes in.">
        <div className="flex items-center gap-3">
          <Photo src="/image/himba-set-teal.webp" className="h-14 w-11 rounded-lg" />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate font-ui text-xs font-semibold">Fan sleeve wrap set, teal velvet</span>
            <span className="flex items-center gap-1.5">
              <span className="rounded-full bg-[#fdf3e3] px-1.5 py-0.5 font-ui text-[9px] font-semibold text-[#7a4a0c]">Under review</span>
              <span className="flex items-center gap-1 font-ui text-[9px] text-[#3A3A3A]/55"><Video className="h-3 w-3" /> 1 video</span>
            </span>
          </span>
          <span className={`flex items-center gap-1 rounded-full px-3 py-1.5 font-display text-[9px] font-bold uppercase tracking-[0.12em] transition-colors ${step >= 1 ? "bg-brand-darker text-white" : "border border-brand-darker/30 text-brand-darker"}`}>
            <Eye className="h-3 w-3" /> Preview
          </span>
        </div>
      </ConsolePanel>
      <AnimatePresence>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl">
            <span className="flex items-center gap-1.5 bg-[#fdf3e3] px-3 py-2 font-ui text-[10px] text-[#7a4a0c]">
              <Eye className="h-3.5 w-3.5 shrink-0" /> Preview. Shoppers can&apos;t see this yet: it&apos;s waiting for review.
            </span>
            <div className="flex gap-3 p-3">
              <Photo src="/image/himba-set-teal.webp" className="aspect-[4/5] w-28 rounded-xl" />
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="font-display text-[13px] font-semibold">Fan sleeve wrap set</span>
                <span className="font-ui text-[10px] text-[#3A3A3A]/60">House of Himba</span>
                <span className="font-display text-base font-bold">₦85,000</span>
                <span className="flex items-center gap-1 font-ui text-[10px] text-brand-darker underline underline-offset-2"><Ruler className="h-3 w-3" /> Size Guide</span>
                <span className="flex gap-1">
                  {["S", "M", "L", "XL"].map((s) => (
                    <motion.span key={s} initial={false} animate={{ scale: step === 2 && s === "M" ? 1.08 : 1 }}
                      className={`flex h-6 min-w-6 items-center justify-center rounded-full border px-1.5 font-ui text-[10px] ${step === 2 && s === "M" ? "border-brand-darker bg-brand-darker text-white" : "border-black/15"}`}>{s}</motion.span>
                  ))}
                </span>
                {step === 2 && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-ui text-[9.5px] text-[#1f5c36]">Sizes from your size guide</motion.span>
                )}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Your team and your stores (vendor) ──────────────────────────────────

const MEMBERS = [
  { name: "Funmi A.", role: "Owner" },
  { name: "Tolu B.", role: "Operations" },
  { name: "Seyi O.", role: "Tailor" },
];
const ROLES = [
  { name: "Marketing", does: "Manages discounts and collections." },
  { name: "Customer Support", does: "Confirms and fulfils orders." },
];

export function TeamScene() {
  // 0 the team · 1 inviting a marketer · 2 invited, switch store
  const { ref, step } = useStepLoop([2000, 2400, 3200], 2);
  return (
    <div ref={ref}>
      <ConsolePanel title="Team"
        meta={<span className="flex items-center gap-1 rounded-full border border-black/10 px-2 py-0.5 font-ui text-[9.5px]">AfraThread <ChevronDown className="h-3 w-3 opacity-50" /></span>}
        label="The team page in the vendor console: members with roles, inviting a new member as Marketing with a line on what that role can do, and switching between your stores.">
        <div className="flex flex-col gap-2.5">
          {MEMBERS.map((m) => (
            <span key={m.name} className="flex items-center gap-2.5 border-b border-black/5 pb-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light font-display text-[10px] font-bold text-brand-darker">{m.name[0]}</span>
              <span className="flex-1 font-ui text-[11px] font-medium">{m.name}</span>
              <span className="rounded-full bg-brand-light px-2 py-0.5 font-ui text-[9.5px] text-[#3A3A3A]/75">{m.role}</span>
            </span>
          ))}
          <AnimatePresence>
            {step >= 2 && (
              <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex items-center gap-2.5 border-b border-black/5 pb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-light font-display text-[10px] font-bold text-brand-darker">K</span>
                <span className="flex-1 font-ui text-[11px] font-medium">Kemi E.</span>
                <span className="rounded-full bg-[#fdf3e3] px-2 py-0.5 font-ui text-[9.5px] text-[#7a4a0c]">Invited · Marketing</span>
              </motion.span>
            )}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div key="invite" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-2 rounded-xl border border-black/10 p-3">
                <span className="font-ui text-[11px] font-semibold">Invite New Member</span>
                <span className="rounded-lg border border-black/10 px-2.5 py-1.5 font-ui text-[10.5px] text-[#3A3A3A]/80">kemi@afrathread.ng</span>
                <div className="flex flex-col gap-1">
                  {ROLES.map((r, i) => (
                    <span key={r.name} className={`flex flex-col rounded-lg border px-2.5 py-1.5 ${i === 0 ? "border-brand-darker bg-brand-light" : "border-black/10"}`}>
                      <span className="font-ui text-[10.5px] font-semibold">{r.name}</span>
                      <span className="font-ui text-[9.5px] text-[#3A3A3A]/60">{r.does}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : step === 0 ? (
              <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex w-fit items-center gap-1.5 rounded-full bg-brand-button px-3.5 py-2 font-display text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                <UserPlus className="h-3 w-3" /> Invite new member
              </motion.span>
            ) : (
              <motion.div key="stores" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-1.5 rounded-xl bg-brand-light/70 p-3">
                <span className="font-ui text-[10.5px] font-semibold">Switch store</span>
                {[{ n: "AfraThread", l: "/image/afrathread-logo.png", on: true }, { n: "BantuBlue", l: "/image/bantublue-logo.png", on: false }].map((s) => (
                  <span key={s.n} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5">
                    <span className="relative h-5 w-5 overflow-hidden rounded-full"><Image src={s.l} alt="" fill sizes="20px" /></span>
                    <span className="flex-1 font-ui text-[10.5px]">{s.n}</span>
                    {s.on && <Check className="h-3.5 w-3.5 text-[#2f7a4b]" strokeWidth={3} />}
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ConsolePanel>
    </div>
  );
}

// ─── The verified badge (vendor) ─────────────────────────────────────────

const CHECKS = ["Business registration", "Owner's identity"];

export function VerifiedScene() {
  // 0..1 checks pass · 2 verified, badge on the store
  const { ref, step } = useStepLoop([1200, 1300, 3600], 2);
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-[460px] flex-col gap-4">
      <ConsolePanel title="Verification"
        label="Verifying a store: the business registration and owner's identity checks pass one by one through a hosted verification flow, and the store page then shows a verified badge next to the name.">
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-1.5 font-ui text-[10.5px] text-[#3A3A3A]/65"><ShieldCheck className="h-3.5 w-3.5 text-brand-darker" /> Checked through our verification partner</span>
          {CHECKS.map((c, i) => {
            const done = step > i;
            return (
              <span key={c} className="flex items-center justify-between rounded-lg border border-black/10 px-3 py-2">
                <span className="font-ui text-[11px]">{c}</span>
                {done ? (
                  <span className="flex items-center gap-1 font-ui text-[10px] font-semibold text-[#1f5c36]"><Check className="h-3 w-3" strokeWidth={3} /> Passed</span>
                ) : (
                  <span className="font-ui text-[10px] text-[#3A3A3A]/50">Checking…</span>
                )}
              </span>
            );
          })}
        </div>
      </ConsolePanel>
      <AnimatePresence>
        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="ml-auto flex w-[86%] items-center gap-3 overflow-hidden rounded-2xl p-3 shadow-xl" style={{ background: "#ebb7cb", color: "#632438" }}>
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-white"><Image src="/image/houseofhimba-logo.png" alt="" fill sizes="44px" /></span>
            <span className="flex flex-col">
              <span className="flex items-center gap-1 font-display text-sm font-semibold">House of Himba <BadgeCheck className="h-4 w-4" /></span>
              <span className="font-ui text-[10px] opacity-75">Verified store · 4.8 ★ 23 reviews</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
