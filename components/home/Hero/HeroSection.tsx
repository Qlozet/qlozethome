"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type HeroData = typeof import("@/data/home/hero.json");

type HeroSectionProps = {
  data: HeroData;
};

export function HeroSection({ data }: HeroSectionProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Text starts visible (only a small rise), so the first frame, a slow
  // phone and a link preview all show what Qlozet is.
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 16 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 1.2, 
        ease: [0.22, 1, 0.36, 1] as any 
      }
    }
  };

  return (
    <section ref={ref} id={data.id} className="relative h-[90dvh] min-h-[90vh] w-full overflow-hidden bg-black sm:h-[900px]" data-theme="dark">
      {/* Background Layer with Parallax-lite effect */}
      <motion.div 
        style={{ y, opacity }}
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] as any }}
        className="absolute inset-0 lg:left-auto lg:w-[44%]"
      >
        {/* A portrait photo: full-bleed on phones, the right side on wide
            screens. Cropped from the bottom: the clothes matter more than faces. */}
        <Image
          src={data.image.src}
          alt={data.image.alt}
          fill
          className="object-cover object-[60%_80%] brightness-[0.62] lg:object-[50%_88%] lg:brightness-[0.95]"
          priority
          sizes="(min-width: 1024px) 44vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent lg:from-black lg:via-transparent lg:to-transparent" />
      </motion.div>

      {/* Content Layer - Unified Absolute Layout */}
      <div className="absolute inset-0 mx-auto z-10 w-full max-w-[94rem]">
        <div className="flex h-full flex-col justify-center gap-12 px-6 pb-24 pt-20 md:px-10 lg:px-10">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-6">
              <span className="inline-flex h-px w-16 bg-white/40 sm:block hidden" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.5em] text-white/50">
                {data.eyebrow}
              </span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants} 
              className="font-display max-w-5xl text-7xl font-medium leading-[0.9] tracking-tighter text-white sm:text-9xl lg:text-[11rem]"
            >
              {data.title}
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="max-w-xl font-ui text-lg leading-relaxed text-white/70 sm:text-2xl"
            >
              {data.description}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col items-start gap-6 pt-4 sm:flex-row sm:items-center sm:gap-10">
              <Link
                href={data.primaryAction.href}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-12 py-5 text-[10px] font-bold uppercase tracking-[0.4em] text-black shadow-2xl transition-all hover:scale-105 active:scale-[0.98]"
              >
                <span className="relative z-10">{data.primaryAction.label}</span>
                <div className="absolute inset-0 -translate-x-full bg-zinc-100 transition-transform duration-500 group-hover:translate-x-0" />
              </Link>
              {data.secondaryAction && (
                <Link
                  href={data.secondaryAction.href}
                  className="font-ui text-base text-white/70 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white hover:decoration-white"
                >
                  {data.secondaryAction.label}
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Prompt */}
      <div className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2">
        <Link
          href="#why"
          className="flex flex-col items-center gap-4 text-[10px] font-bold uppercase tracking-[0.5em] text-white/40 transition-all hover:text-white"
        >
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-white/50 to-transparent" />
          <span>{data.scrollPrompt.down}</span>
        </Link>
      </div>
    </section>
  );
}


