import { Sparkles } from "lucide-react";

const items = [
  "Residential Construction",
  "Commercial Projects",
  "Renovation & Remodeling",
  "General Contracting",
  "Project Management",
  "Land Survey & Site Prep",
  "Interior Finishing",
  "Structural Engineering",
];

export function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-ink-900/10 bg-cream-100 py-4">
      <div className="mask-fade-x flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.26em] text-ink-900/45"
          >
            {item}
            <Sparkles className="size-3.5 text-gold/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
