// src/components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { name: "Menu", href: "#menu" },
  { name: "Signature Dishes", href: "#dishes" },
  { name: "Gallery", href: "#gallery" },
  { name: "Our Story", href: "#story" },
  { name: "Reservations", href: "#reservations" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll + Clean URL (no #hash)
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // Navbar height compensation
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    // Remove hash from URL
    window.history.replaceState(null, "", "/");

    // Close mobile menu
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-lg border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-3 group"
          onClick={() => window.history.replaceState(null, "", "/")}
        >
          <div className="w-8 h-8 border border-[#D4AF37] rounded-full flex items-center justify-center">
            <span className="text-[#D4AF37] text-xl font-bold">L</span>
          </div>
          <div>
            <h1 className="heading-font text-2xl tracking-tight text-white group-hover:text-[#D4AF37] transition-colors">
              LUMINA
            </h1>
            <p className="text-[10px] text-white/50 -mt-1 tracking-[3px]">EST 1892</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              className="text-sm uppercase tracking-widest text-white/80 hover:text-[#D4AF37] transition-colors duration-300 relative group"
              whileHover={{ y: -1 }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </div>

        {/* Book a Table Button */}
        <motion.a
          href="#reservations"
          className="hidden md:block px-8 py-3 border border-[#D4AF37] text-[#D4AF37] text-sm uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 rounded-full"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#reservations");
          }}
        >
          Book a Table
        </motion.a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? "opacity-0" : ""}`} />
            <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10"
        >
          <div className="px-6 py-8 flex flex-col gap-6 text-center">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-lg py-2 text-white/80 hover:text-[#D4AF37] transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservations"
              className="mt-4 px-10 py-4 border border-[#D4AF37] text-[#D4AF37] uppercase tracking-widest rounded-full inline-block hover:bg-[#D4AF37] hover:text-black transition-all"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#reservations");
              }}
            >
              Book a Table
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}