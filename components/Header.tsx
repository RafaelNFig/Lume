"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { Icon } from "./Icon";

const drawerLinks = [
  { href: "/catalogo", label: "New Arrivals", icon: "flare" },
  { href: "/catalogo", label: "Collections", icon: "auto_awesome" },
  { href: "/", label: "Boutique", icon: "storefront" },
  { href: "/sacola", label: "Sacola", icon: "shopping_bag" },
];

export function Header() {
  const { count, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md ${scrolled ? "shadow-md" : "shadow-sm"}`}
      >
        <nav className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 w-full max-w-container-max mx-auto">
          <div className="flex items-center gap-4">
            <button
              aria-label="Menu"
              className="hover:opacity-70 transition-opacity"
              onClick={() => setDrawerOpen(true)}
            >
              <Icon name="menu" className="text-primary" />
            </button>
            <div className="hidden md:flex gap-base">
              <Link
                className="text-on-surface-variant font-body text-label-md hover:text-primary transition-colors uppercase tracking-widest font-semibold"
                href="/catalogo"
              >
                New Arrivals
              </Link>
              <Link
                className="text-on-surface-variant font-body text-label-md hover:text-primary transition-colors uppercase tracking-widest font-semibold"
                href="/catalogo"
              >
                Collections
              </Link>
            </div>
          </div>
          <Link className="font-display text-headline-sm md:text-headline-md tracking-widest text-primary" href="/">
            LUME
          </Link>
          <div className="flex items-center gap-4">
            <button aria-label="Buscar" className="hidden md:block hover:opacity-70 transition-opacity">
              <Icon name="search" className="text-primary" />
            </button>
            <Link aria-label="Sacola de compras" className="hover:opacity-70 transition-opacity relative" href="/sacola">
              <Icon name="shopping_bag" className="text-primary" />
              {hydrated && count > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-on-secondary text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </nav>
      </header>

      {/* Drawer de navegação */}
      <div className={`fixed inset-0 z-[60] ${drawerOpen ? "" : "invisible pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-primary/20 backdrop-blur-sm transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-surface-container-lowest shadow-2xl transition-transform duration-300 flex flex-col p-md ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex justify-between items-center mb-xl">
            <span className="font-display text-headline-md tracking-widest text-primary">LUME</span>
            <button
              aria-label="Fechar menu"
              className="hover:rotate-90 transition-transform duration-300"
              onClick={() => setDrawerOpen(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <nav className="flex flex-col gap-base">
            {drawerLinks.map((link) => (
              <Link
                key={link.label}
                className={`flex items-center gap-md p-base rounded-lg font-body text-title-lg transition-all duration-300 ${
                  pathname === link.href
                    ? "text-primary bg-secondary-fixed/30"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
                href={link.href}
              >
                <Icon name={link.icon} /> {link.label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
