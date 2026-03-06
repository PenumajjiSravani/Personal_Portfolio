"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export const ProjectsSection = () => {
  const projects = [
    {
      title: "Club-X Management",
      description:
        "Centralized platform for managing college clubs, events, and member activities with role-based access control.",
      image: "/projects/club.jpg",
      tags: ["Flutter", "Firebase", "Dart"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
    },
    {
      title: "TTA-Urban",
      description:
        "Full-stack grievance management system connecting citizens with municipal officers for efficient issue resolution.",
      image: "/projects/tta.svg",
      tags: ["Next.js", "Node.js", "MongoDB", "TypeScript"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#604833]">
            Featured <span className="text-[#502919]">Projects</span>
          </h2>
          <p className="text-[#7A6E57] text-lg max-w-2xl mx-auto">
            A showcase of my recent work and contributions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl overflow-hidden bg-white border-2 border-[#7A6E57] hover:border-[#502919] shadow-md hover:shadow-xl transition-all"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden bg-[#D0C8B3]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  unoptimized
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-[#502919]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <motion.a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white rounded-full hover:bg-[#D0C8B3] transition-colors border-2 border-white"
                  >
                    <Github size={20} className="text-[#604833]" />
                  </motion.a>
                  <motion.a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white rounded-full hover:bg-[#D0C8B3] transition-colors border-2 border-white"
                  >
                    <ExternalLink size={20} className="text-[#604833]" />
                  </motion.a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-2xl font-black mb-3 text-[#604833] group-hover:text-[#502919] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#7A6E57] mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 text-xs font-semibold rounded-full border-2 ${
                        tagIndex % 2 === 0
                          ? "bg-[#D0C8B3] text-[#502919] border-[#7A6E57]"
                          : "bg-[#99917A] text-[#FEFBED] border-[#7A6E57]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
