"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Server, 
  Database, 
  Layers, 
  Globe,
  Smartphone,
  Terminal,
  Palette,
  Zap,
  GitBranch
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Background } from "@/components/Background";
import { Footer } from "@/components/Footer";
import { LucideIcon } from "lucide-react";

interface Skill {
  name: string;
  icon: LucideIcon;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  gradient: string;
  skills: Skill[];
}

export default function SkillsPage() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend Development",
      icon: Globe,
      gradient: "from-blue-500 to-cyan-500",
      skills: [
        { name: "React.js", icon: Layers, level: 90, color: "bg-blue-500" },
        { name: "Next.js", icon: Layers, level: 85, color: "bg-gray-800" },
        { name: "TypeScript", icon: Code2, level: 80, color: "bg-blue-600" },
        { name: "Tailwind CSS", icon: Palette, level: 95, color: "bg-cyan-500" },
        { name: "HTML & CSS", icon: Layers, level: 95, color: "bg-orange-500" },
        { name: "Framer Motion", icon: Zap, level: 75, color: "bg-purple-500" },
      ],
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      gradient: "from-purple-500 to-pink-500",
      skills: [
        { name: "Flutter", icon: Smartphone, level: 88, color: "bg-blue-400" },
        { name: "Dart", icon: Code2, level: 85, color: "bg-blue-600" },
        { name: "Firebase", icon: Server, level: 80, color: "bg-orange-400" },
        { name: "Android SDK", icon: Smartphone, level: 70, color: "bg-green-500" },
      ],
    },
    {
      title: "Backend Development",
      icon: Server,
      gradient: "from-green-500 to-emerald-500",
      skills: [
        { name: "Node.js", icon: Server, level: 85, color: "bg-green-600" },
        { name: "Express.js", icon: Server, level: 85, color: "bg-gray-700" },
        { name: "REST APIs", icon: Server, level: 90, color: "bg-blue-500" },
        { name: "JWT Auth", icon: Server, level: 80, color: "bg-purple-500" },
        { name: "Socket.io", icon: Zap, level: 70, color: "bg-black" },
      ],
    },
    {
      title: "Database & Storage",
      icon: Database,
      gradient: "from-orange-500 to-red-500",
      skills: [
        { name: "MongoDB", icon: Database, level: 85, color: "bg-green-600" },
        { name: "PostgreSQL", icon: Database, level: 75, color: "bg-blue-700" },
        { name: "SQL", icon: Database, level: 80, color: "bg-blue-500" },
        { name: "Firestore", icon: Database, level: 80, color: "bg-orange-400" },
      ],
    },
    {
      title: "DevOps & Tools",
      icon: Terminal,
      gradient: "from-pink-500 to-rose-500",
      skills: [
        { name: "Git & GitHub", icon: GitBranch, level: 90, color: "bg-gray-800" },
        { name: "Docker", icon: Terminal, level: 70, color: "bg-blue-500" },
        { name: "Vercel", icon: Terminal, level: 85, color: "bg-black" },
        { name: "VS Code", icon: Code2, level: 95, color: "bg-blue-600" },
        { name: "Postman", icon: Terminal, level: 85, color: "bg-orange-500" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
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
              <Code2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">TECHNICAL EXPERTISE</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              My <span className="gradient-text">Skills</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive toolkit of technologies and frameworks I use to build modern, scalable applications.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {skillCategories.map((category, catIndex) => {
              const CategoryIcon = category.icon;
              
              return (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className="p-8 rounded-3xl glass-card group hover:border-primary/30 transition-all"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${category.gradient}`}>
                      <CategoryIcon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black group-hover:text-primary transition-colors">
                        {category.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {category.skills.length} technologies
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => {
                      const SkillIcon = skill.icon;
                      
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                          className="group/skill"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <SkillIcon className="w-5 h-5 text-primary" />
                              <span className="font-semibold text-foreground">
                                {skill.name}
                              </span>
                            </div>
                            <span className="text-sm font-bold text-primary">
                              {skill.level}%
                            </span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{
                                duration: 1,
                                delay: catIndex * 0.1 + skillIndex * 0.05 + 0.2,
                                ease: "easeOut",
                              }}
                              className={`h-full ${skill.color} rounded-full relative`}
                            >
                              <motion.div
                                animate={{
                                  x: [0, 100, 0],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                              />
                            </motion.div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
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
              { label: "Technologies", value: "20+", icon: Code2 },
              { label: "Projects Built", value: "15+", icon: Layers },
              { label: "Years Learning", value: "2+", icon: Zap },
              { label: "Hackathons", value: "5+", icon: GitBranch },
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
              Always <span className="gradient-text">Learning</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Technology evolves rapidly, and I&apos;m committed to continuous learning and staying updated with the latest trends and best practices.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
