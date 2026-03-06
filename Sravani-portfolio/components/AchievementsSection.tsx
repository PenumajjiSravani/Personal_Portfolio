"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

export const AchievementsSection = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <section id="achievements" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
          <span className="gradient-text">Achievements</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Recognition and awards that highlight my journey
        </p>
      </div>
      <motion.div {...fadeInUp}>
        <div className="space-y-4">
          {[
            { title: "Winner - Build Expo Hackathon", detail: "Winning certificate for project excellence.", isWinner: true },
            { title: "CodeStorm Hackathon (2025)", detail: "Narishma Reddy College.", isWinner: false },
            { title: "DevOps Workshop & Hackathon", detail: "GIR technologies.", isWinner: false }
          ].map((item, idx) => (
            <div key={idx} className="p-6 glass-card group relative">
              {item.isWinner && (
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-xs font-black text-primary">WINNER</span>
                </div>
              )}
              <h4 className="font-bold text-lg group-hover:text-primary transition-colors pr-24">{item.title}</h4>
              <p className="text-muted-foreground text-sm">{item.detail}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
