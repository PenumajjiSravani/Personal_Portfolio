"use client";

import { motion } from "framer-motion";
import { GraduationCap, Code2, Heart, Sparkles, Target } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import Image from "next/image";

export default function AboutPage() {

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 px-4 md:px-6 pt-20 pb-3 overflow-hidden flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          {/* Header with floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">ABOUT ME</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              Hello! I&apos;m <span className="gradient-text">Sravani</span>
            </h1>
          </motion.div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Large Profile Card - Spans 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-2 md:row-span-2 rounded-3xl glass-card p-4 md:p-4 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-primary/5 rounded-bl-[80px]" />
              
              <div className="flex flex-col md:flex-row gap-4 relative z-10 h-full">
                <div className="flex-shrink-0 flex items-center justify-center md:justify-start">
                  <div className="w-52 h-52 rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary/40 transition-colors shadow-lg">
                    <Image
                      src="/profile.png"
                      alt="Penumajji Sravani"
                      width={208}
                      height={208}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      style={{ objectPosition: 'center top' }}
                      priority
                    />
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col justify-center">
                  <h2 className="text-2xl md:text-3xl font-black mb-2 leading-tight">Full-Stack & Mobile Developer</h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-3">
                    A passionate developer who loves creating digital experiences that are both 
                    functional and beautiful. My journey into tech started with curiosity and has 
                    evolved into a dedicated pursuit of excellence.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-lg bg-secondary px-4 py-1.5 text-sm font-bold text-foreground">
                      MERN Stack
                    </span>
                    <span className="rounded-lg bg-secondary px-4 py-1.5 text-sm font-bold text-foreground">
                      Flutter
                    </span>
                    <span className="rounded-lg bg-secondary px-4 py-1.5 text-sm font-bold text-foreground">
                      UI/UX Design
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="rounded-3xl glass-card p-3 md:p-4 border-2 border-primary/10 hover:border-primary/30 transition-all flex flex-col justify-center"
            >
              <div className="p-2 rounded-xl bg-primary/10 w-fit mb-2">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-black mb-1.5">Education</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Pursuing degree with focus on software development and mobile technologies.
              </p>
            </motion.div>

            {/* Passion Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="rounded-3xl glass-card p-3 md:p-4 border-2 border-primary/10 hover:border-primary/30 transition-all flex flex-col justify-center"
            >
              <div className="p-2 rounded-xl bg-primary/10 w-fit mb-2">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-black mb-1.5">Passion</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Problem-solving and creating user-friendly interfaces that make an impact.
              </p>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="md:col-span-2 rounded-3xl glass-card p-3 md:p-4 flex flex-col justify-center"
            >
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="text-lg md:text-xl font-black">Quick Stats</h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black gradient-text mb-1">5+</div>
                  <div className="text-sm md:text-base text-muted-foreground font-semibold">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black gradient-text mb-1">3</div>
                  <div className="text-sm md:text-base text-muted-foreground font-semibold">Hackathons</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black gradient-text mb-1">10+</div>
                  <div className="text-sm md:text-base text-muted-foreground font-semibold">Technologies</div>
                </div>
              </div>
            </motion.div>

            {/* Tech Stack Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="rounded-3xl glass-card p-3 md:p-4 border-2 border-primary/10 hover:border-primary/30 transition-all flex flex-col justify-center"
            >
              <div className="p-2 rounded-xl bg-primary/10 w-fit mb-2">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg md:text-xl font-black mb-1.5">Tech Stack</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Specialized in building full-stack applications and cross-platform mobile apps.
              </p>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
