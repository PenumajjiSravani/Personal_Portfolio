"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Code2, Smartphone, Database } from "lucide-react";
import Image from "next/image";

export const HeroSection = () => {
  const features = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building scalable web applications with modern frameworks",
      bgColor: "bg-secondary",
      iconColor: "text-primary",
      borderColor: "border-border",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Creating cross-platform applications with Flutter",
      bgColor: "bg-primary/10",
      iconColor: "text-primary",
      borderColor: "border-border",
    },
    {
      icon: Database,
      title: "Backend Systems",
      description: "Designing APIs and database architectures",
      bgColor: "bg-accent/15",
      iconColor: "text-foreground",
      borderColor: "border-border",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-background px-6 pb-20 pt-28"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-5 py-2.5 text-xs font-bold tracking-widest text-muted-foreground"
            >
              <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              OPEN FOR INTERNSHIP OPPORTUNITIES
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6 font-serif text-6xl leading-[0.9] tracking-tight text-foreground sm:text-7xl lg:text-8xl"
            >
              Penumajji <br />
              <span className="gradient-text">Sravani</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-10 max-w-xl text-xl font-medium leading-relaxed text-muted-foreground sm:text-2xl"
            >
              Full-Stack & Mobile Developer specializing in{" "}
              <span className="font-semibold text-primary">MERN</span> and{" "}
              <span className="font-semibold text-foreground">Flutter</span>. Crafting
              seamless digital experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-full border border-primary bg-primary px-10 py-4 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:shadow-xl"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <Mail size={18} /> GET IN TOUCH
              </motion.a>

              <div className="flex gap-3">
                <motion.a
                  href="https://www.linkedin.com/in/penumajjisravani"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="rounded-full border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/60"
                >
                  <Linkedin size={20} className="text-primary" />
                </motion.a>
                <motion.a
                  href="https://github.com/PenumajjiSravani"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="rounded-full border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/60"
                >
                  <Github size={20} className="text-foreground" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[450px] lg:h-[450px]">
              {/* Image Container */}
              <div className="absolute inset-0 rounded-full border-4 border-card overflow-hidden shadow-2xl bg-card">
                <Image
                  src="/profile.png"
                  alt="Penumajji Sravani"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 15%' }}
                  priority
                  unoptimized
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
