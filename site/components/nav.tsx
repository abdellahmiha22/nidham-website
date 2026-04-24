"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed z-50 transition-all duration-300"
      style={{
        top: scrolled ? '12px' : '0px',
        left: scrolled ? '24px' : '0px',
        right: scrolled ? '24px' : '0px',
        background: scrolled ? "rgba(2,9,10,0.6)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
        borderRadius: scrolled ? '16px' : '0px',
        border: scrolled ? '1px solid rgba(30,44,49,0.5)' : 'none',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "#36F4A4", flexShrink: 0 }}
          >
            <span className="text-black font-bold text-sm" style={{ fontFamily: "var(--font-outfit)" }}>N</span>
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="text-white text-lg font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-outfit)", fontWeight: 500 }}
            >
              Nidham
            </span>
            <span className="text-[8px] tracking-[0.2em] uppercase" style={{ color: "#C8C8D0", letterSpacing: "0.18em" }}>
              نظام
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "How It Works", href: "#system" },
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm transition-colors duration-200 hover:text-white"
              style={{ color: "#C8C8D0", letterSpacing: "0.04em" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#36F4A4] focus:ring-offset-2 focus:ring-offset-black"
            style={{
              background: "#ffffff",
              color: "#000000",
              fontFamily: "var(--font-outfit)",
              borderRadius: "9999px",
            }}
          >
            Book a Demo
          </a>
          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden absolute top-16 left-0 right-0 px-8 pb-6 pt-4 flex flex-col gap-4"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderTop: "1px solid rgba(30,44,49,0.5)" }}
        >
          {[
            { label: "How It Works", href: "#system" },
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base py-1 hover:text-white transition-colors"
              style={{ color: "#C8C8D0" }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#contact"
            className="mt-2 w-full text-center px-5 py-3 rounded-full text-sm font-medium"
            style={{ background: "#ffffff", color: "#000000", borderRadius: "9999px" }}
          >
            Book a Demo
          </a>
        </div>
      )}
    </nav>
  );
}

