// src/components/MenuSection.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems, MenuItem } from "@/data/dishes";

const categories = ["Starters", "Main Course", "Desserts", "Wines"] as const;

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<"Starters" | "Main Course" | "Desserts" | "Wines">("Starters");

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] uppercase tracking-[4px] text-sm mb-3">THE EXPERIENCE</p>
          <h2 className="heading-font text-6xl md:text-7xl tracking-tighter text-white">
            Our Menu
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 border-b border-white/10 pb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 rounded-full
                ${activeCategory === category 
                  ? "bg-[#D4AF37] text-black" 
                  : "border border-white/30 text-white/70 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-x-16 gap-y-12"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="group border-b border-white/10 pb-8 last:border-none"
              >
                <div className="flex justify-between items-start gap-6">
                  <div className="flex-1">
                    <h3 className="heading-font text-2xl text-white group-hover:text-[#D4AF37] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-white/70 mt-3 leading-relaxed pr-8">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="text-right shrink-0">
                    <span className="text-[#D4AF37] font-medium text-xl tabular-nums">
                      {item.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <div className="text-center mt-20 text-white/50 text-sm max-w-md mx-auto">
          Menus are subject to seasonal change. Please inform our staff of any allergies or dietary requirements.
        </div>
      </div>
    </section>
  );
}