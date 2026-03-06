"use client";

import { motion } from "framer-motion";
import { Code2, Server, Smartphone, Layout } from "lucide-react";

export const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Layout,
      skills: [
        { name: "React" },
        { name: "Next.js" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
        { name: "JavaScript" },
        { name: "HTML/CSS" },
      ],
    },
    {
      title: "Backend Development",
      icon: Server,
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "MongoDB" },
        { name: "PostgreSQL" },
        { name: "REST APIs" },
      ],
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      skills: [
        { name: "Flutter" },
        { name: "Dart" },
        { name: "Firebase" },
        { name: "Android SDK" },
      ],
    },
    {
      title: "Tools & Technologies",
      icon: Code2,
      skills: [
        { name: "Git & GitHub" },
        { name: "VS Code" },
        { name: "Docker" },
        { name: "Vercel" },
        { name: "Postman" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-[#FEFBED]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-[#502919]">
            Technical Expertise
          </h2>
          <p className="text-[#7A6E57] text-lg max-w-2xl mx-auto leading-relaxed">
            Proficient in modern technologies and frameworks for building robust applications
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.15, duration: 0.6 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 border border-[#D0C8B3] hover:border-[#99917A] hover:shadow-lg transition-all duration-300">
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[#D0C8B3]">
                    <div className="p-3 rounded-xl bg-[#502919] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-[#FEFBED]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#502919]">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: catIndex * 0.15 + index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-4 py-2 bg-[#D0C8B3] border border-[#99917A] rounded-full text-[#502919] font-semibold text-sm hover:bg-[#99917A] hover:text-[#FEFBED] transition-all cursor-pointer"
                      >
                        {skill.name}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
