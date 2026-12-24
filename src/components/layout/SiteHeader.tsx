"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MapPin, Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";
import { useCart } from "@/components/layout/CartProvider";
import { DEMO_STORE_CONFIG } from "@/data/demoStore";
import { routes } from "@/lib/routes";

const NAV_LINKS = [
  { href: routes.home, label: "Home" },
  { href: routes.medicines, label: "Medicines" },
  { href: routes.categories, label: "Categories" },
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  function isActiveLink(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function handleSearchClick() {
    if (pathname === "/" || pathname === "/medicines") {
      const input = document.getElementById("catalog-search") as HTMLInputElement | null;
      if (input) {
        input.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(() => input.focus(), 250);
        return;
      }
    }
    router.push(routes.medicines);
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b border-hairline transition-[background-color,box-shadow] duration-200 ${
        scrolled ? "bg-ivory/98 shadow-sm" : "bg-ivory/95"
      }`}
    >
      <AnnouncementTicker />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Wordmark + Location */}
          <div className="flex items-center gap-5 min-w-0">
            <Link
              href={routes.home}
              className="flex items-center gap-2.5 text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded-sm"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="28" height="28" rx="6" fill="#174C3C" />
                <path
                  d="M14 6.5V21.5M6.5 14H21.5"
                  stroke="#F7F5EF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="20.5" cy="7.5" r="2" fill="#D49A48" />
              </svg>
              <span className="text-xl font-bold tracking-tight text-forest">
                PharmaCo
              </span>
            </Link>

            <span className="hidden xl:inline-flex items-center gap-1.5 border-l border-hairline pl-4 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-forest shrink-0" aria-hidden="true" />
              <span className="truncate">{DEMO_STORE_CONFIG.cityLabel}</span>
            </span>
          </div>

          {/* Desktop Navigation (lg+ to prevent 768px tablet crowding) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`editorial-link text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded-sm ${
                    active
                      ? "text-forest font-semibold underline decoration-amber-soft decoration-2 underline-offset-6"
                      : "text-charcoal hover:text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleSearchClick}
              aria-label="Search medicines"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 text-sm text-charcoal hover:border-forest transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <Search className="h-4 w-4 text-forest" aria-hidden="true" />
              <span className="hidden sm:inline text-muted">Search</span>
            </button>

            <Link
              href={routes.uploadPrescription}
              className="hidden sm:inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-forest hover:bg-stone/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Upload Rx
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open demo inquiry list, ${cartCount} items`}
              className="relative inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 text-sm font-medium text-ivory hover:bg-forest-hover transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">List</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-soft px-1.5 text-xs font-semibold text-charcoal tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-charcoal hover:bg-stone/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-hairline bg-ivory px-4 py-4 space-y-3">
          <div className="flex items-center gap-1.5 text-xs text-muted pb-2 border-b border-hairline">
            <MapPin className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            <span>{DEMO_STORE_CONFIG.cityLabel}</span>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 text-base font-medium ${
                    active ? "text-forest font-semibold" : "text-charcoal hover:text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={routes.uploadPrescription}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-base font-medium text-forest"
            >
              Upload Prescription (Demo)
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
