"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Articles", href: "/articles" },
  { label: "Course", href: "/course" },
  { label: "Community", href: "/community" },
  { label: "Newsletter", href: "#newsletter" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setMobileOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0F172A]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-emerald-600/10"
          : "bg-[#0F172A]/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-sm select-none group-hover:scale-110 transition-transform duration-200">
              $
            </span>
            <span
              className="text-lg font-bold tracking-tight text-white"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Smart<span className="text-emerald-400">MoneyPath</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <Link
              href="/course"
              className="ml-2 px-5 py-2 rounded-full text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors duration-200 animate-pulse-emerald"
            >
              Start Free
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden flex flex-col items-center justify-center w-9 h-9 gap-1.5 rounded-md hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span
              className={`block w-5 h-0.5 bg-emerald-400 transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-emerald-400 transition-all duration-300 ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-emerald-400 transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="bg-[#0F172A] border-t border-emerald-600/10 px-4 py-4 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-white/5 font-medium transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/course"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-4 py-3 rounded-full text-center font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors duration-200"
          >
            Start Free Course
          </Link>
        </nav>
      </div>
    </header>
  );
}
