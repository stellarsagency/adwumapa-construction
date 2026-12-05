"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Headphones,
  Quote,
  ShieldCheck,
  Star,
  Tags,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { testimonials, whyUs } from "@/lib/data";

const icons = {
  shield: ShieldCheck,
  clock: Clock3,
  tag: Tags,
  headset: Headphones,
} as const;

export function Testimonials() {
  const [index, setIndex] = React.useState(0);
  const active = testimonials[index];

  const next = () =>
    setIndex((current) => (current + 1) % testimonials.length);
  const prev = () =>
    setIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-ink-950 py-20 text-cream sm:py-28"
    >
      <div className="grain-dark absolute inset-0" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: heading */}
          <Reveal>
            <span className="eyebrow eyebrow-light">Testimonials</span>
            <h2 className="heading-lg mt-5">
              What our clients say{" "}
              <span className="italic-gold">about us</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cream/60">
              Trusted by homeowners, developers and businesses across Ghana.
              Every project is a relationship we intend to keep.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {testimonials.map((person) => (
                  <span
                    key={person.name}
                    className="grid size-10 place-items-center rounded-full border-2 border-ink-950 bg-ink-700 text-[11px] font-semibold text-gold-300"
                  >
                    {person.initials}
                  </span>
                ))}
              </div>
              <p className="text-[12px] leading-tight text-cream/50">
                <span className="font-semibold text-cream">98%</span> of clients
                <br /> recommend Adwumapa
              </p>
            </div>
            <Button asChild variant="outlineLight" className="mt-8">
              <a href="#contact">
                View more reviews <ArrowRight />
              </a>
            </Button>
          </Reveal>

          {/* Right: quote card */}
          <Reveal delay={0.12}>
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm sm:p-9">
              <Quote className="size-10 text-gold/40" />

              <div className="mt-6 min-h-[190px] sm:min-h-[170px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="flex gap-1 text-gold">
                      {Array.from({ length: active.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 font-display text-[22px] leading-snug text-cream/90 sm:text-2xl">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-gold/15 text-sm font-semibold text-gold">
                    {active.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cream">
                      {active.name}
                    </p>
                    <p className="text-[12px] text-cream/50">{active.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Why choose us */}
        <Reveal delay={0.1} className="mt-16 border-t border-white/10 pt-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.5fr] lg:items-start lg:gap-16">
            <div>
              <span className="eyebrow eyebrow-light">Why choose us</span>
              <h3 className="heading-md mt-4">
                Building a better{" "}
                <span className="italic-gold">tomorrow, together</span>
              </h3>
              <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-cream/55">
                We combine expertise, innovation and dedication to give you the
                best possible outcome on every site.
              </p>
            </div>
            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {whyUs.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <div key={item.title} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-cream">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-cream/50">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
