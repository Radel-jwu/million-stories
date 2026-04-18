"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  {
    category: "Corporate Photography",
    icon: "✦",
    tagline: "Elevate your brand's visual identity",
    description:
      "We craft powerful corporate imagery that communicates professionalism, culture, and vision. From executive headshots to full brand campaigns, we help businesses look their absolute best.",
    offerings: [
      "Executive & Team Headshots",
      "Brand & Product Photography",
      "Corporate Events & Conferences",
      "Office & Workspace Photography",
      "Marketing & Advertising Campaigns",
      "Annual Report Imagery",
    ],
    starting: "₱15,000",
  },
  {
    category: "Real Estate Photography",
    icon: "✦",
    tagline: "Show properties in their finest light",
    description:
      "First impressions sell properties. Our real estate photography highlights the best features of every space — from intimate interiors to sweeping aerial perspectives — helping listings stand out and close faster.",
    offerings: [
      "Interior & Exterior Photography",
      "Twilight & Golden Hour Shoots",
      "Aerial / Drone Photography",
      "Virtual Tour Ready Images",
      "Commercial & Residential Properties",
      "Staging & Lifestyle Photography",
    ],
    starting: "₱12,000",
  },
];

const process = [
  {
    step: "01",
    title: "Inquiry",
    desc: "Reach out via our contact form or email. Tell us about your project and vision.",
  },
  {
    step: "02",
    title: "Consultation",
    desc: "We schedule a call to understand your goals, location, timeline, and deliverables.",
  },
  {
    step: "03",
    title: "The Shoot",
    desc: "Our team arrives prepared, professional, and ready to create something exceptional.",
  },
  {
    step: "04",
    title: "Delivery",
    desc: "Fully edited, high-resolution images delivered via private online gallery within 5–7 days.",
  },
];

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(0);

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
          What We Offer
        </p>
        <h1
          className="font-script gold-text leading-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Services
        </h1>
        <div className="gold-divider" />
        <p
          className="font-serif italic text-lg max-w-md leading-relaxed"
          style={{ color: "rgba(245,240,232,0.6)" }}
        >
          Tailored photography solutions for brands and properties across the Philippines.
        </p>
      </section>

      {/* ── SERVICE TABS ── */}
      <section className="py-28 px-6 md:px-12 lg:px-20 max-w-6xl mx-auto">

        {/* Tab Buttons */}
        <div className="flex flex-col sm:flex-row gap-px mb-16"
          style={{ background: "rgba(201,168,76,0.15)" }}>
          {services.map((s, i) => (
            <button
              key={s.category}
              onClick={() => setActiveService(i)}
              className="flex-1 py-5 px-8 font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300"
              style={{
                backgroundColor: activeService === i ? "#c9a84c" : "#141824",
                color: activeService === i ? "#141824" : "rgba(245,240,232,0.5)",
              }}
            >
              {s.category}
            </button>
          ))}
        </div>

        {/* Active Service Content */}
        {services.map((s, i) => (
          <div
            key={s.category}
            style={{ display: activeService === i ? "block" : "none" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

              {/* Left — Description */}
              <div className="flex flex-col gap-6">
                <span className="gold-text text-3xl">{s.icon}</span>
                <h2
                  className="font-serif font-light leading-snug"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#f5f0e8" }}
                >
                  {s.category}
                </h2>
                <p
                  className="font-sans text-[10px] tracking-[0.3em] uppercase"
                  style={{ color: "#c9a84c" }}
                >
                  {s.tagline}
                </p>
                <div
                  className="w-12 h-px"
                  style={{ background: "linear-gradient(135deg, #c9a84c, #e0c06a)" }}
                />
                <p
                  className="font-serif text-base leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.6)" }}
                >
                  {s.description}
                </p>
                <div className="mt-4">
                  <p
                    className="font-sans text-[10px] tracking-[0.3em] uppercase mb-2"
                    style={{ color: "rgba(245,240,232,0.3)" }}
                  >
                    Starting at
                  </p>
                  <p
                    className="font-serif gold-text"
                    style={{ fontSize: "2.5rem" }}
                  >
                    {s.starting}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-4 font-sans text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300 self-start"
                  style={{ backgroundColor: "#c9a84c", color: "#141824" }}
                >
                  Book This Service
                </Link>
              </div>

              {/* Right — Offerings List */}
              <div
                className="p-10 flex flex-col gap-4"
                style={{ backgroundColor: "#0d1017" }}
              >
                <p
                  className="font-sans text-[10px] tracking-[0.4em] uppercase mb-4"
                  style={{ color: "rgba(201,168,76,0.7)" }}
                >
                  What's Included
                </p>
                {s.offerings.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 pb-4"
                    style={{ borderBottom: "1px solid rgba(201,168,76,0.1)" }}
                  >
                    <span style={{ color: "#c9a84c", fontSize: "0.5rem" }}>✦</span>
                    <p
                      className="font-serif text-base"
                      style={{ color: "rgba(245,240,232,0.7)" }}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* ── OUR PROCESS ── */}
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
              How It Works
            </p>
            <h2
              className="font-serif font-light"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f5f0e8" }}
            >
              Our <span className="italic gold-text">Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px"
            style={{ background: "rgba(201,168,76,0.1)" }}>
            {process.map((p) => (
              <div
                key={p.step}
                className="flex flex-col items-center text-center p-10"
                style={{ backgroundColor: "#0d1017" }}
              >
                <p
                  className="font-serif gold-text mb-4"
                  style={{ fontSize: "3rem", lineHeight: 1 }}
                >
                  {p.step}
                </p>
                <h3
                  className="font-serif text-lg mb-3"
                  style={{ color: "#f5f0e8" }}
                >
                  {p.title}
                </h3>
                <p
                  className="font-serif italic text-sm leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.5)" }}
                >
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-28 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
            style={{ color: "rgba(201,168,76,0.7)" }}
          >
            Common Questions
          </p>
          <h2
            className="font-serif font-light"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#f5f0e8" }}
          >
            FAQ
          </h2>
        </div>

        <div className="flex flex-col gap-px"
          style={{ background: "rgba(201,168,76,0.1)" }}>
          {[
            {
              q: "How far in advance should I book?",
              a: "We recommend booking at least 2–4 weeks in advance to secure your preferred date. For large events or campaigns, 4–6 weeks is ideal.",
            },
            {
              q: "Do you travel outside Cebu?",
              a: "Yes! We cover the entire Visayas and Mindanao region. Travel fees may apply for locations outside Metro Cebu.",
            },
            {
              q: "How are final images delivered?",
              a: "All images are delivered via a private online gallery within 5–7 business days. You'll receive full-resolution files ready for print and web use.",
            },
            {
              q: "Do you offer rush delivery?",
              a: "Rush delivery within 48–72 hours is available for an additional fee. Please mention this during your inquiry.",
            },
          ].map((faq) => (
            <div
              key={faq.q}
              className="p-8"
              style={{ backgroundColor: "#141824" }}
            >
              <p
                className="font-serif text-base mb-3"
                style={{ color: "#f5f0e8" }}
              >
                {faq.q}
              </p>
              <p
                className="font-serif italic text-sm leading-relaxed"
                style={{ color: "rgba(245,240,232,0.5)" }}
              >
                {faq.a}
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
          Ready to get started?
        </p>
        <div className="gold-divider" />
        <p
          className="font-serif italic max-w-md mt-2 leading-relaxed"
          style={{ color: "rgba(245,240,232,0.5)" }}
        >
          Let's talk about your project and create something extraordinary.
        </p>
        <Link
          href="/contact"
          className="mt-10 font-sans text-xs tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300"
          style={{ backgroundColor: "#c9a84c", color: "#141824" }}
        >
          Get in Touch
        </Link>
      </section>

    </div>
  );
}