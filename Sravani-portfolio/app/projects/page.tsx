"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ExternalLink, 
  Github, 
  Calendar,
  Code2,
  Sparkles,
  ArrowRight,
  Layers,
  Smartphone,
  Globe,
  Zap
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Background } from "@/components/Background";
import { Footer } from "@/components/Footer";

interface Project {
  title: string;
  period: string;
  description: string;
  longDescription: string;
  tags: string[];
  features: string[];
  link?: string;
  github?: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
}

export default function ProjectsPage() {
  const projects: Project[] = [
    {
      title: "Club-X",
      period: "Jan 2026 – Feb 2026",
      description: "A centralized club and event management platform for educational institutions.",
      longDescription: "Built a comprehensive platform for managing college clubs, events, and member activities with role-based access control.",
      tags: ["Flutter", "Firebase", "Dart", "QR Scanner", "Cloud Firestore"],
      features: [
        "QR-based attendance system",
        "Role-based access control",
        "Automated member approval workflows",
        "Real-time event notifications",
        "Club analytics dashboard",
      ],
      gradient: "from-blue-500 to-cyan-500",
      icon: Smartphone,
      link: "#",
      github: "#",
    },
    {
      title: "TTA-Urban",
      period: "Nov 2025 – Dec 2025",
      description: "Full-stack grievance management system connecting citizens and municipal officers.",
      longDescription: "A comprehensive platform that bridges the gap between citizens and government officials for efficient grievance resolution.",
      tags: ["Next.js 14", "TypeScript", "Node.js", "MongoDB", "REST API"],
      features: [
        "Real-time grievance tracking",
        "SLA monitoring and alerts",
        "Automated email notifications",
        "Geographic mapping of issues",
        "Analytics and reporting dashboard",
      ],
      gradient: "from-purple-500 to-pink-500",
      icon: Globe,
      link: "#",
      github: "#",
    },
    {
      title: "E-Commerce Platform",
      period: "Sep 2025 – Oct 2025",
      description: "Modern e-commerce solution with payment integration and inventory management.",
      longDescription: "Full-featured online store with shopping cart, payment processing, and admin dashboard.",
      tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
      features: [
        "Secure payment processing",
        "Product search and filters",
        "Shopping cart management",
        "Order tracking system",
        "Admin inventory control",
      ],
      gradient: "from-green-500 to-emerald-500",
      icon: Layers,
      link: "#",
    },
    {
      title: "Task Management App",
      period: "Aug 2025",
      description: "Collaborative task management tool with real-time updates and team features.",
      longDescription: "A productivity app for teams to organize tasks, track progress, and collaborate effectively.",
      tags: ["React", "Firebase", "Tailwind CSS", "Drag & Drop"],
      features: [
        "Real-time collaboration",
        "Drag-and-drop interface",
        "Task assignments",
        "Progress tracking",
        "File attachments",
      ],
      gradient: "from-orange-500 to-red-500",
      icon: Zap,
      link: "#",
    },
    {
      title: "Weather Dashboard",
      period: "Jul 2025",
      description: "Beautiful weather application with detailed forecasts and location-based updates.",
      longDescription: "An elegant weather app that provides accurate forecasts with stunning visuals.",
      tags: ["Next.js", "OpenWeather API", "TypeScript", "Framer Motion"],
      features: [
        "7-day weather forecast",
        "Location-based updates",
        "Weather alerts",
        "Beautiful animations",
        "Dark/Light themes",
      ],
      gradient: "from-cyan-500 to-blue-500",
      icon: Globe,
      link: "#",
      github: "#",
    },
    {
      title: "Portfolio Builder",
      period: "Jun 2025",
      description: "No-code platform for developers to create stunning portfolio websites.",
      longDescription: "An intuitive platform that helps developers showcase their work without coding.",
      tags: ["React", "Node.js", "PostgreSQL", "AWS S3"],
      features: [
        "Drag-and-drop builder",
        "Multiple templates",
        "Custom domain support",
        "SEO optimization",
        "Analytics integration",
      ],
      gradient: "from-pink-500 to-rose-500",
      icon: Code2,
      link: "#",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Background />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">MY WORK</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A collection of projects that showcase my skills in full-stack development, mobile apps, and creative problem-solving.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {projects.map((project) => {
              const ProjectIcon = project.icon;
              
              return (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-3xl glass-card overflow-hidden hover:border-primary/30 transition-all"
                >
                  {/* Gradient Header */}
                  <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                  
                  <div className="p-8">
                    {/* Icon and Period */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${project.gradient} group-hover:scale-110 transition-transform`}>
                        <ProjectIcon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{project.period}</span>
                      </div>
                    </div>

                    {/* Title and Description */}
                    <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.longDescription}
                    </p>

                    {/* Features List */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {project.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      {project.link && (
                        <motion.a
                          href={project.link}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Project
                        </motion.a>
                      )}
                      {project.github && (
                        <motion.a
                          href={project.github}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-6 py-3 glass-card font-bold rounded-xl hover:border-primary/30 transition-all flex items-center justify-center gap-2"
                        >
                          <Github className="w-4 h-4" />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: "Projects Completed", value: "15+", icon: Code2 },
              { label: "Technologies Used", value: "20+", icon: Layers },
              { label: "Code Commits", value: "500+", icon: Github },
              { label: "Happy Clients", value: "10+", icon: Sparkles },
            ].map((stat, index) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 rounded-2xl glass-card text-center group cursor-pointer"
                >
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <StatIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-4xl font-black mb-2 gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20"
          >
            <h2 className="text-3xl font-black mb-4">
              Have a <span className="gradient-text">Project Idea?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let&apos;s collaborate and bring your vision to life. I&apos;m always excited to work on innovative projects!
            </p>
            <motion.a
              href="mailto:contact@example.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-primary text-white font-black rounded-full hover:shadow-lg shadow-primary/20 transition-all"
            >
              Start a Project
            </motion.a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
