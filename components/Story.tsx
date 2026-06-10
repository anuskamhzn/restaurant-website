// src/components/Story.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Story() {
  return (
    <section id="story" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        
        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <Image
              src="/story/chef.png"
              alt="Chef Alexandre Laurent"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
          </div>
          
          {/* Gold accent */}
          <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-[#D4AF37]/30 rounded-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl text-[#D4AF37]">★</div>
              <p className="text-xs uppercase tracking-widest text-white/70 mt-1">3 Michelin Stars</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Story Content */}
        <div className="space-y-12">
          <div>
            <p className="text-[#D4AF37] uppercase tracking-[4px] text-sm mb-4">OUR HERITAGE</p>
            <h2 className="heading-font text-6xl md:text-7xl tracking-tighter leading-none text-white">
              A Legacy of Excellence
            </h2>
          </div>

          <div className="space-y-10 text-lg text-white/80">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Founded in 1892 by my great-grandfather, Lumina has been a beacon of French culinary artistry for over 130 years. 
              What began as a small Parisian bistro has evolved into one of the world&apos;s most revered fine dining destinations.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Today, under the guidance of Chef Alexandre Laurent, we honor tradition while embracing innovation. 
              Every dish tells a story — of meticulous sourcing, generational techniques, and a relentless pursuit of perfection.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="pt-6 border-t border-white/10"
            >
              <p className="italic text-white/90 text-xl leading-relaxed">
                &ldquo;Cooking is not just about ingredients and technique. It is about emotion, memory, and the profound joy of sharing.&rdquo;
              </p>
              <p className="mt-4 text-[#D4AF37] font-medium">— Chef Alexandre Laurent</p>
            </motion.div>
          </div>

          {/* Philosophy Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8">
            {[
              { number: "1892", label: "ESTABLISHED" },
              { number: "28", label: "SEASONS" },
              { number: "3", label: "MICHELIN STARS" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="heading-font text-5xl text-[#D4AF37] mb-2">{item.number}</div>
                <div className="uppercase tracking-widest text-sm text-white/60">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}