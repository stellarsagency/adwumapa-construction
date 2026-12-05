import * as React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <span className={cn("eyebrow", light && "eyebrow-light")}>{eyebrow}</span>
      <h2
        className={cn(
          "heading-lg mt-5",
          light ? "text-cream" : "text-ink-950"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-[15px] leading-relaxed sm:text-base",
            light ? "text-cream/65" : "text-ink-700/75"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
