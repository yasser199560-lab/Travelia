"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui";

const NAV_LINKS = [
  { href: "/#destinations", label: "Destinations" },
  { href: "/#explore-by-mood", label: "Explore by Mood" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <Container className="flex h-16 items-center justify-between px-4 sm:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Travelia home">
          <div className="relative h-8 w-32">
            <Image
              src="/travelia-logo.png"
              alt="Travelia"
              fill
              priority
              sizes="176px"
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base text-navy/80 transition-colors hover:text-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/login"
            className="text-base text-navy/80 transition-colors hover:text-teal"
          >
            Login
          </Link>
          <Link
            href="/plan-a-trip"
            className="inline-flex items-center justify-center rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal/90"
          >
            Plan a trip
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-navy transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-navy transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-navy transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t bg-white px-4 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-base text-navy/80 hover:text-teal"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="block py-3 text-base text-navy/80 hover:text-teal"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
          <Link
            href="/plan-a-trip"
            className="mt-2 block rounded-md bg-teal px-4 py-2 text-center text-sm font-medium text-white hover:bg-teal/90"
            onClick={() => setMenuOpen(false)}
          >
            Plan a trip
          </Link>
        </div>
      )}
    </header>
  );
}