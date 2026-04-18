import Link from "next/link";

const footerLinks = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-gold-400/20">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center gap-8">

        {/* Logo */}
        <div className="text-center">
          <p className="font-script text-4xl gold-text">Big Dream Stories</p>
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-gold-400/60 mt-1">
            Photography
          </p>
        </div>

        {/* Divider */}
        <div className="gold-divider" />

        {/* Nav Links */}
        <ul className="flex flex-wrap justify-center gap-8">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="nav-link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Social Icons (text-based for now) */}
        <div className="flex gap-6">
          {["Instagram", "Facebook", "Pinterest"].map((s) => (
                <a
            
              key={s}
              href="#"
              className="font-sans text-[10px] tracking-[0.2em] uppercase
                         text-gold-400/50 hover:text-gold-300 transition-colors duration-300"
            >
              {s}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="font-sans text-[10px] tracking-widest uppercase text-cream/20">
          © {new Date().getFullYear()} Big Dream Stories. All rights reserved.
        </p>

      </div>
    </footer>
  );
}