// src/components/SignatureDishes.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { signatureDishes } from "@/data/dishes";

export default function SignatureDishes() {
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
    <section id="dishes" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#D4AF37] uppercase tracking-[4px] text-sm mb-3"
          >
            CULINARY MASTERPIECES
          </motion.p>
          <h2 className="heading-font text-6xl md:text-7xl tracking-tighter text-white">
            Signature Dishes
          </h2>
          <div className="w-24 h-px bg-[#D4AF37]/50 mx-auto mt-8" />
        </div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {signatureDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-zinc-950 rounded-3xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-700"
            >
              {/* Image Container */}
              <div className="relative h-[420px] overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                
                {/* Price Tag */}
                <div className="absolute top-6 right-6 px-5 py-2 bg-black/80 backdrop-blur-md border border-[#D4AF37]/30 rounded-full text-[#D4AF37] font-medium">
                  {dish.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="uppercase text-xs tracking-widest text-white/50 mb-2">
                  {dish.category}
                </div>
                
                <h3 className="heading-font text-3xl text-white mb-4 group-hover:text-[#D4AF37] transition-colors">
                  {dish.name}
                </h3>
                
                <p className="text-white/70 leading-relaxed text-[15px]">
                  {dish.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8 text-sm uppercase tracking-widest border border-white/30 hover:border-[#D4AF37] text-white/80 hover:text-[#D4AF37] px-8 py-3 rounded-full transition-all duration-300"
                >
                  View Details
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu Button */}
        {/* <div className="text-center mt-16">
          <motion.button
            onClick={() => handleSmoothScroll("#menu")}
            className="inline-block px-10 py-4 border border-[#D4AF37] text-[#D4AF37] uppercase tracking-widest text-sm hover:bg-[#D4AF37] hover:text-black transition-all duration-300 rounded-full cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            Explore Full Menu
          </motion.button>
        </div> */}
      </div>
    </section>
  );
}