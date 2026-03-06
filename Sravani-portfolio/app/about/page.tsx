"use client";

import { motion } from "framer-motion";
import { Music, Palette, Code2, Heart, Sparkles, GraduationCap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Background } from "@/components/Background";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const passions = [
    {
      icon: Music,
      title: "Classical Arts",
      description: "Trained in classical dance and music, bringing rhythm to my logic. I believe creativity flows through every beat and movement.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Palette,
      title: "Visual Aesthetics",
      description: "Deeply passionate about UI design and creating visually stunning experiences that users love to interact with.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Code2,
      title: "Problem Solving",
      description: "Enthusiastic about solving complex problems with elegant code solutions. Every challenge is an opportunity to learn.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Heart,
      title: "User Experience",
      description: "Committed to crafting seamless experiences that put users first. Design is not just how it looks, but how it works.",
      gradient: "from-red-500 to-orange-500",
    },
  ];

  const journey = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Currently pursuing my degree with a focus on full-stack development and mobile technologies.",
      year: "2023 - Present",
    },
    {
      icon: Code2,
      title: "Development Journey",
      description: "Started with web development, expanded to mobile apps with Flutter, and now building full-stack applications.",
      year: "2023",
    },
    {
      icon: Sparkles,
      title: "Hackathons & Projects",
      description: "Won multiple hackathons and built real-world applications that solve genuine problems.",
      year: "2025 - 2026",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Background />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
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
              <span className="text-sm font-bold text-primary">ABOUT ME</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              Know More <br />
              <span className="gradient-text">About Me</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A passionate developer who believes in the perfect blend of{" "}
              <span className="text-primary font-semibold">technology</span>,{" "}
              <span className="text-secondary font-semibold">creativity</span>, and{" "}
              <span className="text-accent font-semibold">innovation</span>.
            </p>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-24 p-8 md:p-12 rounded-3xl glass-card"
          >
            <h2 className="text-3xl font-black mb-6">
              <span className="gradient-text">Hello! I&apos;m Sravani</span>
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a full-stack and mobile developer who loves creating digital experiences that are not only functional but also beautiful and intuitive. My journey into tech started with curiosity and has evolved into a passionate pursuit of excellence.
              </p>
              <p>
                Whether it&apos;s building a responsive web application with <span className="font-semibold text-foreground">React and Next.js</span>, crafting a mobile app with <span className="font-semibold text-foreground">Flutter</span>, or architecting backend systems with <span className="font-semibold text-foreground">Node.js and MongoDB</span>, I approach every project with dedication and attention to detail.
              </p>
              <p>
                Beyond code, I find inspiration in classical arts, visual design, and the endless possibilities that technology offers to make the world a better place.
              </p>
            </div>
          </motion.div>

          {/* Passions Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-24"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-black mb-12 text-center"
            >
              What Drives <span className="gradient-text">Me</span>
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {passions.map((passion) => {
                const Icon = passion.icon;
                return (
                  <motion.div
                    key={passion.title}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="p-8 rounded-2xl glass-card group cursor-pointer"
                  >
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${passion.gradient} mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {passion.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {passion.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Journey Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-24"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-black mb-12 text-center"
            >
              My <span className="gradient-text">Journey</span>
            </motion.h2>
            
            <div className="space-y-6">
              {journey.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={itemVariants}
                    whileHover={{ x: 10 }}
                    className="flex gap-6 p-6 rounded-2xl glass-card group cursor-pointer"
                  >
                    <div className="flex-shrink-0">
                      <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <span className="text-sm font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20"
          >
            <h2 className="text-3xl font-black mb-4">
              Let&apos;s <span className="gradient-text">Collaborate</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              I&apos;m always excited to work on innovative projects and collaborate with creative minds. Let&apos;s build something amazing together!
            </p>
            <motion.a
              href="mailto:contact@example.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-primary text-white font-black rounded-full hover:shadow-lg shadow-primary/20 transition-all"
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
