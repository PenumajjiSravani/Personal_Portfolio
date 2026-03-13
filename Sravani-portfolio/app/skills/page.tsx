"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { 
  Monitor, 
  Server, 
  Smartphone,
  Code2,
  Database,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { LucideIcon } from "lucide-react";

interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  skills: string[];
}

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState("frontend");

  const skillCategories: SkillCategory[] = [
    {
      id: "frontend",
      title: "Frontend",
      shortTitle: "Frontend",
      icon: Monitor,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    },
    {
      id: "backend",
      title: "Backend",
      shortTitle: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "Socket.io"],
    },
    {
      id: "database",
      title: "Database",
      shortTitle: "Database",
      icon: Database,
      skills: ["MongoDB", "PostgreSQL", "SQL", "Cloudinary", "Firestore"],
    },
    {
      id: "mobile",
      title: "Mobile",
      shortTitle: "Mobile",
      icon: Smartphone,
      skills: ["Flutter", "Dart", "Firebase", "Android SDK"],
    },
    {
      id: "devtools",
      title: "DevTools",
      shortTitle: "DevTools",
      icon: Code2,
      skills: ["Git & GitHub", "VS Code", "Docker", "Vercel", "Postman"],
    },
  ];

  const currentCategory = skillCategories.find(cat => cat.id === selectedCategory) || skillCategories[0];
  const CategoryIcon = currentCategory.icon;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-foreground">
              Technical <span className="gradient-text">Expertise</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Proficient in modern technologies and frameworks for building robust applications
            </p>
          </motion.div>

          {/* Skills Section with Category Selector */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left: Category List */}
            <div className="w-full lg:w-auto overflow-x-auto lg:overflow-visible">
              <div className="flex lg:flex-col gap-0 min-w-max lg:min-w-0">
                {skillCategories.map((category, index) => {
                  const Icon = category.icon;
                  const isActive = selectedCategory === category.id;
                  
                  return (
                    <motion.button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      whileTap={{ scale: 0.98 }}
                      className={`flex items-center gap-3 px-6 py-4 transition-colors ${
                        isActive
                          ? "rounded-l-xl bg-primary text-primary-foreground lg:rounded-r-none"
                          : "bg-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span className={`text-sm font-semibold ${isActive ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="w-5 h-5" />
                      <span className="font-semibold whitespace-nowrap">{category.shortTitle}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected Category Details */}
            <div className="flex-1 w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-3xl border border-border/30 bg-card p-10 shadow-lg"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 rounded-2xl bg-primary text-primary-foreground">
                      <CategoryIcon className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="mb-1 text-3xl font-bold text-foreground">
                        {currentCategory.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {currentCategory.skills.length} technologies
                      </p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {currentCategory.skills.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ delay: index * 0.05 }}
                        className="cursor-pointer rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  {/* Pagination Dots */}
                  <div className="flex gap-2 justify-start">
                    {skillCategories.map((category, index) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`h-2 rounded-full transition-all ${
                          selectedCategory === category.id
                            ? "w-8 bg-primary"
                            : "w-2 bg-border hover:bg-muted-foreground/60"
                        }`}
                        aria-label={`Go to ${category.title}`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
