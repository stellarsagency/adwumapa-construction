"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Building2, Hammer, HardHat, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Tilt } from "@/components/tilt";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const icons = {
  home: Home,
  building: Building2,
  hammer: Hammer,
  hardhat: HardHat,
} as const;

export function Services() {
  return (
    <section id="services" className="section relative bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our services"
              title={
                <>
                  Complete construction{" "}
                  <span className="italic-gold">solutions for you</span>
                </>
              }
              description="From concept to completion, we handle every detail with unmatched quality and professionalism."
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Button asChild variant="outline">
              <a href="#contact">
                Explore all services <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <StaggerItem key={service.title} className="h-full">
                <Tilt className="h-full">
                  <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow duration-500 hover:shadow-card">
                  <div className="relative">
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/45 via-transparent to-transparent" />
                    </div>
                    <span
                      className={cn(
                        "absolute -bottom-7 left-5 z-10 grid size-14 place-items-center rounded-full bg-gold text-ink-950 shadow-gold transition-colors group-hover:bg-ink-950 group-hover:text-gold"
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                  </div>
                  <div className="px-5 pb-6 pt-11">
                    <h3 className="font-display text-xl font-semibold text-ink-950">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-700/70">
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      aria-label={`Enquire about ${service.title}`}
                      className="link-arrow mt-5 text-ink-900/60 group-hover:text-gold-700"
                    >
                      Learn more
                      <span className="grid size-7 place-items-center rounded-full border border-current transition-transform group-hover:translate-x-1">
                        <ArrowRight className="size-3.5" />
                      </span>
                    </a>
                  </div>
                </article>
                </Tilt>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
