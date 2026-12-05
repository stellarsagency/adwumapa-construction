"use client";

import { ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { process } from "@/lib/data";

export function Process() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-cream sm:py-28" id="process">
      <div className="grain-dark absolute inset-0" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              light
              eyebrow="How we build"
              title={
                <>
                  A clear process,{" "}
                  <span className="italic-gold">from first call to keys</span>
                </>
              }
              description="No surprises. Every stage is planned, documented and signed off with you before we move to the next."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outlineLight">
              <a href="#contact">
                Book a consultation <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <StaggerItem key={step.step} className="relative">
              <div className="relative border-t border-white/15 pt-6">
                <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-gold" />
                <span className="font-display text-5xl font-semibold text-white/15">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-cream">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-cream/60">
                  {step.description}
                </p>
              </div>
              {index < process.length - 1 ? (
                <ArrowRight className="absolute -right-5 top-4 hidden size-4 text-gold/40 lg:block" />
              ) : null}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
