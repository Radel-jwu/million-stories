import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ backgroundColor: "#0d1017" }}
    >
      <p
        className="font-script gold-text"
        style={{ fontSize: "clamp(5rem, 15vw, 12rem)", lineHeight: 1 }}
      >
        404
      </p>
      <div className="gold-divider" />
      <p
        className="font-serif italic text-lg mt-2"
        style={{ color: "rgba(245,240,232,0.5)" }}
      >
        This page doesn't exist — but your story does.
      </p>
      <Link
        href="/"
        className="mt-10 font-sans text-xs tracking-[0.25em] uppercase px-8 py-3.5 transition-all duration-300"
        style={{ backgroundColor: "#c9a84c", color: "#141824" }}
      >
        Back to Home
      </Link>
    </div>
  );
}