"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { currentRef } from "@/lib/ref";

export function CustomerWaitlistForm() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Bot checks: a hidden field people leave empty, and how long the form was open.
  const [website, setWebsite] = useState("");
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    
    try {
      const res = await fetch("/api/waitlist/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          website,
          form_ms: Date.now() - shownAt.current,
          ref: currentRef(),
        }),
      });
      
      if (!res.ok) throw new Error("Failed to join waitlist");
      
      setStatus("success");
      setFormData({ name: "", email: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as any,
      },
    },
  };

  return (
    <motion.form
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex w-full flex-col gap-12"
      onSubmit={handleSubmit}
    >
      {/* Bot trap: hidden from people, filled in by bots (backend drops those). */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-10">
        {/* Name */}
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <label htmlFor="name" className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#111111]/40">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Jane Doe"
            className="border-b border-[#111111]/10 bg-transparent py-4 font-ui text-xl outline-none transition-colors focus:border-brand-darker"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={status === "loading" || status === "success"}
          />
        </motion.div>

        {/* Email */}
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <label htmlFor="email" className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#111111]/40">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            placeholder="jane@example.com"
            className="border-b border-[#111111]/10 bg-transparent py-4 font-ui text-xl outline-none transition-colors focus:border-brand-darker"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            disabled={status === "loading" || status === "success"}
          />
        </motion.div>
      </div>

      <motion.button
        variants={itemVariants}
        whileHover={status !== "loading" && status !== "success" ? { scale: 1.02 } : {}}
        whileTap={status !== "loading" && status !== "success" ? { scale: 0.98 } : {}}
        disabled={status === "loading" || status === "success"}
        className="group relative flex h-16 w-full items-center justify-center overflow-hidden rounded-full bg-brand-button text-white disabled:opacity-50"
      >
        <span className="relative z-10 font-display text-sm font-bold uppercase tracking-[0.3em]">
          {status === "loading" ? "Submitting..." : status === "success" ? "Joined!" : "Get Early Access"}
        </span>
        <div className="absolute inset-0 -translate-x-full bg-brand transition-transform duration-500 group-hover:translate-x-0" />
      </motion.button>
      
      {status === "success" && (
        <motion.p variants={itemVariants} className="text-center font-ui text-sm text-green-600">
          Thank you for joining our waitlist! We'll be in touch soon.
        </motion.p>
      )}
      
      {status === "error" && (
        <motion.p variants={itemVariants} className="text-center font-ui text-sm text-red-600">
          {errorMessage}
        </motion.p>
      )}

      <motion.p variants={itemVariants} className="text-center font-ui text-xs text-[#111111]/30">
        By joining, you agree to our privacy policy and will receive exclusive updates.
      </motion.p>
    </motion.form>
  );
}
