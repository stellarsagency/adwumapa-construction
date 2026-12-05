"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/components/quote-context";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Which areas of Ghana do you build in?",
    answer:
      "We are headquartered in Accra and currently build across Greater Accra, Ashanti, Western, Central and Northern regions. If your site is outside these regions, contact us — we evaluate larger projects nationwide.",
  },
  {
    question: "How long does a typical home take to complete?",
    answer:
      "A standard three-bedroom home takes six to nine months from breaking ground, depending on design complexity, site conditions and permitting. We provide a milestone schedule with your contract so you always know what happens next.",
  },
  {
    question: "Do you handle permits and statutory approvals?",
    answer:
      "Yes. We prepare and submit building permit applications, coordinate with the local assembly and manage inspections on your behalf. Statutory fees are billed at cost with receipts provided.",
  },
  {
    question: "Can I supply my own materials or contractor?",
    answer:
      "You can, and we will document exactly what is supplied by you versus us. For quality and warranty reasons we recommend our vetted supply chain, but we work transparently either way.",
  },
  {
    question: "How does payment work?",
    answer:
      "Payments are tied to completed milestones — never to promises. A mobilisation deposit is followed by stage payments for foundation, structure, roofing, finishing and handover, each verified before invoicing.",
  },
  {
    question: "What warranty do you provide?",
    answer:
      "Every project includes a 12-month workmanship warranty covering defects in construction. Structural elements are covered by our engineering partners for the design life of the building.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const { open } = useQuote();

  return (
    <section id="faq" className="bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <span className="eyebrow">Questions</span>
            <h2 className="heading-lg mt-5 text-ink-950">
              Everything you need{" "}
              <span className="italic-gold">to know</span>
            </h2>
            <p className="body-lg mt-5 max-w-sm">
              Straight answers about timelines, permits, payments and quality.
              Still unsure? Talk to a project manager — no obligation.
            </p>
            <Button variant="outline" className="mt-8" onClick={open}>
              Ask us directly
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-t border-ink-900/10">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={faq.question} className="border-b border-ink-900/10">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "font-display text-lg font-semibold transition-colors sm:text-xl",
                          isOpen ? "text-gold-700" : "text-ink-950"
                        )}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full border transition-colors",
                          isOpen
                            ? "border-gold bg-gold text-ink-950"
                            : "border-ink-900/15 text-ink-900/60"
                        )}
                      >
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-[14px] leading-relaxed text-ink-700/70">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
