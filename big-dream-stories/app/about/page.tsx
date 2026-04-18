"use client";

// ... rest of the file stays exactly the same

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#141824", minHeight: "100vh" }}>

      {/* ── PAGE HERO ── */}
      <section
        className="flex flex-col items-center justify-center text-center px-6 pt-48 pb-24"
        style={{ backgroundColor: "#0d1017" }}
      >
        <p
          className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
          style={{ color: "rgba(201,168,76,0.7)" }}
        >
          Who We Are
        </p>
        <h1
          className="font-script gold-text leading-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Our Story
        </h1>
        <div className="gold-divider" />
        <p
          className="font-serif italic text-lg max-w-md leading-relaxed"
          style={{ color: "rgba(245,240,232,0.6)" }}
        >
          Two creatives. One vision. Endless stories to tell.
        </p>
      </section>

      {/* ── MAIN STORY SECTION ── */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="relative">
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "30/20" }}
            >
              <Image
                src="/images/about-team.jpg"
                alt="Big Dream Stories Team"
                fill
                className="object-cover"
              />
            </div>
            {/* Gold border accent */}
            <div
              className="absolute -bottom-4 -right-4 w-full h-full -z-10"
              style={{ border: "1px solid rgba(201,168,76,0.3)" }}
            />
          </div>

          {/* Text */}
          <div className="flex flex-col gap-6">
            <p
              className="font-sans text-[10px] tracking-[0.5em] uppercase"
              style={{ color: "rgba(201,168,76,0.7)" }}
            >
              The Team
            </p>
            <h2
              className="font-serif font-light leading-snug"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f5f0e8" }}
            >
              We believe every frame
              <br />
              <span className="italic gold-text">tells a story</span>
            </h2>
            <div
              className="w-12 h-px"
              style={{ background: "linear-gradient(135deg, #c9a84c, #e0c06a)" }}
            />
            <p
              className="font-serif text-base leading-relaxed"
              style={{ color: "rgba(245,240,232,0.6)" }}
            >
              Big Dream Stories was born from a shared passion for capturing the
              beauty in everyday moments. Based in Cebu, Philippines, we specialize
              in corporate and real estate photography that goes beyond the ordinary
              — images that carry feeling, depth, and intention.
            </p>
            <p
              className="font-serif text-base leading-relaxed"
              style={{ color: "rgba(245,240,232,0.6)" }}
            >
              With years of experience working with brands, businesses, and property
              developers across the Visayas, we bring a cinematic eye and a calm,
              collaborative approach to every shoot.
            </p>
            <p
              className="font-serif italic text-base leading-relaxed"
              style={{ color: "rgba(201,168,76,0.7)" }}
            >
              "We don't just take photos — we craft visual stories that move people."
            </p>
          </div>
        </div>
      </section>

      {/* ── VALUES SECTION ── */}
      <section
        className="py-28 px-6"
        style={{ backgroundColor: "#0d1017" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
              style={{ color: "rgba(201,168,76,0.7)" }}
            >
              What Drives Us
            </p>
            <h2
              className="font-serif font-light"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f5f0e8" }}
            >
              Our <span className="italic gold-text">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px"
            style={{ background: "rgba(201,168,76,0.1)" }}>
            {[
              {
                title: "Authenticity",
                desc: "We capture real moments, genuine emotions, and honest spaces — never staged or artificial.",
                icon: "✦",
              },
              {
                title: "Artistry",
                desc: "Every composition is intentional. Light, shadow, and angle are chosen with purpose and care.",
                icon: "✦",
              },
              {
                title: "Excellence",
                desc: "We hold ourselves to the highest standard in every shoot, edit, and client interaction.",
                icon: "✦",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="flex flex-col items-center text-center p-12 transition-colors duration-500"
                style={{ backgroundColor: "#0d1017" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#1c2333")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#0d1017")
                }
              >
                <span className="gold-text text-2xl mb-6">{value.icon}</span>
                <h3
                  className="font-serif text-xl mb-3"
                  style={{ color: "#f5f0e8" }}
                >
                  {value.title}
                </h3>
                <p
                  className="font-serif italic text-sm leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS SECTION ── */}
      <section className="py-24 px-6" style={{ backgroundColor: "#141824" }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px"
          style={{ background: "rgba(201,168,76,0.1)" }}>
          {[
            { number: "5+", label: "Years of Experience" },
            { number: "200+", label: "Projects Completed" },
            { number: "80+", label: "Happy Clients" },
            { number: "15+", label: "Awards & Features" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center text-center py-12 px-6"
              style={{ backgroundColor: "#141824" }}
            >
              <p
                className="font-serif font-light gold-text"
                style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}
              >
                {stat.number}
              </p>
              <p
                className="font-sans text-[10px] tracking-[0.25em] uppercase mt-2"
                style={{ color: "rgba(245,240,232,0.4)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-28 px-6 flex flex-col items-center text-center"
        style={{ backgroundColor: "#0d1017" }}
      >
        <p
          className="font-script gold-text"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          Let's work together
        </p>
        <div className="gold-divider" />
        <p
          className="font-serif italic max-w-md mt-2 leading-relaxed"
          style={{ color: "rgba(245,240,232,0.5)" }}
        >
          We'd love to bring your brand or property to life through our lens.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link
            href="/portfolio"
            className="font-sans text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300"
            style={{ border: "1px solid rgba(201,168,76,0.6)", color: "#c9a84c" }}
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="font-sans text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300"
            style={{ backgroundColor: "#c9a84c", color: "#141824" }}
          >
            Get in Touch
          </Link>
        </div>
      </section>

    </div>
  );
}