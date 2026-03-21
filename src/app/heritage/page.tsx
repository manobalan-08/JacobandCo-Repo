"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HeritagePage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-24"
        >
          <span className="text-[#D4AF37] uppercase tracking-[0.5em] text-sm block mb-4">
            Our Story
          </span>
          <h1 className="text-5xl md:text-8xl font-bold mb-8 gold-text">
            Inspired by the Impossible
          </h1>
        </motion.div>

        <div className="space-y-32">
          <section className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold mb-6">The Vision of Jacob Arabo</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                For more than thirty years, Jacob & Co. has created revolutionary
                timepieces and jewelry. Jacob Arabo's passion for the
                extraordinary has redefined the luxury landscape, blending
                Swiss horological excellence with a fearless creative spirit.
              </p>
            </motion.div>
            <div className="flex-1 aspect-square glass rounded-full overflow-hidden flex items-center justify-center p-8">
               <div className="w-full h-full bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-8xl">
                J
               </div>
            </div>
          </section>

          <section className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold mb-6">Horological Mastery</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                Every Jacob & Co. watch is a feat of engineering. From the
                multiaxial tourbillons of the Astronomia to the mechanical
                marvel of the Bugatti Chiron, we push the boundaries of what is
                mechanically possible on the human wrist.
              </p>
            </motion.div>
             <div className="flex-1 aspect-video glass rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1547996160-81dfa1660d2d?q=80&w=1000" 
                  className="w-full h-full object-cover opacity-60"
                  alt="Watch Movement"
                />
             </div>
          </section>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-16 glass rounded-3xl text-center border-[#D4AF37]/10"
          >
            <h2 className="text-4xl font-bold mb-8 gold-text uppercase tracking-widest">
              Creativity Without Limits
            </h2>
            <p className="text-xl text-gray-300 italic">
              "I wanted to create something that would make people stop and stare.
              Something that seemed impossible, but was brought to life through
              craftsmanship."
            </p>
            <div className="mt-8 text-[#D4AF37]">— Jacob Arabo</div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
