"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";

export const ProjectsSection = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div {...fadeInUp}>
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A selection of my recent work and contributions
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ProjectCard
            title="Club-X"
            period="Jan 2026 – Feb 2026"
            description="A centralized club and event management platform. Built role-based access control, QR-based attendance, and automated member approval workflows."
            tags={["Flutter", "Firebase", "Dart", "QR Scanner"]}
            link="#"
          />
          <ProjectCard
            title="TTA-Urban"
            period="Nov 2025 – Dec 2025"
            description="Full-stack grievance management system connecting citizens and officers. Features real-time tracking, SLA monitoring, and automated notifications."
            tags={["Next.js 14", "TypeScript", "Node.js", "MongoDB"]}
            link="#"
          />
        </div>
      </motion.div>
    </section>
  );
};
