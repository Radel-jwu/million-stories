"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  message: string;
};

const emptyForm: FormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setFormData(emptyForm);
  }

  function onFocus(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    e.currentTarget.style.borderColor = "#c9a84c";
  }

  function onBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)";
  }

  const baseInput = "bg-transparent border-b py-2 font-serif text-sm outline-none resize-none";
  const baseStyle = { borderColor: "rgba(201,168,76,0.2)", color: "#f5f0e8" };

  return (
    <div style={{ backgroundColor: "#141824", minHeight: "100vh" }}>

      <section
        className="flex flex-col items-center justify-center text-center px-6 pt-48 pb-24"
        style={{ backgroundColor: "#0d1017" }}
      >
        <p
          className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
          style={{ color: "rgba(201,168,76,0.7)" }}
        >
          Get In Touch
        </p>
        <h1
          className="font-script gold-text leading-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Contact Us
        </h1>
        <div className="gold-divider" />
        <p
          className="font-serif italic text-lg max-w-md leading-relaxed"
          style={{ color: "rgba(245,240,232,0.6)" }}
        >
          We would love to hear about your project.
        </p>
      </section>

      <section className="py-28 px-6 md:px-12 lg:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          <div className="flex flex-col gap-8">
            <h2
              className="font-serif font-light"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#f5f0e8" }}
            >
              Start your <span className="italic gold-text">visual story</span>
            </h2>
            <p
              className="font-serif text-base leading-relaxed"
              style={{ color: "rgba(245,240,232,0.6)" }}
            >
              Whether you are planning a corporate shoot or listing a property,
              we are here to help. Fill out the form and we will get back to
              you within 24 hours.
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <p className="font-sans text-[9px] tracking-[0.3em] uppercase mb-1"
                  style={{ color: "rgba(201,168,76,0.6)" }}>Email</p>
                <p className="font-serif" style={{ color: "rgba(245,240,232,0.8)" }}>
                  hello@bigdreamstories.com
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-[0.3em] uppercase mb-1"
                  style={{ color: "rgba(201,168,76,0.6)" }}>Phone</p>
                <p className="font-serif" style={{ color: "rgba(245,240,232,0.8)" }}>
                  +63 912 345 6789
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-[0.3em] uppercase mb-1"
                  style={{ color: "rgba(201,168,76,0.6)" }}>Location</p>
                <p className="font-serif" style={{ color: "rgba(245,240,232,0.8)" }}>
                  Cebu City, Philippines
                </p>
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-[0.3em] uppercase mb-1"
                  style={{ color: "rgba(201,168,76,0.6)" }}>Hours</p>
                <p className="font-serif" style={{ color: "rgba(245,240,232,0.8)" }}>
                  Mon to Sat, 9:00 AM to 6:00 PM
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <a href="#" className="font-sans text-[10px] tracking-[0.2em] uppercase"
                style={{ color: "rgba(245,240,232,0.4)" }}>Instagram</a>
              <a href="#" className="font-sans text-[10px] tracking-[0.2em] uppercase"
                style={{ color: "rgba(245,240,232,0.4)" }}>Facebook</a>
              <a href="#" className="font-sans text-[10px] tracking-[0.2em] uppercase"
                style={{ color: "rgba(245,240,232,0.4)" }}>Pinterest</a>
            </div>
          </div>

          <div className="p-10" style={{ backgroundColor: "#0d1017" }}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-6 py-16">
                <span className="gold-text text-4xl">✦</span>
                <h3 className="font-serif text-2xl" style={{ color: "#f5f0e8" }}>
                  Thank you!
                </h3>
                <p className="font-serif italic" style={{ color: "rgba(245,240,232,0.6)" }}>
                  Your message has been received. We will be in touch within 24 hours.
                </p>
                <button
                  onClick={handleReset}
                  className="font-sans text-[10px] tracking-[0.3em] uppercase pb-1"
                  style={{ color: "#c9a84c", borderBottom: "1px solid #c9a84c" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <p
                  className="font-sans text-[10px] tracking-[0.4em] uppercase mb-2"
                  style={{ color: "rgba(201,168,76,0.7)" }}
                >
                  Book a Session
                </p>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[9px] tracking-[0.3em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}>Full Name *</label>
                  <input type="text" name="name" required
                    value={formData.name} onChange={handleChange}
                    onFocus={onFocus} onBlur={onBlur}
                    className={baseInput} style={baseStyle} />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[9px] tracking-[0.3em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}>Email Address *</label>
                  <input type="email" name="email" required
                    value={formData.email} onChange={handleChange}
                    onFocus={onFocus} onBlur={onBlur}
                    className={baseInput} style={baseStyle} />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[9px] tracking-[0.3em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}>Phone Number</label>
                  <input type="tel" name="phone"
                    value={formData.phone} onChange={handleChange}
                    onFocus={onFocus} onBlur={onBlur}
                    className={baseInput} style={baseStyle} />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[9px] tracking-[0.3em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}>Service Needed *</label>
                  <select name="service" required
                    value={formData.service} onChange={handleChange}
                    onFocus={onFocus} onBlur={onBlur}
                    className={baseInput}
                    style={{ ...baseStyle, backgroundColor: "#0d1017" }}>
                    <option value="" disabled>Select a service</option>
                    <option value="corporate">Corporate Photography</option>
                    <option value="realestate">Real Estate Photography</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[9px] tracking-[0.3em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}>Preferred Date</label>
                  <input type="date" name="date"
                    value={formData.date} onChange={handleChange}
                    onFocus={onFocus} onBlur={onBlur}
                    className={baseInput}
                    style={{ ...baseStyle, colorScheme: "dark" }} />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[9px] tracking-[0.3em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}>Your Message *</label>
                  <textarea name="message" required rows={4}
                    value={formData.message} onChange={handleChange}
                    onFocus={onFocus} onBlur={onBlur}
                    className={baseInput} style={baseStyle} />
                </div>

                <button
                  type="submit"
                  className="mt-2 font-sans text-xs tracking-[0.25em] uppercase py-4"
                  style={{ backgroundColor: "#c9a84c", color: "#141824" }}
                >
                  Send Message
                </button>

              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}