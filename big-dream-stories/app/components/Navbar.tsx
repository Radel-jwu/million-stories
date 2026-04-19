"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
        style={{
            backgroundColor: scrolled ? "rgba(13, 16, 23, 0.95)" : "transparent",
            borderBottom: scrolled ? "1px solid rgba(201, 168, 76, 0.2)" : "none",
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled ? "backdrop-blur-sm py-3" : "bg-transparent py-6"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
      <Link href="/" className="flex flex-col items-start leading-none gap-0.5">
        <span
          className="font-script gold-text whitespace-nowrap"
          style={{ fontSize: "1.8rem", lineHeight: 1 }}
        >
          Big Dream
        </span>
        <div className="flex items-center gap-2 self-end">
        <span
          className="font-sans gold-text tracking-[0.3em] uppercase"
          style={{ fontSize: "0.55rem", lineHeight: 1 }}
        >
          Stories
        </span>
        <div
          className="h-px w-4"
          style={{ background: "linear-gradient(135deg, #c9a84c, #e0c06a)" }}
        />
        </div>
      </Link>
        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="nav-link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="hidden md:block font-sans text-xs tracking-[0.2em] uppercase
                     border border-gold-400/60 text-gold-400 px-5 py-2.5
                     hover:bg-gold-400 hover:text-navy-950 transition-all duration-300"
        >
          Book Now
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gold-400"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-navy-950/98 backdrop-blur-sm border-t border-gold-400/20">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="font-sans text-xs tracking-[0.2em] uppercase
                           border border-gold-400/60 text-gold-400 px-5 py-2.5
                           hover:bg-gold-400 hover:text-navy-950 transition-all duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}