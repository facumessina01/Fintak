"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F5F0EB]/90 backdrop-blur-sm border-b border-[#EDE6DC]">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display text-2xl font-bold tracking-tight text-[#1C1C1A]">
          Shorty
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#concepto"
            className="text-sm text-[#4A4A47] hover:text-[#B07D4F] transition-colors"
          >
            Concepto
          </a>
          <a
            href="#episodios"
            className="text-sm text-[#4A4A47] hover:text-[#B07D4F] transition-colors"
          >
            Episodios
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-[#1C1C1A] text-[#F5F0EB] px-4 py-2 hover:bg-[#B07D4F] transition-colors"
          >
            Ver en YouTube
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden text-[#1C1C1A]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`block w-6 h-0.5 bg-current transition-transform ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-opacity ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-transform ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4 border-t border-[#EDE6DC]">
          <a
            href="#concepto"
            className="text-sm text-[#4A4A47] hover:text-[#B07D4F] pt-4"
            onClick={() => setMenuOpen(false)}
          >
            Concepto
          </a>
          <a
            href="#episodios"
            className="text-sm text-[#4A4A47] hover:text-[#B07D4F]"
            onClick={() => setMenuOpen(false)}
          >
            Episodios
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm bg-[#1C1C1A] text-[#F5F0EB] px-4 py-2 text-center hover:bg-[#B07D4F] transition-colors"
          >
            Ver en YouTube
          </a>
        </div>
      )}
    </header>
  );
}
