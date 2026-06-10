// src/components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const handleSmoothScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    window.history.replaceState(null, "", "/");
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/gallery/hero-bg.png"   // ← Correct way
          alt="Lumina Restaurant"
          fill
          className="object-cover w-full h-full opacity-80"
          priority
          quality={90}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37] text-sm mb-4">
            ESTABLISHED 1892 • PARIS • NEW YORK
          </p>

          <h1 className="heading-font text-[6.5rem] md:text-[9rem] leading-[0.9] tracking-tighter text-white mb-6">
            LUMINA
          </h1>

          <div className="max-w-md mx-auto">
            <p className="text-xl md:text-2xl text-white/80 leading-tight">
              Where culinary artistry meets timeless elegance
            </p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            onClick={() => handleSmoothScroll("#reservations")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-5 bg-[#D4AF37] text-black font-medium text-lg uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300 cursor-pointer"
          >
            Reserve Your Table
          </motion.button>

          <motion.button
            onClick={() => handleSmoothScroll("#menu")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-5 border border-white/60 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] font-medium text-lg uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer"
          >
            Explore the Menu
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs tracking-widest">SCROLL TO DISCOVER</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-white/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-0.5 h-2 bg-white/70 rounded-full" />
        </motion.div>
      </motion.div>

      {/* Subtle Gold Accent Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#D4AF37]/30 to-transparent" />
    </section>
  );
}