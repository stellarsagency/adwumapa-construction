"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/components/quote-context";
import { Counter } from "@/components/reveal";
import { site, stats } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const { open } = useQuote();
  const sectionRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 46]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/images/hero.jpg"
          alt="Contemporary luxury home at dusk built by Adwumapa Construction"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/55" />

      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-12 pt-32 lg:pt-36">
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]"
        >
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span variants={item} className="eyebrow eyebrow-light">
              Premium construction in Ghana
            </motion.span>

            <motion.h1
              variants={item}
              className="heading-xl mt-6 max-w-3xl text-cream"
            >
              We build landmarks
              <br />
              <span className="italic-gold">that last generations</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/70 sm:text-[16.5px]"
            >
              {site.description}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button size="lg" onClick={open}>
                Get a Free Quote <ArrowUpRight />
              </Button>
              <Button asChild size="lg" variant="outlineLight">
                <a href="#projects">
                  <Play className="fill-current" /> View Our Work
                </a>
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] text-cream/55"
            >
              <span className="flex items-center gap-2">
                <MapPin className="size-3.5 text-gold" />
                {site.regions}
              </span>
              <span className="hidden h-3 w-px bg-white/20 sm:block" />
              <span>Licensed &amp; insured · 12-month workmanship warranty</span>
            </motion.div>
          </motion.div>

          {/* Trust badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden justify-end lg:flex"
          >
            <div className="relative grid size-44 place-items-center rounded-full border border-gold/40 bg-ink-950/40 backdrop-blur-sm">
              <div className="absolute inset-2 rounded-full border border-gold/20" />
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-gold/25" />
              <div className="text-center">
                <p className="font-display text-5xl font-semibold text-gold">
                  12<span className="align-super text-2xl">+</span>
                </p>
                <p className="mt-1 px-6 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-cream/70">
                  Years building
                  <br /> in Ghana
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-10 border-t border-white/15 pt-7"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-semibold text-cream sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-cream/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-24 hidden flex-col items-center gap-3 text-cream/40 lg:flex">
        <span className="text-[9px] font-semibold uppercase tracking-[0.35em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="size-4 animate-bounce" />
      </div>
    </section>
  );
}
