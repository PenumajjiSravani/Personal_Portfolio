"use client";

import { motion } from "framer-motion";
import { Award, Target, Trophy, Zap } from "lucide-react";
import { useState } from "react";
import { AchievementShowcase } from "@/components/AchievementShowcase";
import { Navbar } from "@/components/Navbar";

type Achievement = {
  title: string;
  organization: string;
  date: string;
  description: string;
  tags: string[];
  type: "WINNER" | "PARTICIPANT" | "CERTIFICATE";
  icon: string;
  certificateUrl?: string;
};

const stats = [
  { label: "Hackathons", value: "3", icon: Zap },
  { label: "Wins", value: "1", icon: Trophy },
  { label: "Certs", value: "3", icon: Award },
  { label: "Projects", value: "5+", icon: Target },
];

const achievements: Achievement[] = [
  {
    title: "Build Expo Hackathon",
    organization: "Tech Innovation Hub",
    date: "January 2026",
    description:
      "Won first place among 50+ teams for developing an innovative club management platform with advanced features and seamless UX.",
    tags: ["1st Place", "Flutter", "Firebase"],
    type: "WINNER",
    icon: "🏆",
    certificateUrl: "/certificates/build-expo-winner.jpg",
  },
  {
    title: "CodeStorm Hackathon",
    organization: "Narishma Reddy College",
    date: "April 2025",
    description:
      "Participated in an intensive 24-hour hackathon focusing on developing solutions for real-world problems in education sector.",
    tags: ["24-Hour", "Team Event"],
    type: "PARTICIPANT",
    icon: "⚡",
    certificateUrl: "/certificates/codestorm-participation.jpg",
  },
  {
    title: "DevOps Workshop & Hackathon",
    organization: "GIR Technologies",
    date: "January 2026",
    description:
      "Completed comprehensive DevOps workshop and participated in hackathon implementing CI/CD pipelines and containerization.",
    tags: ["Docker", "CI/CD", "Workshop"],
    type: "CERTIFICATE",
    icon: "🛡️",
    certificateUrl: "/certificates/devops-participation.jpg",
  },
];

export default function AchievementsPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const handleCardClick = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-24">
        <section className="relative px-6">
          <motion.div
            className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[hsl(var(--primary)/0.04)] blur-[100px]"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
          />

          <div className="relative mx-auto max-w-3xl">
            <motion.div
              className="mb-8 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <div className="h-px flex-1 bg-[hsl(var(--border))]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[hsl(var(--muted-foreground))]">
                Recognition &amp; Growth
              </span>
              <div className="h-px flex-1 bg-[hsl(var(--border))]" />
            </motion.div>

            <motion.h1
              className="mb-6 text-center font-serif text-5xl font-bold leading-[0.9] text-[hsl(var(--foreground))] md:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Achieve
              <span className="text-[hsl(var(--primary))] italic">ments</span>
            </motion.h1>

            <motion.div
              className="flex justify-center gap-6 md:gap-10"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div key={stat.label} className="text-center">
                    <Icon className="mx-auto mb-1 h-[18px] w-[18px] text-[hsl(var(--primary))]" />
                    <p className="font-serif text-xl font-bold text-[hsl(var(--foreground))]">
                      {stat.value}
                    </p>
                    <p className="text-[9px] uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl space-y-3 px-6 pb-32 pt-8">
          {achievements.map((achievement, index) => (
            <AchievementShowcase
              key={achievement.title}
              {...achievement}
              index={index}
              isActive={activeIndex === index}
              onClick={() => handleCardClick(index)}
            />
          ))}
        </section>
      </main>
    </div>
  );
}
