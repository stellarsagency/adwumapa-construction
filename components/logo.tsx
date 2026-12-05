import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const primary = variant === "light" ? "#F7F3EA" : "#0A0A0B";
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="size-10 shrink-0"
        fill="none"
      >
        <path
          d="M7 41V21.5L17 11l9.5 9.5V41"
          stroke="#C9A227"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M26.5 41V26.5L32 21l9 9v11"
          stroke="#C9A227"
          strokeWidth="2.2"
          strokeLinejoin="round"
          opacity=".65"
        />
        <path d="M4 41h40" stroke="#C9A227" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="15" y="30" width="6" height="11" fill="#C9A227" opacity=".9" />
        <rect x="11.5" y="22" width="4" height="5" fill="#C9A227" />
        <rect x="19" y="22" width="4" height="5" fill="#C9A227" opacity=".7" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[22px] font-semibold tracking-[0.02em]"
          style={{ color: primary }}
        >
          Adwumapa
        </span>
        <span
          className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.34em]"
          style={{ color: "#C9A227" }}
        >
          Construction Ltd
        </span>
      </span>
    </span>
  );
}
