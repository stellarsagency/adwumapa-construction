import { MessageCircle } from "lucide-react";
import { site } from "@/lib/data";

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
        "Hello Adwumapa, I'd like to discuss a construction project."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Adwumapa on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-gold text-ink-950 shadow-gold transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/40" />
      <MessageCircle className="size-6" />
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-ink-950 px-4 py-2 text-[12px] font-medium text-cream opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
