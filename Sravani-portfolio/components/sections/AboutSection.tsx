"use client";

import { motion } from "framer-motion";
import { GraduationCap, Heart, Code2 } from "lucide-react";
import Image from "next/image";

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#604833]">
            About <span className="text-[#502919]">Me</span>
          </h2>
          <p className="text-[#7A6E57] text-lg max-w-2xl mx-auto">
            Get to know more about my journey as a developer
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border-4 border-[#7A6E57] shadow-xl bg-[#D0C8B3]">
              <Image
                src="/profile.png"
                alt="Penumajji Sravani"
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </motion.div>

          {/* Right - About Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-black mb-4 text-[#604833]">
                Hello! I&apos;m <span className="text-[#502919]">Sravani</span>
              </h3>
              <p className="text-[#7A6E57] leading-relaxed text-lg">
                A passionate full-stack and mobile developer who loves creating
                digital experiences that are both functional and beautiful. My
                journey into tech started with curiosity and has evolved into a
                dedicated pursuit of excellence.
              </p>
            </div>

            {/* Education & Interests */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-6 rounded-2xl bg-[#D0C8B3] border-2 border-[#7A6E57] flex items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="p-3 bg-white border-2 border-[#502919] rounded-xl shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#502919]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-[#604833]">Education</h4>
                  <p className="text-[#7A6E57] text-sm leading-relaxed">
                    Currently pursuing my degree with a strong focus on software
                    development, web technologies, and mobile application
                    development.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="p-6 rounded-2xl bg-[#99917A] border-2 border-[#7A6E57] flex items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="p-3 bg-white border-2 border-[#604833] rounded-xl shrink-0">
                  <Code2 className="w-6 h-6 text-[#604833]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-[#FEFBED]">MERN & Flutter</h4>
                  <p className="text-[#FEFBED] text-sm leading-relaxed">
                    Specialized in building full-stack applications using MongoDB,
                    Express, React, and Node.js, along with creating
                    cross-platform mobile apps with Flutter.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="p-6 rounded-2xl bg-[#7A6E57] border-2 border-[#604833] flex items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="p-3 bg-white border-2 border-[#502919] rounded-xl shrink-0">
                  <Heart className="w-6 h-6 text-[#502919]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-[#FEFBED]">Passion for Development</h4>
                  <p className="text-[#FEFBED] text-sm leading-relaxed">
                    I&apos;m passionate about problem-solving, creating user-friendly
                    interfaces, and building scalable applications that make a
                    real impact.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
