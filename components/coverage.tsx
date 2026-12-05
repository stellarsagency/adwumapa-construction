"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { useQuote } from "@/components/quote-context";

const regions = [
  { name: "Greater Accra", areas: "Accra · Tema · East Legon", projects: 140 },
  { name: "Ashanti", areas: "Kumasi · Obuasi", projects: 52 },
  { name: "Western", areas: "Takoradi · Sekondi", projects: 31 },
  { name: "Central", areas: "Cape Coast · Winneba", projects: 18 },
  { name: "Northern", areas: "Tamale · Yendi", projects: 9 },
];

export function Coverage() {
  const { open } = useQuote();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-16, 10]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section className="relative overflow-hidden bg-cream-100 py-20 sm:py-28" id="coverage">
      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Content */}
          <div>
            <Reveal>
              <span className="eyebrow">Where we build</span>
              <h2 className="heading-lg mt-5 text-ink-950">
                From Accra to Tamale,{" "}
                <span className="italic-gold">one standard</span>
              </h2>
              <p className="body-lg mt-5 max-w-xl">
                Headquartered in Accra with active sites across five regions. Our
                crews, suppliers and project managers are local to each region —
                so quality and timelines stay consistent wherever you build.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-9 divide-y divide-ink-900/10 border-y border-ink-900/10">
                {regions.map((region) => (
                  <li
                    key={region.name}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-white/50"
                  >
                    <div className="flex items-center gap-4">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold-700">
                        <MapPin className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink-950">
                          {region.name}
                        </p>
                        <p className="text-[12px] text-ink-700/55">
                          {region.areas}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700/45">
                      {region.projects} projects
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <Button className="mt-8" onClick={open}>
                Build in your region <ArrowUpRight />
              </Button>
            </Reveal>
          </div>

          {/* 3D card stack */}
          <div ref={ref} className="hidden lg:block">
            <div
              className="relative mx-auto h-[540px] w-full max-w-[520px]"
              style={{ perspective: "1200px" }}
            >
              <motion.div
                style={{ rotateX, rotateY, y: lift, transformStyle: "preserve-3d" }}
                className="relative h-full w-full"
              >
                {/* Back card */}
                <motion.div
                  style={{ translateZ: -70 }}
                  className="absolute right-0 top-2 w-[72%] overflow-hidden rounded-2xl border border-white/50 shadow-card"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/project-home.jpg"
                      alt="Residential project delivered in Cantonments"
                      fill
                      sizes="360px"
                      className="object-cover"
                    />
                  </div>
                </motion.div>

                {/* Middle card */}
                <motion.div
                  style={{ translateZ: 10 }}
                  className="absolute left-0 top-28 w-[74%] overflow-hidden rounded-2xl border border-white/50 shadow-card"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/project-office.jpg"
                      alt="Commercial office project delivered in Accra"
                      fill
                      sizes="380px"
                      className="object-cover"
                    />
                  </div>
                </motion.div>

                {/* Front card */}
                <motion.div
                  style={{ translateZ: 80 }}
                  className="absolute bottom-0 right-0 w-[66%] overflow-hidden rounded-2xl border-4 border-cream-100 shadow-card"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/project-villa.jpg"
                      alt="Luxury villa built in East Legon"
                      fill
                      sizes="340px"
                      className="object-cover"
                    />
                  </div>
                </motion.div>

                {/* Floating chips */}
                <motion.div
                  style={{ translateZ: 120 }}
                  className="absolute -left-2 bottom-16 flex items-center gap-3 rounded-2xl bg-ink-950 px-5 py-4 text-cream shadow-card"
                >
                  <Sparkles className="size-4 text-gold" />
                  <div>
                    <p className="font-display text-lg font-semibold leading-none">
                      250+
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-cream/50">
                      Projects built
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  style={{ translateZ: 100 }}
                  className="absolute -right-2 top-6 rounded-full bg-gold px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-950 shadow-gold"
                >
                  Accra · Ghana
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
