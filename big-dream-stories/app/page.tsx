"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

function useTypewriter(text: string, speed: number = 100, startDelay: number = 1200) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let i = 0;

    timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const { displayed, done } = useTypewriter("STORIES", 120, 1400);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* HERO */}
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
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(13,16,23,0.55)" }} />
          <div className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at center, rgba(13,16,23,0.3) 0%, rgba(13,16,23,0.85) 100%)"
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
          {/* Logo lockup */}
          <div className="flex flex-col items-center leading-none gap-1">
            <h1
              className="font-script gold-text leading-none whitespace-nowrap"
              style={{ fontSize: "clamp(2.5rem, 11vw, 12rem)" }}
            >
              Big Dream
            </h1>

            {/* Typing line */}
            <div
              className="flex items-center gap-3 -mt-2"
              style={{ marginLeft: "30%" }}
            >
              <span
              className="font-sans gold-text tracking-[0.5em] uppercase"
              style={{ fontSize: "clamp(0.65rem, 1.5vw, 2rem)", lineHeight: 1 }}
            >
                {displayed}
                {/* Blinking cursor — hides when done */}
                {!done && (
                  <span
                    style={{
                      display: "inline-block",
                      width: "2px",
                      height: "0.75rem",
                      backgroundColor: "#c9a84c",
                      marginLeft: "2px",
                      verticalAlign: "middle",
                      animation: "blink 0.8s step-end infinite",
                    }}
                  />
                )}
              </span>

              {/* The dash — fades in when typing is done */}
              <div
                className="h-px w-6"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e0c06a)",
                  opacity: done ? 1 : 0,
                  transition: "opacity 0.6s ease",
                }}
              />
            </div>
          </div>

          {/* Divider — fades in after typing */}
          <div
            className="gold-divider mt-8"
            style={{
              opacity: done ? 1 : 0,
              transition: "opacity 0.8s ease 0.3s",
            }}
          />

          {/* Tagline — fades in after typing */}
          <p
            className="font-serif italic text-lg md:text-xl mt-2 max-w-md tracking-wide"
            style={{
              color: "rgba(245,240,232,0.7)",
              opacity: done ? 1 : 0,
              transform: done ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s",
            }}
          >
            Capturing moments that last a lifetime
          </p>

          {/* CTA Buttons — fades in after typing */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-10"
            style={{
              opacity: done ? 1 : 0,
              transform: done ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s",
            }}
          >
            <Link
              href="/portfolio"
              className="font-sans text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300"
              style={{ backgroundColor: "#c9a84c", color: "#141824" }}
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="font-sans text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300"
              style={{ border: "1px solid rgba(201,168,76,0.6)", color: "#c9a84c" }}
            >
              Book a Session
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          style={{
            opacity: done ? 1 : 0,
            transition: "opacity 0.8s ease 1s",
          }}
        >
          <p className="font-sans text-[9px] tracking-[0.4em] uppercase"
            style={{ color: "rgba(201,168,76,0.5)" }}>
            Scroll
          </p>
          <div className="w-px h-12 bg-gradient-to-b"
            style={{ background: "linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)" }} />
        </div>
      </section>

      {/* Add the blink keyframe */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* INTRO SECTION */}
      <section className="py-28 px-6 flex flex-col items-center text-center"
        style={{ backgroundColor: "#141824" }}>
        <p className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
          style={{ color: "rgba(201,168,76,0.7)" }}>
          Our Story
        </p>
        <h2 className="font-serif font-light leading-snug max-w-2xl"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", color: "#f5f0e8" }}>
          Every story deserves to be{" "}
          <span className="italic gold-text">beautifully told</span>
        </h2>
        <div className="gold-divider" />
        <p className="font-serif max-w-xl leading-relaxed mt-2"
          style={{ color: "rgba(245,240,232,0.6)", fontSize: "1.1rem" }}>
          We are a photography team based in the Philippines, dedicated to
          crafting timeless images filled with emotion, light, and purpose.
        </p>
        <Link
          href="/about"
          className="mt-10 font-sans text-xs tracking-[0.25em] uppercase pb-1 transition-all duration-300"
          style={{ color: "#c9a84c", borderBottom: "1px solid rgba(201,168,76,0.5)" }}
        >
          Meet the Team →
        </Link>
      </section>

      {/* CATEGORIES */}
      <section className="py-28 px-6" style={{ backgroundColor: "#0d1017" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
              style={{ color: "rgba(201,168,76,0.7)" }}>
              What We Do
            </p>
            <h2 className="font-serif font-light"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f5f0e8" }}>
              Our <span className="italic gold-text">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-px"
            style={{ background: "rgba(201,168,76,0.1)" }}>
            {[
              { title: "Corporate", desc: "Professional photography for brands, headshots, events, and campaigns." },
              { title: "Real Estate", desc: "Stunning property photography that sells spaces before they are seen in person." },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center p-12 transition-colors duration-500"
                style={{ backgroundColor: "#0d1017" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1c2333")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0d1017")}
              >
                <span className="gold-text text-2xl mb-6">✦</span>
                <h3 className="font-serif text-xl mb-3" style={{ color: "#f5f0e8" }}>
                  {item.title}
                </h3>
                <p className="font-serif italic text-sm leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.5)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="py-28 px-6 flex flex-col items-center text-center"
        style={{ backgroundColor: "#141824" }}>
        <p className="font-script gold-text"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Let us create something beautiful
        </p>
        <div className="gold-divider" />
        <p className="font-serif italic max-w-md mt-2 leading-relaxed"
          style={{ color: "rgba(245,240,232,0.5)" }}>
          We would love to hear about your story. Reach out and let us start planning.
        </p>
        <Link
          href="/contact"
          className="mt-10 font-sans text-xs tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300"
          style={{ backgroundColor: "#c9a84c", color: "#141824" }}
        >
          Get in Touch
        </Link>
      </section>
    </>
  );
}