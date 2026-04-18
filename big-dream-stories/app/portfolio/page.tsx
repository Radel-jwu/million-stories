"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = ["All", "Corporate", "Real Estate"];

const photos = [
  { id: 1, src: "/images/portfolio/corporate-1.jpg", category: "Corporate", title: "Annual Summit", location: "Cebu IT Park" },
  { id: 2, src: "/images/portfolio/corporate-2.jpg", category: "Corporate", title: "Product Launch", location: "Shangri-La Cebu" },
  { id: 3, src: "/images/portfolio/corporate-3.jpg", category: "Corporate", title: "Team Portraits", location: "Studio Session" },
  { id: 4, src: "/images/portfolio/corporate-4.jpg", category: "Corporate", title: "Executive Headshots", location: "Cebu City" },
  { id: 5, src: "/images/portfolio/corporate-5.jpg", category: "Corporate", title: "Brand Campaign", location: "On Location" },
  { id: 6, src: "/images/portfolio/corporate-6.jpg", category: "Corporate", title: "Corporate Gala", location: "Waterfront Hotel" },
  { id: 7, src: "/images/portfolio/corporate-7.jpg", category: "Corporate", title: "Annual Summit", location: "Cebu IT Park" },
  { id: 8, src: "/images/portfolio/corporate-8.jpg", category: "Corporate", title: "Product Launch", location: "Shangri-La Cebu" },
  { id: 9, src: "/images/portfolio/corporate-9.jpg", category: "Corporate", title: "Team Portraits", location: "Studio Session" },
  { id: 10, src: "/images/portfolio/corporate-10.jpg", category: "Corporate", title: "Executive Headshots", location: "Cebu City" },
  { id: 11, src: "/images/portfolio/corporate-12.jpg", category: "Corporate", title: "Brand Campaign", location: "On Location" },
  { id: 12, src: "/images/portfolio/realestate-1.jpg", category: "Real Estate", title: "Modern Villa", location: "Cebu City" },
  { id: 13, src: "/images/portfolio/realestate-2.jpg", category: "Real Estate", title: "Luxury Condo", location: "IT Park, Cebu" },
  { id: 14, src: "/images/portfolio/realestate-3.jpg", category: "Real Estate", title: "Beach Property", location: "Mactan, Cebu" },
  { id: 15, src: "/images/portfolio/realestate-4.jpg", category: "Real Estate", title: "Penthouse Suite", location: "Ayala, Cebu" },
  { id: 16, src: "/images/portfolio/realestate-5.jpg", category: "Real Estate", title: "Commercial Space", location: "Cebu Business Park" },
  { id: 17, src: "/images/portfolio/realestate-6.jpg", category: "Real Estate", title: "Interior Showcase", location: "Mandaue, Cebu" },
  { id: 18, src: "/images/portfolio/realestate-7.jpg", category: "Real Estate", title: "Modern Villa", location: "Cebu City" },
  { id: 19, src: "/images/portfolio/realestate-8.jpg", category: "Real Estate", title: "Luxury Condo", location: "IT Park, Cebu" },
  { id: 20, src: "/images/portfolio/realestate-9.jpg", category: "Real Estate", title: "Beach Property", location: "Mactan, Cebu" },
  { id: 21, src: "/images/portfolio/realestate-10.jpg", category: "Real Estate", title: "Penthouse Suite", location: "Ayala, Cebu" },
  { id: 22, src: "/images/portfolio/realestate-11.jpg", category: "Real Estate", title: "Commercial Space", location: "Cebu Business Park" },
  { id: 23, src: "/images/portfolio/realestate-12.jpg", category: "Real Estate", title: "Interior Showcase", location: "Mandaue, Cebu" },
  { id: 24, src: "/images/portfolio/corporate-11.jpg", category: "Corporate", title: "Brand Campaign", location: "On Location" },

  // Add more photos here — just follow the same pattern
];

