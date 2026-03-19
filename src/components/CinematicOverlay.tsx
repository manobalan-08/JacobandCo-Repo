"use client";

import React from "react";
import { motion, useTransform, MotionValue } from "framer-motion";

interface CinematicOverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function CinematicOverlay({ scrollYProgress }: CinematicOverlayProps) {

  // Intro (Frames 0-10)
  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.12], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.12], [0, -60]);
  const pointer1 = useTransform(opacity1, v => v > 0.05 ? "auto" : "none");
  
  // Feature 1: Top Left (Frames 12-25)
  const opacity2 = useTransform(scrollYProgress, [0.13, 0.18, 0.28, 0.33], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.13, 0.18, 0.28, 0.33], [40, 0, 0, -40]);
  const pointer2 = useTransform(opacity2, v => v > 0.05 ? "auto" : "none");
  
  // Feature 2: Bottom Right (Frames 28-42)
  const opacity3 = useTransform(scrollYProgress, [0.33, 0.38, 0.48, 0.53], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.33, 0.38, 0.48, 0.53], [40, 0, 0, -40]);
  const pointer3 = useTransform(opacity3, v => v > 0.05 ? "auto" : "none");
  
  // Feature 3: Bottom Left (Frames 45-60)
  const opacity4 = useTransform(scrollYProgress, [0.53, 0.58, 0.68, 0.73], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.53, 0.58, 0.68, 0.73], [40, 0, 0, -40]);
  const pointer4 = useTransform(opacity4, v => v > 0.05 ? "auto" : "none");
  
  // Feature 4: Top Right (Frames 62-75)
  const opacity5 = useTransform(scrollYProgress, [0.73, 0.78, 0.88, 0.92], [0, 1, 1, 0]);
  const y5 = useTransform(scrollYProgress, [0.73, 0.78, 0.88, 0.92], [40, 0, 0, -40]);
  const pointer5 = useTransform(opacity5, v => v > 0.05 ? "auto" : "none");

  // Outro (Frames 76-80)
  const opacity6 = useTransform(scrollYProgress, [0.93, 0.96], [0, 1]);
  const y6 = useTransform(scrollYProgress, [0.93, 0.98], [40, 0]);
  const pointer6 = useTransform(opacity6, v => v > 0.05 ? "auto" : "none");

  return (
    <div className="absolute inset-0 pointer-events-none p-8 md:p-16 overflow-hidden">
      
      {/* Intro */}
      <motion.div 
        style={{ opacity: opacity1, y: y1, pointerEvents: pointer1 as any }}
        className="text-content absolute top-[20%] left-8 md:left-24 max-w-xl text-white"
      >
        <h1 className="text-5xl md:text-7xl font-extralight tracking-[0.15em] mb-4 text-[#D4AF37] drop-shadow-2xl">
          ASTRONOMIA
        </h1>
        <div className="w-16 h-[1px] bg-[#D4AF37] mb-6 opacity-80"></div>
        <p className="text-sm md:text-base text-gray-200 font-light tracking-[0.2em] leading-relaxed uppercase">
          The Universe on your Wrist
        </p>
      </motion.div>

      {/* Feature 1: The Tourbillon (Top Left) */}
      <motion.div 
        style={{ opacity: opacity2, y: y2, pointerEvents: pointer2 as any }}
        className="text-content absolute top-1/4 left-8 md:left-20 max-w-sm text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#D4AF37] font-light text-xl">01</span>
          <div className="h-[1px] bg-white/30 flex-1"></div>
        </div>
        <h2 className="text-lg md:text-xl font-light tracking-[0.1em] mb-4 text-[#D4AF37] uppercase">
          Gravitational Tourbillon
        </h2>
        <p className="text-xs md:text-sm text-gray-300 font-light leading-loose text-justify">
          A mesmerizing double-axis flying tourbillon. The carriage rotates on its first axis in 60 seconds, and on its second axis in 5 minutes, defying gravity from every conceivable angle.
        </p>
      </motion.div>

      {/* Feature 2: Magnesium Globe (Bottom Right) */}
      <motion.div 
        style={{ opacity: opacity3, y: y3, pointerEvents: pointer3 as any }}
        className="text-content absolute bottom-1/4 right-8 md:right-20 max-w-sm text-right text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] bg-white/30 flex-1"></div>
          <span className="text-[#D4AF37] font-light text-xl">02</span>
        </div>
        <h2 className="text-lg md:text-xl font-light tracking-[0.1em] mb-4 text-[#D4AF37] uppercase">
          Magnesium Globe
        </h2>
        <p className="text-xs md:text-sm text-gray-300 font-light leading-loose text-justify" style={{ textAlignLast: 'right' }}>
          Hand-painted and perfectly weighted, the magnesium-lacquered Earth globe rotates uniformly on its own axis every 60 seconds, perfectly echoing the tourbillon’s rhythm.
        </p>
      </motion.div>

      {/* Feature 3: The Diamond Moon (Bottom Left) */}
      <motion.div 
        style={{ opacity: opacity4, y: y4, pointerEvents: pointer4 as any }}
        className="text-content absolute bottom-1/4 left-8 md:left-20 max-w-sm text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[#D4AF37] font-light text-xl">03</span>
          <div className="h-[1px] bg-white/30 flex-1"></div>
        </div>
        <h2 className="text-lg md:text-xl font-light tracking-[0.1em] mb-4 text-[#D4AF37] uppercase">
          The Jacob-Cut Diamond
        </h2>
        <p className="text-xs md:text-sm text-gray-300 font-light leading-loose text-justify">
          A brilliant 1-carat, 288-facet spherical diamond represents the moon. Capturing every ray of light, it rotates infinitely, creating an unparalleled celestial reflection.
        </p>
      </motion.div>

      {/* Feature 4: Time Display (Top Right) */}
      <motion.div 
        style={{ opacity: opacity5, y: y5, pointerEvents: pointer5 as any }}
        className="text-content absolute top-1/4 right-8 md:right-20 max-w-sm text-right text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] bg-white/30 flex-1"></div>
          <span className="text-[#D4AF37] font-light text-xl">04</span>
        </div>
        <h2 className="text-lg md:text-xl font-light tracking-[0.1em] mb-4 text-[#D4AF37] uppercase">
          Differential Dial
        </h2>
        <p className="text-xs md:text-sm text-gray-300 font-light leading-loose text-justify" style={{ textAlignLast: 'right' }}>
          Thanks to a patented differential gear system, the time display always remains perfectly upright (12/6 orientation) while organically sweeping around the central axis.
        </p>
      </motion.div>

      {/* Outro */}
      <motion.div 
        style={{ opacity: opacity6, y: y6, pointerEvents: pointer6 as any }}
        className="text-content absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40 backdrop-blur-sm"
      >
        <h1 className="text-5xl md:text-7xl font-extralight tracking-[0.2em] mb-12 text-center bg-clip-text text-transparent bg-gradient-to-b from-[#FFF] to-[#D4AF37]">
          BEYOND TIME.
        </h1>
        <a 
          href="https://jacobandco.com/timepieces/astronomia-solar-zodiac/zodiac-baguette"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-12 py-4 border border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-700 tracking-[0.4em] text-sm uppercase text-[#D4AF37] cursor-pointer cursor-luxury"
        >
          Inquire Now
        </a>
      </motion.div>

    </div>
  );
}
