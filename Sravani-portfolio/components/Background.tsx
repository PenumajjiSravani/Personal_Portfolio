"use client";

import { motion } from "framer-motion";

export const Background = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-background">
    {/* Animated gradient meshes */}
    <motion.div
      animate={{
        x: [0, 150, 0],
        y: [0, 80, 0],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute top-0 right-0 h-[500px] w-[500px] bg-primary/20 opacity-40 blur-3xl"
    />
    
    <motion.div
      animate={{
        x: [0, -100, 0],
        y: [0, 100, 0],
      }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute bottom-0 left-0 h-[600px] w-[600px] bg-accent/20 opacity-30 blur-3xl"
    />
    
    <motion.div
      animate={{
        scale: [1, 1.3, 1],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 30,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 bg-secondary/40 opacity-20 blur-3xl"
    />
  </div>
);
