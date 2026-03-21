"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Position for the central dot (tight tracking)
  const dotX = useSpring(0, { stiffness: 1000, damping: 50 });
  const dotY = useSpring(0, { stiffness: 1000, damping: 50 });

  // Position for the outer ring (laggy, fluid tracking)
  const ringX = useSpring(0, { stiffness: 150, damping: 20 });
  const ringY = useSpring(0, { stiffness: 150, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);

      const target = e.target as HTMLElement;
      const isClickable = 
        window.getComputedStyle(target).cursor === "pointer" || 
        target.tagName.toLowerCase() === "button" || 
        target.tagName.toLowerCase() === "a" ||
        target.closest('.text-content') ||
        target.closest('.glass') ||
        target.classList.contains('gold-text');
      
      setIsHovering(!!isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [dotX, dotY, ringX, ringY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Central Solid Dot */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#D4AF37] rounded-full pointer-events-none z-[999]"
        animate={{ scale: isHovering ? 2 : 1 }}
      />

      {/* Trailing Luxury Ring */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        className="fixed top-0 left-0 w-10 h-10 border-[0.5px] border-[#D4AF37]/60 rounded-full pointer-events-none z-[998] flex items-center justify-center overflow-hidden"
        animate={{
          scale: isHovering ? 1.8 : 1,
          borderColor: isHovering ? "rgba(212, 175, 55, 1)" : "rgba(212, 175, 55, 0.4)",
          backgroundColor: isHovering ? "rgba(212, 175, 55, 0.05)" : "rgba(212, 175, 55, 0)",
        }}
      >
        {/* Subtle inner pulse only on hover */}
        {isHovering && (
           <motion.div 
             initial={{ opacity: 0, scale: 0 }}
             animate={{ opacity: 0.2, scale: 1 }}
             className="w-full h-full bg-[#D4AF37] rounded-full"
           />
        )}
      </motion.div>

      {/* Hover "magnetic" effect - optional glow */}
      {isHovering && (
        <motion.div
          style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
          className="fixed top-0 left-0 w-24 h-24 bg-[#D4AF37]/10 blur-3xl rounded-full pointer-events-none z-[997]"
        />
      )}
    </>
  );
}

