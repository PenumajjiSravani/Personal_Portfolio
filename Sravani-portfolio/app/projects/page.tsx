"use client";

import React, { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Github, 
  Code2,
  Sparkles,
  ArrowRight,
  Layers
} from "lucide-react";
import { LucideIcon } from "lucide-react";
import { Navbar } from "@/components/Navbar";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  features: string[];
  techStack: string[];
  link?: string;
  github?: string;
}

interface StatItem {
  label: string;
  value: number;
  icon: LucideIcon;
  suffix?: string;
}

// Animated Counter Component
const AnimatedCounter = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function ProjectsPage() {
  const projects: Project[] = [
    {
      id: 1,
      title: "Club-X",
      subtitle: "EDUCATIONAL PLATFORM",
      period: "Jan 2026 – Feb 2026",
      description: "A centralized club and event management platform for educational institutions. Built a comprehensive platform for managing college clubs, events, and member activities with role-based access control.",
      features: [
        "QR-based attendance system",
        "Role-based access control",
        "Automated member approval workflows",
        "Real-time event notifications",
        "Club analytics dashboard",
      ],
      techStack: ["Flutter", "Firebase", "Dart", "QR Scanner", "Cloud Firestore"],
      link: "https://github.com/PenumajjiSravani/club-x",
      github: "https://github.com/PenumajjiSravani/club-x",
    },
    {
      id: 2,
      title: "TTA-Urban",
      subtitle: "CIVIC ENGAGEMENT SYSTEM",
      period: "Nov 2025 – Dec 2025",
      description: "Full-stack grievance management system connecting citizens and municipal officers. A comprehensive platform that bridges the gap between citizens and government officials for efficient grievance resolution.",
      features: [
        "Real-time grievance tracking",
        "SLA monitoring and alerts",
        "Automated email notifications",
        "Geographic mapping of issues",
        "Analytics and reporting dashboard",
      ],
      techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "REST API"],
      link: "https://tta-urban.vercel.app/",
      github: "https://github.com/PenumajjiSravani/tta-urban",
    },
  ];

  const stats: StatItem[] = [
    { label: "PROJECTS", value: 5, icon: Code2 },
    { label: "TECHNOLOGIES", value: 20, icon: Layers },
    { label: "COMMITS", value: 500, icon: Github },
  ];

  const headerRef = React.useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Main Section with Clean Background */}
      <main 
        className="pt-32 pb-20 px-4 md:px-6 relative"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            {/* Pill Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-black tracking-widest text-primary">MY WORK</span>
            </motion.div>
            
            {/* Title */}
            <div className="mb-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-foreground">
                Featured
              </h1>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight gradient-text">
                Projects
              </h1>
            </div>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8 opacity-70">
              A collection of projects that showcase my skills in full-stack development, mobile apps, and creative problem-solving.
            </p>

            {/* Animated Gradient Line */}
            <motion.div
              initial={{ width: 0 }}
              animate={isHeaderInView ? { width: 200 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-1 mx-auto rounded-full bg-gradient-to-r from-primary/50 via-primary to-primary/50"
            />
          </motion.div>

          {/* Projects List - Vertical with large spacing */}
          <div className="space-y-32">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-32"
          >
            {/* Decorative gradient line above stats */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-16" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-0 lg:divide-x divide-border">
              {stats.map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="text-center px-6 group cursor-default"
                  >
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="inline-flex p-4 rounded-2xl bg-muted mb-4"
                    >
                      <StatIcon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <div className="text-5xl font-black mb-2 text-foreground">
                      <AnimatedCounter target={stat.value} />
                      {stat.suffix || '+'}
                    </div>
                    <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

// Project Card Component
const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = React.useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  const isEven = index % 2 === 1;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative"
    >
      {/* Giant Faded Number */}
      <motion.div
        initial={{ opacity: 0.2 }}
        animate={{ opacity: isHovered ? 0.6 : 0.2 }}
        transition={{ duration: 0.3 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 text-[12rem] md:text-[16rem] lg:text-[20rem] font-serif font-bold text-foreground/5 pointer-events-none select-none z-0"
        style={{ lineHeight: 1 }}
      >
        {String(project.id).padStart(2, '0')}
      </motion.div>

      {/* Content Container - Alternating Direction */}
      <div className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center relative z-10`}>
        
        {/* Left/Right Side - Content Panel */}
        <div className="flex-1 space-y-6">
          {/* Period Badge */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 20 : -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 20 : -20 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 border border-border rounded-full"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-primary rounded-full"
            />
            <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
          </motion.div>

          {/* Subtitle */}
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground -mt-2">
            {project.subtitle}
          </p>

          {/* Title with Animated Underline */}
          <div className="relative inline-block">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-2 text-foreground">
              {project.title}
            </h2>
            <motion.div
              initial={{ width: "40%" }}
              animate={{ width: isHovered ? "100%" : "40%" }}
              transition={{ duration: 0.3 }}
              className="h-1 bg-primary rounded-full"
            />
          </div>

          {/* Description */}
          <motion.p
            animate={{ opacity: isHovered ? 1 : 0.7 }}
            transition={{ duration: 0.3 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            {project.description}
          </motion.p>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Key Features
            </h3>
            <ul className="space-y-2">
              {project.features.map((feature, idx) => (
                <FeatureItem key={idx} feature={feature} delay={idx * 0.1} />
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:shadow-lg transition-all"
            >
              View Project
              <motion.div
                animate={{ x: isHovered ? 4 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </motion.a>
            
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center w-12 h-12 border-2 border-border rounded-xl hover:border-primary transition-all"
            >
              <Github className="w-5 h-5" />
            </motion.a>
          </div>
        </div>

        {/* Right/Left Side - Tech Stack Visualization */}
        <TechStackOrbit techStack={project.techStack} isHovered={isHovered} />
      </div>
    </motion.div>
  );
};

// Feature Item with Hover Animation
const FeatureItem = ({ feature, delay }: { feature: string; delay: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring", stiffness: 300 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="flex items-center gap-3 group cursor-default"
    >
      <motion.div
        animate={{ 
          width: isHovered ? 32 : 24,
          x: isHovered ? 12 : 0 
        }}
        transition={{ type: "spring", stiffness: 300 }}
        className="h-px bg-primary"
      />
      <span className="text-sm text-muted-foreground">{feature}</span>
    </motion.li>
  );
};

// Tech Stack Orbital Visualization
const TechStackOrbit = ({ techStack, isHovered }: { techStack: string[]; isHovered: boolean }) => {
  const baseRadius = 80;
  const hoverRadius = 110;
  const radius = isHovered ? hoverRadius : baseRadius;

  return (
    <div className="relative w-full lg:w-[400px] h-[400px] flex items-center justify-center">
      {/* Decorative Concentric Circles */}
      <motion.div
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 360 : 0,
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-64 h-64 border border-border/30 rounded-full"
      />
      <motion.div
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? -360 : 0,
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-44 h-44 border border-border/30 rounded-full"
      />

      {/* Center Pulsing Dot */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute w-3 h-3 bg-primary rounded-full z-10"
      />

      {/* Tech Stack Pills in Orbit */}
      {techStack.map((tech, index) => {
        const angle = (index / techStack.length) * 2 * Math.PI;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={tech}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
            animate={{
              x,
              y,
              scale: isHovered ? 1.1 : 1,
            }}
            whileHover={{ scale: 1.25 }}
            className="absolute"
            style={{
              left: '50%',
              top: '50%',
            }}
          >
            <div className="px-3 py-1.5 bg-card border border-border rounded-full text-xs font-mono font-semibold text-foreground whitespace-nowrap shadow-lg">
              {tech}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
