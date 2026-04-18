"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Big Dream Stories hero"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-navy-950/60" />
          {/* Vignette */}
          <div className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, transparent 40%, #0d1017 100%)"
            }}
          />
        </div>

        {/* Hero Content */}
        <div
          className="relative z-10 text-center px-6 flex flex-col items-center"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 1.2s ease, transform 1.2s ease",
          }}
        >
          {/* Eyebrow */}
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400/80 mb-6">
            Photography & Film
          </p>

          {/* Main Script Title */}
          <h1 className="font-script gold-text leading-none"
            style={{ fontSize: "clamp(4rem, 12vw, 10rem)" }}
          >
            Big Dream Stories
          </h1>

          {/* Divider */}
          <div className="gold-divider mt-4" />

          {/* Tagline */}
          <p className="font-serif italic text-cream/70 text-lg md:text-xl mt-2 max-w-md tracking-wide">
            Capturing moments that last a lifetime
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/portfolio"
              className="font-sans text-xs tracking-[0.25em] uppercase
                         bg-gold-400 text-navy-950 px-8 py-3.5
                         hover:bg-gold-300 transition-all duration-300"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="font-sans text-xs tracking-[0.25em] uppercase
                         border border-gold-400/60 text-gold-400 px-8 py-3.5
                         hover:bg-gold-400 hover:text-navy-950 transition-all duration-300"
            >
              Book a Session
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-gold-400/50">
            Scroll
          </p>
          <div className="w-px h-12 bg-gradient-to-b from-gold-400/50 to-transparent" />
        </div>
      </section>

      {/* ── INTRO SECTION ── */}
      <section className="bg-navy-900 py-28 px-6 flex flex-col items-center text-center">
        <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400/70 mb-4">
          Our Story
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-cream font-light max-w-2xl leading-snug">
          Every love story deserves to be{" "}
          <span className="italic gold-text">beautifully told</span>
        </h2>
        <div className="gold-divider" />
        <p className="font-serif text-cream/60 text-lg max-w-xl leading-relaxed mt-2">
          We are a husband-and-wife photography team based in the Philippines,
          dedicated to crafting timeless images filled with emotion, light, and love.
        </p>
        <Link
          href="/about"
          className="mt-10 font-sans text-xs tracking-[0.25em] uppercase
                     border-b border-gold-400/50 text-gold-400 pb-1
                     hover:border-gold-300 hover:text-gold-300 transition-all duration-300"
        >
          Meet the Team →
        </Link>
      </section>

      {/* ── CATEGORIES PREVIEW ── */}
      <section className="bg-navy-950 py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400/70 mb-4">
              What We Do
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-light">
              Our <span className="italic gold-text">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gold-400/10">
            {[
              {
                title: "Corporate",
                desc: "Professional photography for brands, headshots, events, and campaigns.",
                icon: "✦",
              },
              {
                title: "Real Estate",
                desc: "Stunning property photography that sells spaces before they're seen in person.",
                icon: "✦",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-navy-950 p-12 flex flex-col items-center text-center
                          hover:bg-navy-800 transition-colors duration-500 group"
              >
                <span className="gold-text text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <h3 className="font-serif text-xl text-cream mb-3">{item.title}</h3>
                <p className="font-serif italic text-cream/50 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="bg-navy-900 py-28 px-6 flex flex-col items-center text-center">
        <p className="font-script gold-text"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          Let's create something beautiful
        </p>
        <div className="gold-divider" />
        <p className="font-serif italic text-cream/50 max-w-md mt-2 leading-relaxed">
          We'd love to hear about your story. Reach out and let's start planning.
        </p>
        <Link
          href="/contact"
          className="mt-10 font-sans text-xs tracking-[0.25em] uppercase
                     bg-gold-400 text-navy-950 px-10 py-4
                     hover:bg-gold-300 transition-all duration-300"
        >
          Get in Touch
        </Link>
      </section>
    </>
  );
}