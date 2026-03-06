"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database, Layers } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Skill {
  name: string;
  icon: LucideIcon;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const SkillBadgeItem = ({ skill, index }: { skill: Skill; index: number }) => {
  const Icon = skill.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex items-center gap-3 px-5 py-3 bg-linear-to-r from-background to-muted/50 border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all cursor-default"
    >
      <Icon className="w-5 h-5 text-primary" />
      <span className="font-semibold text-foreground">{skill.name}</span>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", icon: Layers },
        { name: "Next.js", icon: Layers },
        { name: "Flutter", icon: Layers },
        { name: "Tailwind CSS", icon: Layers },
        { name: "TypeScript", icon: Code2 },
        { name: "HTML & CSS", icon: Layers },
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", icon: Server },
        { name: "Express.js", icon: Server },
        { name: "REST APIs", icon: Server },
        { name: "Firebase", icon: Server },
        { name: "JWT Auth", icon: Server },
      ]
    },
    {
      title: "Database & Storage",
      skills: [
        { name: "MongoDB", icon: Database },
        { name: "SQL", icon: Database },
        { name: "Firestore", icon: Database },
        { name: "PostgreSQL", icon: Database },
      ]
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Git & GitHub", icon: Code2 },
        { name: "Docker", icon: Code2 },
        { name: "Vercel", icon: Code2 },
        { name: "VS Code", icon: Code2 },
        { name: "Postman", icon: Code2 },
      ]
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Technologies and tools I work with to build modern applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                {category.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadgeItem key={skill.name} skill={skill} index={skillIndex} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
