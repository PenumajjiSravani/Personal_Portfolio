"use client";

import { motion } from "framer-motion";
import { Music, Palette } from "lucide-react";

export const AboutSection = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
          About <span className="gradient-text">Me</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Passions and interests that define who I am
        </p>
      </div>
      <motion.div {...fadeInUp}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 glass-card flex items-center gap-6">
            <div className="p-4 bg-primary/10 rounded-2xl">
              <Music className="text-primary" size={32} />
            </div>
            <div>
              <h4 className="font-black text-lg">Classical Arts</h4>
              <p className="text-muted-foreground text-sm">Trained in classical dance and music, bringing rhythm to my logic.</p>
            </div>
          </div>
          <div className="p-8 glass-card flex items-center gap-6">
            <div className="p-4 bg-secondary/10 rounded-2xl">
              <Palette className="text-secondary" size={32} />
            </div>
            <div>
              <h4 className="font-black text-lg">Visual Aesthetics</h4>
              <p className="text-muted-foreground text-sm">Deeply passionate about UI design and creating visually stunning experiences.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
