"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  GraduationCap, 
  Heart, 
  Code2, 
  Rocket
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { AnimatedBackground } from "@/components/AnimatedBackground";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { value: "5+", label: "Projects" },
    { value: "3", label: "Hackathons" },
    { value: "10+", label: "Technologies" },
  ];

  const bentoCards = [
    {
      icon: GraduationCap,
      title: "Education",
      desc: "B.Tech in Computer Science student.",
      color: "bg-primary/10",
    },
    {
      icon: Heart,
      title: "Passion",
      desc: "Building intuitive user experiences.",
      color: "bg-accent/10",
    },
    {
      icon: Code2,
      title: "Tech Stack",
      desc: "MERN, Flutter, and Next.js expert.",
      color: "bg-primary/5",
    },
    {
      icon: Rocket,
      title: "Mission",
      desc: "Solving real-world problems with code.",
      color: "bg-accent/5",
    },
  ];

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-background selection:bg-primary/10 relative">
      <div className="absolute inset-0 z-0">
        <AnimatedBackground />
      </div>
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-24 overflow-hidden relative z-10">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-10 gap-12 lg:gap-20 items-center">
          
          {/* Left Column (40%) */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10px] font-bold tracking-widest text-primary uppercase">About Me</span>
              </div>

              {/* Heading */}
              <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]">
                Hello! I&apos;m <span className="gradient-text">Sravani</span>
              </h1>

              {/* Bio */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                A software developer dedicated to crafting exceptional digital products. 
                I bridge the gap between complex logic and seamless design.
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2">
                {["MERN Stack", "Flutter", "UI/UX Design"].map((tag) => (
                  <span 
                    key={tag} 
                    className="px-4 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl border border-border bg-card p-6 backdrop-blur-sm shadow-sm"
            >
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center md:text-left">
                    <div className="text-2xl font-serif font-bold text-foreground">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column (60%) */}
          <div className="lg:col-span-6 h-full min-h-[400px]">
            <div className="grid grid-cols-2 gap-4 h-full">
              {bentoCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="group relative rounded-3xl border border-border bg-card p-6 flex flex-col justify-between transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                  >
                    <div>
                      <div className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">{card.title}</h3>
                      <p className="text-sm text-muted-foreground leading-snug">
                        {card.desc}
                      </p>
                    </div>
                    {/* Decorative bottom element */}
                    <div className="mt-4 h-px w-8 bg-border group-hover:w-full group-hover:bg-primary/30 transition-all duration-500" />
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
