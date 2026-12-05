"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["All", "Residential", "Commercial", "Renovation"] as const;
type Category = (typeof categories)[number];

export function Projects() {
  const [active, setActive] = React.useState<Category>("All");
  const railRef = React.useRef<HTMLDivElement>(null);

  const filtered: Project[] =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const amount = Math.min(rail.clientWidth * 0.85, 460);
    rail.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  return (
    <section id="projects" className="bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our projects"
              title={
                <>
                  Recent work we&apos;re{" "}
                  <span className="italic-gold whitespace-nowrap">proud of</span>
                </>
              }
              description="A selection of homes, commercial spaces and renovations delivered across Greater Accra, Ashanti and beyond."
            />
          </Reveal>

          <Reveal delay={0.1} className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => scrollRail(-1)}
              className="grid size-12 place-items-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:border-gold hover:text-gold-700"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next projects"
              onClick={() => scrollRail(1)}
              className="grid size-12 place-items-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:border-gold hover:text-gold-700"
            >
              <ArrowRight className="size-5" />
            </button>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-[12.5px] font-semibold tracking-wide transition-all",
                  active === category
                    ? "border-ink-950 bg-ink-950 text-cream"
                    : "border-ink-900/15 bg-transparent text-ink-900/60 hover:border-gold hover:text-gold-700"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Rail */}
        <div
          ref={railRef}
          className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="group relative w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink-950 sm:w-[46%] lg:w-[31.5%]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={`${project.title}, ${project.location}`}
                    fill
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 32vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent opacity-90" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-900">
                    {project.category}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-display text-[22px] font-semibold text-cream">
                      {project.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-[12px] text-cream/60">
                      <MapPin className="size-3.5 text-gold" />
                      {project.location}
                    </p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 text-cream transition-all group-hover:border-gold group-hover:bg-gold group-hover:text-ink-950">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex items-center justify-between border-t border-ink-900/10 pt-6 text-[12.5px] text-ink-700/55">
            <span>{filtered.length} projects shown</span>
            <a
              href="#contact"
              className="link-arrow text-gold-700 hover:text-gold-600"
            >
              Discuss a similar project <ArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
