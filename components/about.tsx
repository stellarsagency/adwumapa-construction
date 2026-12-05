"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, HardHat, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { useQuote } from "@/components/quote-context";
import { site } from "@/lib/data";

const points = [
  "Quality workmanship",
  "On-time delivery",
  "Affordable pricing",
  "Professional team",
];

export function About() {
  const { open } = useQuote();
  const sectionRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mainImageY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const smallImageY = useTransform(scrollYProgress, [0, 1], [-18, 34]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-cream-100 py-20 sm:py-28"
    >
      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Images */}
          <Reveal className="relative">
            <motion.div
              style={{ y: mainImageY }}
              className="relative aspect-[5/6] overflow-hidden rounded-[2rem] shadow-card"
            >
              <Image
                src="/images/about.jpg"
                alt="Modern home constructed by Adwumapa in Accra"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
            </motion.div>

            <div className="absolute -bottom-6 -left-2 rounded-2xl bg-gold px-6 py-5 text-ink-950 shadow-gold sm:left-6">
              <p className="font-display text-4xl font-semibold leading-none">
                12+
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
                Years of excellence
              </p>
            </div>

            <motion.div
              style={{ y: smallImageY }}
              className="absolute -right-4 top-8 hidden w-40 overflow-hidden rounded-2xl border-4 border-cream-100 shadow-card md:block lg:-right-8"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/hardhat.jpg"
                  alt="Adwumapa safety gear on site"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </Reveal>

          {/* Content */}
          <div>
            <Reveal>
              <span className="eyebrow">About Adwumapa</span>
              <h2 className="heading-lg mt-5 text-ink-950">
                A trusted construction partner{" "}
                <span className="italic-gold">in Ghana</span>
              </h2>
              <p className="body-lg mt-5">
                For over a decade, Adwumapa Construction Limited has turned
                ambitious visions into enduring spaces. We combine local
                expertise with international standards to deliver homes,
                workplaces and communities that stand the test of time.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-medium text-ink-900/85"
                  >
                    <CheckCircle2 className="size-[18px] shrink-0 text-gold-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button onClick={open}>
                  Start your project <ArrowUpRight />
                </Button>
                <Button asChild variant="outline">
                  <a href={site.phoneHref}>
                    <Phone /> {site.phone}
                  </a>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center gap-5 rounded-2xl bg-ink-950 p-5 sm:p-6">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <HardHat className="size-7" />
                </span>
                <div className="flex-1">
                  <p className="font-display text-xl font-semibold text-cream">
                    Let&apos;s build something amazing together
                  </p>
                  <p className="mt-1 text-[13px] text-cream/60">
                    Book a free site consultation with our project team.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={open}
                  className="hidden shrink-0 sm:inline-flex"
                >
                  Contact us <ArrowUpRight />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
