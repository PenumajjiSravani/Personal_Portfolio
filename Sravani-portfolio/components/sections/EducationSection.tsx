"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export const EducationSection = () => {
  const educationList = [
    {
      degree: "Bachelor of Technology",
      institution: "The Apollo University",
      year: "2024-2028",
      location: "India",
      status: "Pursuing",
      description: "Comprehensive technology program with focus on software development, web technologies, and mobile application development."
    },
    {
      degree: "Higher Secondary Education (12th Grade)",
      institution: "Your School/College Name",
      year: "2022-2024",
      location: "India",
      status: "Completed",
      description: "Completed higher secondary education with focus on Science/Mathematics stream."
    },
    {
      degree: "Secondary Education (10th Grade)",
      institution: "Your School Name",
      year: "2020-2022",
      location: "India",
      status: "Completed",
      description: "Completed secondary education with excellent academic performance."
    }
  ];

  return (
    <section id="education" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-[#502919]">
            Education
          </h2>
          <p className="text-[#7A6E57] text-lg max-w-2xl mx-auto leading-relaxed">
            My educational journey from school to university
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#D0C8B3]" />

          {/* Education Cards */}
          {educationList.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-16 last:mb-0"
            >
              <div className="flex items-center mb-8">
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#502919] rounded-full border-4 border-[#FEFBED] transform -translate-x-1/2 z-10" />
              </div>

              {/* Content Card - Alternating sides on desktop */}
              <div className={`ml-20 md:ml-0 ${
                index % 2 === 0 
                  ? 'md:pr-[calc(50%+3rem)]' 
                  : 'md:pl-[calc(50%+3rem)]'
              }`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-8 border border-[#D0C8B3] hover:border-[#99917A] hover:shadow-xl transition-all duration-300"
                >
                  {/* Icon Badge & Status */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex p-4 rounded-xl bg-[#502919]">
                      <GraduationCap className="w-8 h-8 text-[#FEFBED]" />
                    </div>
                    <span className={`px-4 py-1 rounded-full text-xs font-bold ${
                      edu.status === 'Pursuing' 
                        ? 'bg-[#7A6E57] text-[#FEFBED]'
                        : 'bg-[#D0C8B3] text-[#502919]'
                    }`}>
                      {edu.status}
                    </span>
                  </div>

                  {/* Degree */}
                  <h3 className="text-2xl md:text-3xl font-bold text-[#502919] mb-3">
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <p className="text-lg md:text-xl text-[#604833] font-semibold mb-6">
                    {edu.institution}
                  </p>

                  {/* Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-[#7A6E57]">
                      <Calendar className="w-5 h-5" />
                      <span className="font-medium">{edu.year}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[#7A6E57]">
                      <MapPin className="w-5 h-5" />
                      <span className="font-medium">{edu.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="pt-6 border-t border-[#D0C8B3]">
                    <p className="text-[#7A6E57] text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
