"use client";

import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { useQuote } from "@/components/quote-context";
import { site } from "@/lib/data";

export function CallToAction() {
  const { open } = useQuote();

  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32" id="cta">
      <Image
        src="/images/cta.jpg"
        alt="Construction site with tower crane at golden hour"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink-950/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/70 to-ink-950/30" />

      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <Reveal>
            <span className="eyebrow eyebrow-light">Start today</span>
            <h2 className="heading-lg mt-5 max-w-2xl text-cream">
              Ready to start your{" "}
              <span className="italic-gold">next project?</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-cream/65">
              Get in touch with us today for a free consultation and a
              transparent, itemised quote.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={open}>
              Get a Free Quote <ArrowUpRight />
            </Button>
            <Button asChild size="lg" variant="outlineLight">
              <a href={site.phoneHref}>
                <Phone /> Call us now
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
