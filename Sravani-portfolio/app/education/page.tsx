"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function EducationPage() {
  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 px-4 md:px-6 pt-20 pb-6 overflow-hidden flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left Column - Timeline */}
            <div className="md:col-span-4">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <div className="inline-flex items-center gap-2 mb-3">
                  <div className="h-px w-8 bg-primary" />
                  <span className="text-xs font-bold tracking-widest text-primary">EDUCATION</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight text-foreground">
                  Academic
                  <br />
                  <span className="gradient-text">Journey</span>
                </h1>
              </motion.div>

              {/* Vertical Timeline */}
              <div className="relative mt-12 space-y-8">
                {/* Timeline Line */}
                <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-border" />

                {/* B.Tech - Current */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative pl-8"
                >
                  <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-primary border-4 border-background" />
                  <div>
                    <span className="text-sm font-bold text-muted-foreground">2024</span>
                    <h3 className="text-lg font-bold text-primary">B.Tech Begins</h3>
                  </div>
                </motion.div>

                {/* 12th Completed */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative pl-8"
                >
                  <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-4 border-primary bg-background" />
                  <div>
                    <span className="text-sm font-bold text-muted-foreground">2024</span>
                    <h3 className="text-lg font-bold text-muted-foreground">12th Completed</h3>
                  </div>
                </motion.div>

                {/* 10th Completed */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative pl-8"
                >
                  <div className="absolute left-0 top-1 w-5 h-5 rounded-full border-4 border-primary bg-background" />
                  <div>
                    <span className="text-sm font-bold text-muted-foreground">2022</span>
                    <h3 className="text-lg font-bold text-muted-foreground">10th Completed</h3>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Column - Education Cards */}
            <div className="md:col-span-8 space-y-4">
              {/* Bachelor of Technology Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-3xl glass-card p-6 relative overflow-hidden border border-primary/10 hover:border-primary/20 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-primary/10">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <span className="px-3 py-1 bg-secondary text-primary rounded-full text-xs font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary" />
                    Pursuing
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight text-foreground">
                    Bachelor of Technology
                  </h2>
                  <p className="text-lg text-primary font-semibold">
                    The Apollo University
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Comprehensive technology program focused on software development, web technologies, and mobile application development.
                  </p>

                  {/* Details */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-semibold">2024 – 2028</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Chittoor</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-3 py-1 bg-secondary/70 text-primary rounded-lg text-xs font-semibold">
                      Full-Stack
                    </span>
                    <span className="px-3 py-1 bg-secondary/70 text-primary rounded-lg text-xs font-semibold">
                      Mobile
                    </span>
                    <span className="px-3 py-1 bg-secondary/70 text-primary rounded-lg text-xs font-semibold">
                      UI/UX
                    </span>
                    <span className="px-3 py-1 bg-secondary/70 text-primary rounded-lg text-xs font-semibold">
                      Cloud
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Lower Education Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Higher Secondary Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-3xl glass-card p-5 relative overflow-hidden border border-primary/10 hover:border-primary/20 transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <GraduationCap className="w-5 h-5 text-primary" />
                    </div>
                    <span className="px-2.5 py-0.5 bg-secondary text-primary rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-primary" />
                      Completed
                    </span>
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Higher Secondary (12th)
                    </h3>
                    <p className="text-base text-primary font-semibold">
                      Narayana
                    </p>

                    {/* Details */}
                    <div className="space-y-1.5 text-xs text-muted-foreground pt-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold">2022 – 2024</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold">Vizianagaram</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Secondary Education Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-3xl glass-card p-5 relative overflow-hidden border border-primary/10 hover:border-primary/20 transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-xl bg-primary/10">
                      <GraduationCap className="w-5 h-5 text-primary" />
                    </div>
                    <span className="px-2.5 py-0.5 bg-secondary text-primary rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-primary" />
                      Completed
                    </span>
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-bold text-foreground">
                      Secondary Education (10th)
                    </h3>
                    <p className="text-base text-primary font-semibold">
                      ZPGHS
                    </p>

                    {/* Details */}
                    <div className="space-y-1.5 text-xs text-muted-foreground pt-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold">2020 – 2022</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold">Cheepurupalli</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
