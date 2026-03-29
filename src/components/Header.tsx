"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/Button";

const navLinks = [
  { label: "First Step to Healing", href: "/first-step-to-healing" },
  { label: "Live Sessions", href: "/free-live-sessions" },
  { label: "Resources", href: "/resources" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-warm-grey/10 bg-cream/95 backdrop-blur-sm">
      {/* Announcement banner */}
      <div className="bg-sage py-2 text-center text-sm font-medium text-white">
        Try Risk Free · Money Back Guarantee
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-xl tracking-wide text-dark-text sm:text-2xl"
        >
          {/* Logo icon */}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-gold text-sm font-bold text-white">G</span>
          <span>GRIEF WORKS</span>
          <span className="text-xs font-normal text-warm-grey">by illume</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-warm-grey transition-colors duration-200 hover:text-dark-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button href="/get-support" size="sm" variant="outline">
            Get support now
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-warm-grey transition-colors hover:text-dark-text md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            /* X icon */
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            /* Hamburger icon */
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-warm-grey/10 bg-cream px-4 pb-6 pt-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block text-base font-medium text-warm-grey transition-colors hover:text-dark-text"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button href="/get-support" size="md" className="w-full">
                Get Support
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
