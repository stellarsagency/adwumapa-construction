# Adwumapa Construction Limited — Website

Premium, fully responsive marketing site for a Ghanaian construction company.
Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion,
React Hook Form + Zod, Lucide icons and Next/Image.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Structure

```
app/
  layout.tsx          metadata, fonts, providers, header/footer
  page.tsx            section composition
  globals.css         design tokens, utilities, scroll-margin
  icon.svg            favicon
  sitemap.ts robots.ts
components/
  site-header.tsx     utility bar, sticky nav with scrollspy, mobile menu
  scroll-progress.tsx gold reading-progress bar
  hero.tsx            parallax hero + animated stats
  marquee.tsx         scrolling capability strip
  services.tsx        4 service cards with 3D tilt
  tilt.tsx            mouse-tracking 3D perspective wrapper
  about.tsx           parallax image collage, checklist, dark CTA card
  process.tsx         "how we build" 4-step timeline
  projects.tsx        filterable project rail
  coverage.tsx        regions list + 3D card stack (scroll-driven)
  testimonials.tsx    quote slider + why-choose-us
  faq.tsx             animated accordion
  cta.tsx             closing call to action
  footer.tsx          links, contact, newsletter
  quote-context.tsx   modal provider (Get a Free Quote)
  quote-form.tsx      validated enquiry form
  floating-whatsapp.tsx
  ui/                 shadcn-style primitives
lib/
  data.ts             all site content in one place
  utils.ts            cn()
public/images/        photography (Unsplash)
```

## Customising content

Everything the client may want to change lives in `lib/data.ts`:
company name, phone, email, address, navigation, services, projects,
testimonials, stats and process steps.

Brand colours are defined in `tailwind.config.ts`:

- `ink` — near-black backgrounds
- `gold` — primary accent (#C9A227)
- `cream` — warm page background (#F7F3EA)

Typography: **Playfair Display** (headings) + **Inter** (body), loaded from
Google Fonts in `app/layout.tsx`.

## Form handling

`components/quote-form.tsx` validates with Zod and currently simulates a
submission. To go live, replace the `onSubmit` body with a POST to your API
route, CRM webhook, email service (Resend/Formspree) or WhatsApp API.

Recommended: create `app/api/quote/route.ts` that validates the same schema
server-side and sends an email + stores the lead.

## Images

All photography is from Unsplash and stored in `public/images`.
Replace with real project photography before launch; keep the same filenames
and aspect ratios to avoid layout changes.

## Accessibility & performance

- Semantic landmarks and labelled controls
- Visible focus states
- Reduced-motion support in reveal animations
- `next/image` with responsive `sizes`
- Local fonts preconnect; no blocking layout shift

## Deploy

Any Node host works (Vercel, Hostinger VPS, Railway). For Vercel:

```bash
npx vercel
```

For a VPS, `npm run build` then run `npm start` behind Nginx.

## Pre-launch checklist

- [ ] Replace placeholder phone, email and address in `lib/data.ts`
- [ ] Swap stock photos for real project photography
- [ ] Wire the quote form to a real endpoint
- [ ] Add real social links
- [ ] Publish Privacy Policy and Terms pages
- [ ] Verify Lighthouse scores (mobile + desktop)
- [ ] Test on a low-end Android device on 3G
