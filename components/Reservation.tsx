// src/components/Reservation.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
};

export default function Reservation() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1600));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const closeModal = () => {
    setIsSuccess(false);
    // Reset form
    setFormData({
      name: "", email: "", date: "", time: "", guests: "2", specialRequests: ""
    });
  };

  return (
    <section id="reservations" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] uppercase tracking-[4px] text-sm mb-3">EXCLUSIVE EXPERIENCE</p>
          <h2 className="heading-font text-6xl md:text-7xl tracking-tighter text-white">
            Reserve Your Table
          </h2>
          <p className="text-white/60 mt-4 max-w-md mx-auto">
            Limited seats available. Bookings are confirmed 48 hours in advance.
          </p>
        </div>

        <div className="bg-zinc-950 border border-white/10 rounded-3xl p-10 md:p-16">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm uppercase tracking-widest text-white/70 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#D4AF37] rounded-xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none transition-all"
                  placeholder="Alexandre Laurent"
                />
              </div>

              <div>
                <label className="block text-sm uppercase tracking-widest text-white/70 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#D4AF37] rounded-xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none transition-all"
                  placeholder="guest@lumina.com"
                />
                <p className="text-xs text-white/50 mt-2">
                  This is a UI demonstration only. No real reservation will be made.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <label className="block text-sm uppercase tracking-widest text-white/70 mb-2">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#D4AF37] rounded-xl px-6 py-4 text-white focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm uppercase tracking-widest text-white/70 mb-2">Time</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/20 focus:border-[#D4AF37] rounded-xl px-6 py-4 text-white focus:outline-none transition-all"
                >
                  <option value="">Select Time</option>
                  <option value="18:00">18:00</option>
                  <option value="18:30">18:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>

              <div>
                <label className="block text-sm uppercase tracking-widest text-white/70 mb-2">Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-black border border-white/20 focus:border-[#D4AF37] rounded-xl px-6 py-4 text-white focus:outline-none transition-all"
                >
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n} value={n}>{n} Guests</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm uppercase tracking-widest text-white/70 mb-2">Special Requests</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows={4}
                className="w-full bg-black border border-white/20 focus:border-[#D4AF37] rounded-2xl px-6 py-4 text-white placeholder:text-white/40 focus:outline-none transition-all resize-y"
                placeholder="Dietary requirements, anniversary celebration, etc."
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-8 py-6 bg-[#D4AF37] hover:bg-white text-black uppercase tracking-widest text-lg font-medium rounded-2xl transition-all disabled:opacity-70"
            >
              {isSubmitting ? "CONFIRMING RESERVATION..." : "CONFIRM RESERVATION"}
            </motion.button>
          </form>
        </div>
      </div>

      {/* Success Modal with Close Button */}
      <AnimatePresence>
        {isSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-zinc-950 border border-[#D4AF37]/50 rounded-3xl p-12 max-w-md w-full text-center relative"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl leading-none transition-colors"
              >
                ×
              </button>

              <div className="w-20 h-20 mx-auto mb-8 border-2 border-[#D4AF37] rounded-full flex items-center justify-center">
                <span className="text-5xl">✧</span>
              </div>
              
              <h3 className="heading-font text-4xl mb-4">Reservation Confirmed</h3>
              <p className="text-white/80 text-lg">
                Thank you. We look forward to welcoming you at Lumina.
              </p>
              <p className="text-[#D4AF37] mt-8 text-sm uppercase tracking-widest">
                {new Date().toLocaleDateString()}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}