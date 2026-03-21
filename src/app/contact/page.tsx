"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-8 gold-text uppercase">
                Concierge
              </h1>
              <p className="text-gray-400 text-xl mb-12 leading-relaxed">
                Our bespoke concierge service is available to collectors and
                connoisseurs worldwide. Inquire about our timepieces or
                schedule a private viewing.
              </p>

              <div className="space-y-8">
                <div>
                  <h4 className="text-[#D4AF37] uppercase tracking-widest text-sm mb-2">Boutique Inquiries</h4>
                  <p className="text-2xl font-light">concierge@jacobandco.com</p>
                </div>
                <div>
                  <h4 className="text-[#D4AF37] uppercase tracking-widest text-sm mb-2">Global HQ</h4>
                  <p className="text-2xl font-light">48 East 57th Street, New York</p>
                </div>
                <div>
                  <h4 className="text-[#D4AF37] uppercase tracking-widest text-sm mb-2">Call Us</h4>
                  <p className="text-2xl font-light">+1 212 719 5887</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex-1">
            <motion.form
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-10 rounded-3xl border-[#D4AF37]/20 flex flex-col gap-6"
            >
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-[#D4AF37]/50 transition-colors outline-none"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-[#D4AF37]/50 transition-colors outline-none"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Subject</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-[#D4AF37]/50 transition-colors outline-none appearance-none"
                >
                  <option>General Inquiry</option>
                  <option>Private Viewing Request</option>
                  <option>Service & Repair</option>
                  <option>Collection Acquisition</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Your Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-[#D4AF37]/50 transition-colors outline-none resize-none"
                  placeholder="How can we assist you?"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-[#D4AF37] text-black font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-white transition-colors duration-500"
              >
                Send Inquiry
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </main>
  );
}
