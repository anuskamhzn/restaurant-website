// src/components/Footer.tsx
"use client";   // ← This was missing

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-16">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 border border-[#D4AF37] rounded-full flex items-center justify-center">
                <span className="text-[#D4AF37] text-2xl font-bold">L</span>
              </div>
              <h2 className="heading-font text-4xl tracking-tighter text-white">LUMINA</h2>
            </div>
            
            <p className="text-white/70 max-w-md text-lg leading-relaxed">
              A timeless sanctuary of culinary excellence since 1892. 
              Where every detail is crafted to create an unforgettable experience.
            </p>

            <div className="mt-10 flex gap-8">
              {["Instagram", "Facebook", "Twitter"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm uppercase tracking-widest"
                  whileHover={{ x: 4 }}
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="uppercase tracking-widest text-sm text-white/50 mb-8">Navigation</h4>
            <div className="space-y-4 text-white/80">
              <Link href="#menu" className="block hover:text-[#D4AF37] transition-colors">Menu</Link>
              <Link href="#dishes" className="block hover:text-[#D4AF37] transition-colors">Signature Dishes</Link>
              <Link href="#gallery" className="block hover:text-[#D4AF37] transition-colors">Gallery</Link>
              <Link href="#story" className="block hover:text-[#D4AF37] transition-colors">Our Story</Link>
              <Link href="#reservations" className="block hover:text-[#D4AF37] transition-colors">Reservations</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h4 className="uppercase tracking-widest text-sm text-white/50 mb-8">Visit Us</h4>
            
            <div className="space-y-8 text-white/80">
              <div>
                <p>12 Rue de Lumière</p>
                <p>75008 Paris, France</p>
              </div>
              
              <div>
                <p className="text-[#D4AF37]">+33 1 42 68 12 34</p>
                <p>reservations@lumina.paris</p>
              </div>

              <div>
                <p>Tuesday — Saturday</p>
                <p>18:00 — 22:30</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/50">
          <div>
            © {new Date().getFullYear()} Lumina Restaurant. All Rights Reserved.
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          <div className="text-[#D4AF37] text-xs tracking-widest">
            CRAFTED WITH PASSION
          </div>
        </div>
      </div>
    </footer>
  );
}