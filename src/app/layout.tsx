import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Caveat, Noto_Sans_Devanagari, IBM_Plex_Mono } from "next/font/google";
import { CartProvider } from "@/components/layout/CartProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pharmaco-demo.example.invalid"),
  title: "PharmaCo — Contemporary Independent Pharmacy (Public Demo)",
  description:
    "Public demonstration storefront for PharmaCo, a modern independent pharmacy experience designed for Indian retail pharmacies.",
  openGraph: {
    title: "PharmaCo — Contemporary Independent Pharmacy (Public Demo)",
    description:
      "Public demonstration storefront for independent Indian retail pharmacies (Jaunpur, UP pilot).",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${caveat.variable} ${notoDevanagari.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory focus:shadow-lg"
        >
          Skip to main content
        </a>
        <CartProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
