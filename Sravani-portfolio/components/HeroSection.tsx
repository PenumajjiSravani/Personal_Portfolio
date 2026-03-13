"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 px-6">
      <div className="max-w-7xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-[10px] font-black tracking-widest text-primary"
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            OPEN FOR INTERNSHIP OPPORTUNITIES
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Section - Left Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="order-2 lg:order-1 flex justify-center"
            >
              <div className="relative w-full max-w-md aspect-square">
                <Image
                  src="/profile.png"
                  alt="Penumajji Sravani"
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                />
              </div>
            </motion.div>

            {/* Content Section - Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-[0.9] text-foreground">
                Penumajji <br />
                <span className="gradient-text">Sravani</span>
              </h1>

              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-xl leading-relaxed font-medium mb-8">
                Full-Stack & Mobile Developer specializing in
                <span className="text-foreground font-bold"> MERN</span> and
                <span className="text-foreground font-bold"> Flutter</span>.
                Designing seamless user experiences and robust architectures.
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                <a href="#contact" className="flex items-center gap-2 rounded-full bg-primary px-10 py-4 font-black text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:shadow-primary/30">
                  <Mail size={18} /> GET IN TOUCH
                </a>
                <div className="flex gap-3">
                  <a href="https://www.linkedin.com/in/penumajjisravani" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-full hover:scale-105 transition-all border border-border hover:border-primary/50 shadow-md">
                    <Linkedin size={20} className="text-foreground" />
                  </a>
                  <a href="https://github.com/PenumajjiSravani" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-full hover:scale-105 transition-all border border-border hover:border-primary/50 shadow-md">
                    <Github size={20} className="text-foreground" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