const PHOTOS_PER_PAGE = 6;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / PHOTOS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * PHOTOS_PER_PAGE,
    currentPage * PHOTOS_PER_PAGE
  );

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat);
    setCurrentPage(1); // reset to page 1 on filter change
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div style={{ backgroundColor: "#0d1017", minHeight: "100vh" }}>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-48 pb-24">
        <p
          className="font-sans text-[10px] tracking-[0.5em] uppercase mb-4"
          style={{ color: "rgba(201,168,76,0.7)" }}
        >
          Our Work
        </p>
        <h1
          className="font-script gold-text leading-none"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Portfolio
        </h1>
        <div className="gold-divider" />
        <p
          className="font-serif italic text-lg max-w-md leading-relaxed"
          style={{ color: "rgba(245,240,232,0.6)" }}
        >
          A collection of stories told through light, emotion, and artistry.
        </p>
      </section>

      {/* FILTER TABS */}
      <section className="pb-6 px-6">
        <div className="flex flex-wrap justify-center gap-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className="font-sans text-[10px] tracking-[0.3em] uppercase transition-all duration-300 pb-1"
              style={{
                color: activeCategory === cat ? "#c9a84c" : "rgba(245,240,232,0.4)",
                borderBottom: activeCategory === cat ? "1px solid #c9a84c" : "1px solid transparent",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-6 md:px-12 lg:px-20 py-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 max-w-7xl mx-auto">
          {paginated.map((photo) => (
            <div
              key={photo.id}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHoveredId(photo.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className="relative w-full"
                style={{
                  aspectRatio: "3/4",
                  background: "linear-gradient(135deg, #1c2333 0%, #232b3e 100%)",
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div
                className="absolute inset-0 flex flex-col justify-end p-6 transition-all duration-500"
                style={{
                  background: hoveredId === photo.id
                    ? "linear-gradient(to top, rgba(13,16,23,0.95) 0%, rgba(13,16,23,0.3) 60%, transparent 100%)"
                    : "linear-gradient(to top, rgba(13,16,23,0.5) 0%, transparent 60%)",
                }}
              >
                <div
                  style={{
                    opacity: hoveredId === photo.id ? 1 : 0,
                    transform: hoveredId === photo.id ? "translateY(0)" : "translateY(8px)",
                    transition: "opacity 0.4s ease, transform 0.4s ease",
                  }}
                >
                  <p className="font-sans text-[9px] tracking-[0.3em] uppercase mb-1"
                    style={{ color: "rgba(201,168,76,0.8)" }}>
                    {photo.category}
                  </p>
                  <p className="font-serif text-lg" style={{ color: "#f5f0e8" }}>
                    {photo.title}
                  </p>
                  <p className="font-sans text-[10px] tracking-widest mt-1"
                    style={{ color: "rgba(245,240,232,0.5)" }}>
                    {photo.location}
                  </p>
                </div>
              </div>

              {/* Gold corner */}
              <div className="absolute top-0 left-0 w-8 h-px transition-all duration-500"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e0c06a)",
                  opacity: hoveredId === photo.id ? 1 : 0,
                }} />
              <div className="absolute top-0 left-0 w-px h-8 transition-all duration-500"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #e0c06a)",
                  opacity: hoveredId === photo.id ? 1 : 0,
                }} />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {paginated.length === 0 && (
          <div className="text-center py-24">
            <p className="font-serif italic text-xl" style={{ color: "rgba(245,240,232,0.3)" }}>
              No photos in this category yet.
            </p>
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-16">

            {/* Prev */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="font-sans text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-all duration-300"
              style={{
                color: currentPage === 1 ? "rgba(245,240,232,0.2)" : "#c9a84c",
                border: "1px solid",
                borderColor: currentPage === 1 ? "rgba(245,240,232,0.1)" : "rgba(201,168,76,0.4)",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
              }}
            >
              ← Prev
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className="font-sans text-[10px] tracking-[0.1em] w-9 h-9 transition-all duration-300"
                style={{
                  backgroundColor: currentPage === page ? "#c9a84c" : "transparent",
                  color: currentPage === page ? "#141824" : "rgba(245,240,232,0.5)",
                  border: "1px solid",
                  borderColor: currentPage === page ? "#c9a84c" : "rgba(245,240,232,0.15)",
                }}
              >
                {page}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="font-sans text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-all duration-300"
              style={{
                color: currentPage === totalPages ? "rgba(245,240,232,0.2)" : "#c9a84c",
                border: "1px solid",
                borderColor: currentPage === totalPages ? "rgba(245,240,232,0.1)" : "rgba(201,168,76,0.4)",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              }}
            >
              Next →
            </button>

          </div>
        )}

        {/* Page indicator */}
        {totalPages > 1 && (
          <p className="text-center mt-4 font-sans text-[9px] tracking-[0.3em] uppercase"
            style={{ color: "rgba(245,240,232,0.25)" }}>
            Page {currentPage} of {totalPages} — {filtered.length} photos
          </p>
        )}
      </section>

      {/* CTA */}
      <section
        className="py-28 px-6 flex flex-col items-center text-center"
        style={{ backgroundColor: "#141824" }}
      >
        <p className="font-script gold-text" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
          Ready to tell your story?
        </p>
        <div className="gold-divider" />
        <p className="font-serif italic max-w-md mt-2 leading-relaxed"
          style={{ color: "rgba(245,240,232,0.5)" }}>
          Let us create something timeless together.
        </p>
        <Link
          href="/contact"
          className="mt-10 font-sans text-xs tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300"
          style={{ backgroundColor: "#c9a84c", color: "#141824" }}
        >
          Book a Session
        </Link>
      </section>

    </div>
  );
}