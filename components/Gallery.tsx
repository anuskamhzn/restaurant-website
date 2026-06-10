// src/components/Gallery.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] uppercase tracking-[4px] text-sm mb-3">IMMERSIVE MOMENTS</p>
          <h2 className="heading-font text-6xl md:text-7xl tracking-tighter text-white">
            Gallery
          </h2>
          <div className="w-24 h-px bg-[#D4AF37]/50 mx-auto mt-8" />
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: Math.min(index * 0.05, 0.6) }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-3xl break-inside-avoid mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                
                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/80 text-sm uppercase tracking-widest mb-1">{image.category}</p>
                  <p className="text-white text-lg leading-tight">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        {/* <div className="text-center mt-16">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-10 py-4 border border-white/30 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] uppercase tracking-widest text-sm rounded-full transition-all duration-300"
          >
            Load More Moments
          </motion.button>
        </div> */}
      </div>
    </section>
  );
}