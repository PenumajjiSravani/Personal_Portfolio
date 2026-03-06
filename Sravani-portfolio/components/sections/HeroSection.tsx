"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Code2, Smartphone, Database } from "lucide-react";

export const HeroSection = () => {
  const features = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building scalable web applications with modern frameworks",
      bgColor: "bg-[#D0C8B3]",
      iconColor: "text-[#502919]",
      borderColor: "border-[#7A6E57]",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Creating cross-platform applications with Flutter",
      bgColor: "bg-[#99917A]",
      iconColor: "text-[#FEFBED]",
      borderColor: "border-[#7A6E57]",
    },
    {
      icon: Database,
      title: "Backend Systems",
      description: "Designing APIs and database architectures",
      bgColor: "bg-[#7A6E57]",
      iconColor: "text-[#FEFBED]",
      borderColor: "border-[#604833]",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24 pb-20 bg-[#FEFBED]"
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D0C8B3] border-2 border-[#7A6E57] rounded-full text-[#604833] text-xs font-black tracking-widest mb-8"
            >
              <div className="w-2 h-2 bg-[#502919] rounded-full animate-pulse" />
              OPEN FOR INTERNSHIP OPPORTUNITIES
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-[0.9] text-[#604833]"
            >
              Penumajji <br />
              <span className="text-[#502919]">Sravani</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl text-[#7A6E57] max-w-xl leading-relaxed font-medium mb-10"
            >
              Full-Stack & Mobile Developer specializing in{" "}
              <span className="text-[#502919] font-bold">MERN</span> and{" "}
              <span className="text-[#604833] font-bold">Flutter</span>. Crafting
              seamless digital experiences.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-[#502919] text-white font-black rounded-full hover:shadow-xl shadow-lg transition-all flex items-center gap-2 border-2 border-[#502919]"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <Mail size={18} /> GET IN TOUCH
              </motion.a>

              <div className="flex gap-3">
                <motion.a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 bg-white rounded-full hover:border-[#502919] transition-all border-2 border-[#7A6E57] shadow-md"
                >
                  <Linkedin size={20} className="text-[#502919]" />
                </motion.a>
                <motion.a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-4 bg-white rounded-full hover:border-[#604833] transition-all border-2 border-[#7A6E57] shadow-md"
                >
                  <Github size={20} className="text-[#604833]" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-1 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`p-6 rounded-2xl bg-white border-2 ${feature.borderColor} shadow-md hover:shadow-xl transition-all group cursor-pointer`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl ${feature.bgColor} border-2 ${feature.borderColor} shrink-0`}
                      >
                        <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-[#604833] group-hover:text-[#502919] transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-[#7A6E57] text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
