"use client";

import * as React from "react";
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { nav, services, site } from "@/lib/data";

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
} as const;

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "error" | "done">("idle");

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink-950 text-cream">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.7fr_0.9fr_1.15fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-cream/55">
              {site.tagline} Premium residential and commercial construction
              across Ghana, delivered with integrity and precision.
            </p>
            <div className="mt-6 flex items-center gap-3">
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
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-cream/65 transition-all hover:border-gold hover:text-gold"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Quick links
            </h3>
            <ul className="mt-5 space-y-3 text-[13.5px] text-cream/65">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-gold-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-gold-300">
                  Request a quote
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Our services
            </h3>
            <ul className="mt-5 space-y-3 text-[13.5px] text-cream/65">
              {services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-gold-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Contact info
            </h3>
            <ul className="mt-5 space-y-3 text-[13.5px] text-cream/65">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-gold-300"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-gold-300"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                {site.address}
              </li>
            </ul>

            <form onSubmit={subscribe} className="mt-6">
              <label
                htmlFor="newsletter"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/50"
              >
                Subscribe to our newsletter
              </label>
              <div className="mt-3 flex gap-2">
                <Input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Your email address"
                  className="h-11 border-white/15 bg-white/5 text-cream placeholder:text-cream/35"
                />
                <Button type="submit" size="icon" aria-label="Subscribe">
                  <ArrowRight />
                </Button>
              </div>
              {status === "error" ? (
                <p className="mt-2 text-[11px] text-red-400">
                  Please enter a valid email address.
                </p>
              ) : null}
              {status === "done" ? (
                <p className="mt-2 text-[11px] text-gold-300">
                  Thank you — you&apos;re subscribed.
                </p>
              ) : null}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legal}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#" className="transition-colors hover:text-gold-300">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gold-300">
              Terms of Service
            </a>
            <a href="#home" className="transition-colors hover:text-gold-300">
              Sitemap
            </a>
            <span className="text-cream/35">Made with pride in Ghana</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
