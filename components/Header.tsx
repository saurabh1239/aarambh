"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";

import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/80 bg-white/90 shadow-[0_10px_35px_rgba(23,32,28,0.07)] backdrop-blur">
      <div className="container-px flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="focus-ring flex min-w-0 items-center gap-3 rounded-lg"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#0a4438,#b88942)] text-base font-semibold text-white shadow-card">
            AR
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-semibold text-ink">
              Aarambh Realty
            </span>
            <span className="block text-xs font-medium text-muted">
              Pune real estate advisory
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-sage-50 hover:text-emerald-800",
                  active
                    ? "bg-emerald-50 text-emerald-800 shadow-sm"
                    : "text-muted"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={siteConfig.phoneHref}
            className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-pearl px-4 py-2 text-sm font-semibold text-ink transition hover:border-emerald-200 hover:bg-white hover:text-emerald-800"
          >
            <Phone size={17} aria-hidden="true" />
            Call
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[linear-gradient(135deg,#0f6b55,#0a4438)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:shadow-card"
          >
            <MessageCircle size={17} aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-line bg-ivory lg:hidden">
          <nav className="container-px grid gap-1 py-4">
            {navItems.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "focus-ring rounded-lg px-3 py-3 text-sm font-semibold",
                    active ? "bg-emerald-50 text-emerald-800" : "text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={siteConfig.phoneHref}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-3 text-sm font-semibold text-ink"
              >
                <Phone size={17} aria-hidden="true" />
                Call
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle size={17} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
