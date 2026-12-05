"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Youtube,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/components/quote-context";
import { nav, site } from "@/lib/data";
import { cn } from "@/lib/utils";

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
} as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState("#home");
  const { open: openQuote } = useQuote();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        {/* Utility bar */}
        <div
          className={cn(
            "overflow-hidden border-b border-white/10 bg-ink-950 text-cream/65 transition-all duration-300",
            scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          )}
        >
          <div className="container-x flex h-10 items-center justify-between text-[11.5px]">
            <div className="flex items-center gap-5">
              <span className="hidden items-center gap-1.5 sm:flex">
                <MapPin className="size-3.5 text-gold" />
                {site.address}
              </span>
              <a
                href={site.phoneHref}
                className="flex items-center gap-1.5 transition-colors hover:text-gold-300"
              >
                <Phone className="size-3.5 text-gold" />
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="hidden items-center gap-1.5 transition-colors hover:text-gold-300 md:flex"
              >
                <Mail className="size-3.5 text-gold" />
                {site.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              {site.socials.map((social) => {
                const Icon =
                  socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="transition-colors hover:text-gold-300"
                  >
                    <Icon className="size-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div
          className={cn(
            "border-b transition-all duration-300",
            scrolled
              ? "border-white/10 bg-ink-950/95 py-3 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md"
              : "border-transparent bg-gradient-to-b from-ink-950/70 to-transparent py-5"
          )}
        >
          <div className="container-x flex items-center justify-between">
            <a href="#home" aria-label={site.name}>
              <Logo />
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors",
                    active === item.href
                      ? "text-gold-300"
                      : "text-cream/75 hover:text-cream"
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="hidden sm:inline-flex"
                onClick={openQuote}
              >
                Get a Free Quote <ArrowRight />
              </Button>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="grid size-11 place-items-center rounded-full border border-white/20 text-cream lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-ink-950 text-cream"
          >
            <div className="container-x flex h-full flex-col">
              <div className="flex items-center justify-between py-5">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid size-11 place-items-center rounded-full border border-white/20"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-white/10 border-y border-white/10">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                    className="flex items-center justify-between py-4 font-display text-3xl text-cream/90"
                  >
                    {item.label}
                    <ArrowRight className="size-5 text-gold" />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto space-y-5 py-8">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setOpen(false);
                    openQuote();
                  }}
                >
                  Get a Free Quote <ArrowRight />
                </Button>
                <div className="space-y-2 text-sm text-cream/65">
                  <a href={site.phoneHref} className="flex items-center gap-2">
                    <Phone className="size-4 text-gold" /> {site.phone}
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2"
                  >
                    <Mail className="size-4 text-gold" /> {site.email}
                  </a>
                  <p className="flex items-center gap-2">
                    <MapPin className="size-4 text-gold" /> {site.address}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
