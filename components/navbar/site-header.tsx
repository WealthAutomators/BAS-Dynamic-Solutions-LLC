"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { company } from "@/data/company";
import { navigationLinks, topStripLinks } from "@/data/navigation";
import { systemRail } from "@/data/homepage";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/navbar/search-bar";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "sticky top-0 z-50 transition-shadow duration-300",
        scrolled ? "shadow-md shadow-secondary/10" : ""
      )}
    >
      {/* Top strip */}
      <div className="bg-secondary text-white">
        <Container
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-7" : "h-8"
          )}
        >
          <Link href="/" className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/90">
            BAS Dynamic Solutions
          </Link>
          <div className="flex items-center gap-4">
            {topStripLinks.map((link, i) => (
              <span key={link.href} className="flex items-center gap-4">
                {i > 0 && <span className="hidden text-white/25 sm:inline">|</span>}
                <Link
                  href={link.href}
                  className="text-[11px] font-medium tracking-wide text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </div>
        </Container>
      </div>

      {/* Main nav */}
      <header className="border-b border-border bg-white">
        <Container>
          <div
            className={cn(
              "flex items-center gap-4 transition-all duration-300",
              scrolled ? "h-12" : "h-14 lg:h-16"
            )}
          >
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={220}
                height={44}
                priority
                className={cn(
                  "w-auto transition-all duration-300",
                  scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10 lg:h-11"
                )}
              />
            </Link>

            <nav className="hidden flex-1 justify-center lg:flex">
              <ul className="flex items-center gap-0.5">
                {navigationLinks.map((link) => (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className="rounded-[8px] px-3 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-primary"
                    >
                      {link.label}
                    </Link>
                    {link.children && activeDropdown === link.label && (
                      <div className="absolute left-0 top-full z-50 mt-1 min-w-[220px] rounded-[10px] border border-border bg-white py-1.5 shadow-lg">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="hidden h-9 w-9 lg:inline-flex"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 lg:hidden"
                onClick={() => {
                  setSearchOpen(true);
                  setMobileOpen(false);
                }}
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative hidden h-9 w-9 sm:inline-flex">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 lg:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </Button>
            </div>
          </div>
        </Container>

        {searchOpen && (
          <div className="border-t border-border bg-white">
            <SearchBar onClose={() => setSearchOpen(false)} autofocus />
          </div>
        )}

        {mobileOpen && (
          <div className="border-t border-border bg-white lg:hidden">
            <Container className="py-3">
              <ul className="space-y-0.5">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-[8px] px-3 py-2 text-sm font-medium hover:bg-muted"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-border pl-3">
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-[8px] px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-primary"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li>
                  <Link
                    href="/wishlist"
                    className="block rounded-[8px] px-3 py-2 text-sm font-medium hover:bg-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    Wishlist
                  </Link>
                </li>
              </ul>
            </Container>
          </div>
        )}
      </header>

      {/* System rail */}
      <div className="border-b border-border bg-[#F8FAFC]">
        <Container>
          <div className="-mx-1 flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {systemRail.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="shrink-0 rounded-[6px] px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:bg-white hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
