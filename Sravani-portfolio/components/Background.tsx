"use client";

import { motion } from "framer-motion";

export const Background = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#FEFBED]">
    {/* Decorative circles without blur - clean, flat design */}
    <motion.div
      animate={{
        scale: [1, 1.1, 1],
        x: [0, 30, 0],
        y: [0, 20, 0],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute top-10 left-1/4 w-96 h-96 bg-[#D0C8B3] rounded-full opacity-60"
    />
    <motion.div
      animate={{
        scale: [1, 1.15, 1],
        x: [0, -30, 0],
        y: [0, -30, 0],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute bottom-20 right-1/4 w-80 h-80 bg-[#99917A]/20 rounded-full opacity-50"
    />
    <motion.div
      animate={{
        scale: [1, 1.08, 1],
        x: [0, 20, 0],
        y: [0, -40, 0],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute top-1/2 right-1/3 w-72 h-72 bg-[#7A6E57]/10 rounded-full opacity-40"
    />
  </div>
);
