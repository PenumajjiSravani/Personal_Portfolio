"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Award, 
  Trophy,
  Medal,
  Star,
  Sparkles,
  Calendar,
  MapPin,
  Target,
  Zap
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Background } from "@/components/Background";
import { Footer } from "@/components/Footer";

interface Achievement {
  title: string;
  organization: string;
  date: string;
  description: string;
  type: "winner" | "participant" | "certificate" | "award";
  icon: React.ComponentType<{ className?: string; size?: number }>;
  gradient: string;
  tags?: string[];
}

export default function AchievementsPage() {
  const achievements: Achievement[] = [
    {
      title: "Build Expo Hackathon",
      organization: "Tech Innovation Hub",
      date: "February 2026",
      description: "Won first place among 50+ teams for developing an innovative club management platform with advanced features and seamless UX.",
      type: "winner",
      icon: Trophy,
      gradient: "from-yellow-500 to-orange-500",
      tags: ["1st Place", "Flutter", "Firebase"],
    },
    {
      title: "CodeStorm Hackathon",
      organization: "Narishma Reddy College",
      date: "January 2026",
      description: "Participated in an intensive 24-hour hackathon focusing on developing solutions for real-world problems in education sector.",
      type: "participant",
      icon: Zap,
      gradient: "from-blue-500 to-cyan-500",
      tags: ["24-Hour", "Team Event"],
    },
    {
      title: "DevOps Workshop & Hackathon",
      organization: "GIR Technologies",
      date: "December 2025",
      description: "Completed comprehensive DevOps workshop and participated in hackathon implementing CI/CD pipelines and containerization.",
      type: "certificate",
      icon: Medal,
      gradient: "from-purple-500 to-pink-500",
      tags: ["Docker", "CI/CD", "Workshop"],
    },
    {
      title: "Full-Stack Development Certification",
      organization: "Online Learning Platform",
      date: "November 2025",
      description: "Completed extensive full-stack development course covering MERN stack, authentication, and deployment strategies.",
      type: "certificate",
      icon: Award,
      gradient: "from-green-500 to-emerald-500",
      tags: ["MERN Stack", "Certification"],
    },
    {
      title: "Best UI/UX Design",
      organization: "Design Sprint Competition",
      date: "October 2025",
      description: "Received recognition for exceptional user interface and experience design in a competitive design sprint challenge.",
      type: "award",
      icon: Star,
      gradient: "from-pink-500 to-rose-500",
      tags: ["Design", "UI/UX"],
    },
    {
      title: "Hackathon Finalist",
      organization: "Tech Fest 2025",
      date: "September 2025",
      description: "Reached finals among top 10 teams in a major tech fest, presenting a comprehensive solution for urban grievance management.",
      type: "participant",
      icon: Target,
      gradient: "from-indigo-500 to-purple-500",
      tags: ["Finalist", "Innovation"],
    },
  ];

  const stats = [
    { label: "Hackathons", value: "5+", icon: Zap },
    { label: "Wins & Awards", value: "3", icon: Trophy },
    { label: "Certifications", value: "4", icon: Award },
    { label: "Projects", value: "15+", icon: Target },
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "winner":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/30";
      case "award":
        return "bg-purple-500/10 text-purple-500 border-purple-500/30";
      case "certificate":
        return "bg-blue-500/10 text-blue-500 border-blue-500/30";
      default:
        return "bg-green-500/10 text-green-500 border-green-500/30";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "winner":
        return "WINNER";
      case "award":
        return "AWARD";
      case "certificate":
        return "CERTIFICATE";
      default:
        return "PARTICIPANT";
    }
  };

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
              <Trophy className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">RECOGNITION</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              My <span className="gradient-text">Achievements</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A journey of learning, competing, and growing through hackathons, certifications, and recognition.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            {stats.map((stat, index) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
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

          {/* Achievements Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {achievements.map((achievement) => {
              const AchievementIcon = achievement.icon;
              
              return (
                <motion.div
                  key={achievement.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="relative group rounded-3xl glass-card overflow-hidden hover:border-primary/30 transition-all"
                >
                  {/* Gradient Header */}
                  <div className={`h-2 bg-gradient-to-r ${achievement.gradient}`} />
                  
                  <div className="p-8">
                    {/* Icon and Badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${achievement.gradient} group-hover:scale-110 transition-transform`}>
                        <AchievementIcon className="w-8 h-8 text-white" />
                      </div>
                      
                      <div className={`px-3 py-1 rounded-full border font-bold text-xs ${getTypeColor(achievement.type)}`}>
                        {getTypeLabel(achievement.type)}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>

                    {/* Meta Information */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{achievement.organization}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{achievement.date}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {achievement.description}
                    </p>

                    {/* Tags */}
                    {achievement.tags && (
                      <div className="flex flex-wrap gap-2">
                        {achievement.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Hover Effect Overlay */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}
                  />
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
            <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-black mb-4">
              Always <span className="gradient-text">Striving</span> for Excellence
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Every achievement is a stepping stone to the next challenge. I&apos;m constantly learning, competing, and pushing boundaries.
            </p>
            <motion.a
              href="mailto:contact@example.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-primary text-white font-black rounded-full hover:shadow-lg shadow-primary/20 transition-all"
            >
              Let&apos;s Connect
            </motion.a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
