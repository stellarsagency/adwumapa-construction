"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { serviceOptions, site } from "@/lib/data";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(9, "Enter a valid phone number")
    .regex(/^[+\d][\d\s()-]{7,}$/, "Enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().optional(),
  message: z
    .string()
    .min(10, "Tell us a little more about the project")
    .max(900, "Please keep it under 900 characters"),
});

type FormValues = z.infer<typeof schema>;

export function QuoteForm() {
  const [sent, setSent] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    // Demo submission: replace with your API endpoint or email service.
    await new Promise((resolve) => setTimeout(resolve, 900));
    // eslint-disable-next-line no-console
    console.log("Quote request", values);
    setSent(true);
    reset();
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold/15 text-gold-600">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="font-display text-2xl font-semibold text-ink-950">
          Request received
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-ink-700/70">
          Thank you. A member of our team will contact you within one business
          day with the next steps.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="outline" size="sm">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> Chat on WhatsApp
            </a>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setSent(false)}>
            Send another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Kwame Mensah" {...register("name")} />
          {errors.name ? (
            <p className="text-xs text-red-600">{errors.name.message}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            placeholder="+233 20 123 4567"
            inputMode="tel"
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@company.com"
          {...register("email")}
        />
        {errors.email ? (
          <p className="text-xs text-red-600">{errors.email.message}</p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="service">Service</Label>
          <Select id="service" {...register("service")} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          {errors.service ? (
            <p className="text-xs text-red-600">{errors.service.message}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="budget">Budget (optional)</Label>
          <Select id="budget" {...register("budget")} defaultValue="">
            <option value="">Not sure yet</option>
            <option value="Under GHS 100,000">Under GHS 100,000</option>
            <option value="GHS 100,000 – 500,000">
              GHS 100,000 – 500,000
            </option>
            <option value="GHS 500,000 – 1,000,000">
              GHS 500,000 – 1,000,000
            </option>
            <option value="Over GHS 1,000,000">Over GHS 1,000,000</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Project details</Label>
        <Textarea
          id="message"
          placeholder="Location, size, timeline and anything else we should know…"
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-xs text-red-600">{errors.message.message}</p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-1">
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send request <ArrowRight />
          </>
        )}
      </Button>
      <p className="text-center text-[11px] leading-relaxed text-ink-700/50">
        By submitting, you agree to be contacted about your enquiry. We never
        share your details.
      </p>
    </form>
  );
}
