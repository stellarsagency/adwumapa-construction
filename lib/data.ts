export const site = {
  name: "Adwumapa Construction Limited",
  shortName: "Adwumapa",
  legal: "Adwumapa Construction Limited",
  tagline: "Building Dreams. Creating Value.",
  description:
    "Adwumapa Construction Limited designs, builds and delivers premium residential and commercial projects across Ghana — on time, on budget and to a standard you can see.",
  phone: "+233 20 123 4567",
  phoneHref: "tel:+233201234567",
  whatsapp: "233201234567",
  email: "info@adwumapa.com",
  address: "Plot 12, Airport Residential Area, Accra, Ghana",
  regions: "Accra · Kumasi · Tema · Tamale",
  hours: "Mon – Sat · 7:30am – 6:00pm",
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export const stats = [
  { value: 250, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 12, suffix: "+", label: "Years of Excellence" },
  { value: 4, suffix: "", label: "Regions Covered" },
] as const;

export type Service = {
  title: string;
  description: string;
  image: string;
  icon: "home" | "building" | "hammer" | "hardhat";
};

export const services: Service[] = [
  {
    title: "Residential Construction",
    description:
      "Modern family homes, gated communities and bespoke villas built to last.",
    image: "/images/service-residential.jpg",
    icon: "home",
  },
  {
    title: "Commercial Construction",
    description:
      "Offices, retail spaces and mixed-use developments delivered on schedule.",
    image: "/images/service-commercial.jpg",
    icon: "building",
  },
  {
    title: "Renovation & Remodeling",
    description:
      "Thoughtful upgrades that modernise your space with expert care.",
    image: "/images/service-renovation.jpg",
    icon: "hammer",
  },
  {
    title: "General Contracting",
    description:
      "End-to-end project management, procurement and site supervision.",
    image: "/images/service-contracting.jpg",
    icon: "hardhat",
  },
];

export type Project = {
  title: string;
  location: string;
  category: "Residential" | "Commercial" | "Renovation";
  image: string;
};

export const projects: Project[] = [
  {
    title: "The Ridge Residence",
    location: "East Legon, Accra",
    category: "Residential",
    image: "/images/project-villa.jpg",
  },
  {
    title: "Airport City Apartments",
    location: "Airport City, Accra",
    category: "Residential",
    image: "/images/project-apartment.jpg",
  },
  {
    title: "Adum Business Centre",
    location: "Adum, Kumasi",
    category: "Commercial",
    image: "/images/service-commercial.jpg",
  },
  {
    title: "Cantonments Family Home",
    location: "Cantonments, Accra",
    category: "Residential",
    image: "/images/project-home.jpg",
  },
  {
    title: "Labone Loft Renovation",
    location: "Labone, Accra",
    category: "Renovation",
    image: "/images/interior.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "Adwumapa delivered our gated community three weeks ahead of schedule. The finish quality is exceptional — every detail was handled with care.",
    name: "Kwame Mensah",
    role: "Property Developer, Accra",
    initials: "KM",
    rating: 5,
  },
  {
    quote:
      "From the first consultation to handover, the team was transparent about costs and timelines. Our home is exactly what we dreamed of.",
    name: "Ama Serwaa",
    role: "Homeowner, Tema",
    initials: "AS",
    rating: 5,
  },
  {
    quote:
      "We contracted Adwumapa for our retail complex in Kumasi. Professional site management and zero compromise on safety or quality.",
    name: "Kofi Boateng",
    role: "CEO, Adum Retail Group",
    initials: "KB",
    rating: 5,
  },
];

export const whyUs = [
  {
    title: "Premium Quality",
    description: "Certified materials and rigorous quality checks at every stage.",
    icon: "shield",
  },
  {
    title: "On-Time Delivery",
    description: "Clear milestones and disciplined scheduling, tracked weekly.",
    icon: "clock",
  },
  {
    title: "Competitive Pricing",
    description: "Transparent, itemised quotations with no hidden costs.",
    icon: "tag",
  },
  {
    title: "Dedicated Support",
    description: "A project manager available to you from start to handover.",
    icon: "headset",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We listen to your vision, assess the site and agree on scope, budget and timeline.",
  },
  {
    step: "02",
    title: "Design & Planning",
    description:
      "Architectural drawings, permits and a detailed cost plan — approved before we break ground.",
  },
  {
    step: "03",
    title: "Construction",
    description:
      "Skilled teams, weekly progress reports and strict safety and quality controls.",
  },
  {
    step: "04",
    title: "Handover",
    description:
      "A final walkthrough, documentation and a 12-month workmanship warranty.",
  },
] as const;

export const serviceOptions = [
  "Residential Construction",
  "Commercial Construction",
  "Renovation & Remodeling",
  "General Contracting",
  "Land Survey & Site Preparation",
  "Other",
] as const;
