import type { Metadata } from "next";
import "./globals.css";
import { QuoteProvider } from "@/components/quote-context";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { ScrollProgress } from "@/components/scroll-progress";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL("https://adwumapa.com"),
  title: {
    default: "Adwumapa Construction Limited — Premium Builders in Ghana",
    template: "%s | Adwumapa Construction",
  },
  description: site.description,
  keywords: [
    "construction company Ghana",
    "home builders Accra",
    "commercial construction Kumasi",
    "renovation Ghana",
    "general contractor Accra",
    "Adwumapa Construction",
  ],
  openGraph: {
    title: "Adwumapa Construction Limited — Premium Builders in Ghana",
    description: site.description,
    type: "website",
    locale: "en_GH",
    siteName: site.name,
    images: [{ url: "/images/hero.jpg", width: 2000, height: 1333 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adwumapa Construction Limited",
    description: site.description,
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ScrollProgress />
        <QuoteProvider>
          <SiteHeader />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </QuoteProvider>
      </body>
    </html>
  );
}
