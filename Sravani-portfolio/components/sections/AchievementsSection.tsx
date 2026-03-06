"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Award, Trophy, Code2, X, ExternalLink } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export const AchievementsSection = () => {
  const [activeCertificate, setActiveCertificate] = useState<string | null>(null);

  const achievements = [
    {
      id: "buildexpo",
      icon: Trophy,
      title: "Build Expo Hackathon Winner",
      description:
        "Winner – Build Expo Hackathon, conducted online by Diksuchi; received a winning certificate for project excellence.",
      bgColor: "bg-[#D0C8B3]",
      iconColor: "text-[#502919]",
      borderColor: "border-[#7A6E57]",
      accentColor: "bg-[#502919]",
      certificate: "/certificates/build-expo-winner.jpg",
      hasCertificate: true,
      certificateType: "winner",
      certificateDetails: {
        event: "Diksuchi BuildExpo 1.0",
        domain: "Web Development",
        project: "Realtime Collaborative Notes",
        date: "February 3, 2026",
        certId: "CHDBE-1770103760913-K337JQC"
      }
    },
    {
      id: "codestorm",
      icon: Code2,
      title: "CodeStorm Hackathon Participation",
      description:
        "Participated in CodeStorm Hackathon (2025) conducted by Narishma Reddy College.",
      bgColor: "bg-[#99917A]",
      iconColor: "text-[#FEFBED]",
      borderColor: "border-[#7A6E57]",
      accentColor: "bg-[#604833]",
      certificate: "/certificates/codestorm-participation.jpg",
      hasCertificate: true,
      certificateType: "participation",
      certificateDetails: {
        event: "CodeStorm - 2K25",
        institution: "Narsimha Reddy Engineering College",
        eventDetails: "8-Hour Hackathon held on April 26, 2025 at Narsimha Reddy Engineering College (Autonomous), Hyderabad",
        date: "April 26, 2025"
      }
    },
    {
      id: "devops",
      icon: Award,
      title: "DevOps Workshop & Hackathon",
      description:
        "Participated in DevOps 3 days workshop and Hackathon conducted by GIR technologies.",
      bgColor: "bg-[#7A6E57]",
      iconColor: "text-[#FEFBED]",
      borderColor: "border-[#604833]",
      accentColor: "bg-[#7A6E57]",
      certificate: "/certificates/devops-participation.jpg",
      hasCertificate: true,
      certificateType: "participation",
      certificateDetails: {
        event: "DevSecOps(AWS) Workshop & Hackathon",
        institution: "The Apollo University",
        eventDetails: "Two-day Hands-on workshop on DevSecOps(AWS) (Level-1) followed by 6-hour hackathon, organized by School of Technology in association with GIR Technologies",
        date: "January 29-31, 2026",
        location: "Murukambattu"
      }
    },
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-[#FEFBED]">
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
            <span className="text-[#502919]">Achievements</span>
          </h2>
          <p className="text-[#7A6E57] text-lg max-w-2xl mx-auto">
            Hackathons, workshops, and recognition earned along the journey
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className={`group relative rounded-3xl overflow-hidden bg-white border-2 ${achievement.borderColor} hover:shadow-xl transition-all shadow-md`}
              >
                {/* Accent Top Bar */}
                <div className={`h-2 ${achievement.accentColor}`} />

                {/* Winner Badge for Build Expo */}
                {achievement.certificateType === "winner" && (
                  <div className="absolute top-6 right-6 z-10">
                    <div className="bg-gradient-to-r from-[#502919] to-[#7A6E57] text-[#FEFBED] px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 shadow-lg">
                      <Trophy className="w-3 h-3" />
                      WINNER
                    </div>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 rounded-2xl ${achievement.bgColor} border-2 ${achievement.borderColor} mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-8 h-8 ${achievement.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-black mb-3 text-[#604833] group-hover:${achievement.iconColor} transition-colors`}>
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#7A6E57] text-sm leading-relaxed mb-6">
                    {achievement.description}
                  </p>

                  {/* View Certificate Button */}
                  {achievement.hasCertificate && (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        onClick={() => setActiveCertificate(achievement.id)}
                        className="mt-4 w-full px-4 py-3 bg-[#502919] text-[#FEFBED] font-bold rounded-xl hover:bg-[#604833] transition-colors flex items-center justify-center gap-2 border-2 border-[#502919] hover:border-[#604833]"
                        suppressHydrationWarning
                      >
                        <Award className="w-4 h-4" />
                        View Certificate
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certificate Modal */}
        <AnimatePresence>
          {activeCertificate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCertificate(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveCertificate(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-[#502919] text-[#FEFBED] rounded-full hover:bg-[#604833] transition-colors"
                  suppressHydrationWarning
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Certificate Content */}
                <div className="p-8 overflow-y-auto max-h-[90vh]">
                  {activeCertificate === "buildexpo" && (
                    <>
                      {/* Build Expo Certificate Header */}
                      <div className="text-center mb-6">
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#502919] to-[#7A6E57] text-[#FEFBED] px-6 py-2 rounded-full mb-4">
                          <Trophy className="w-5 h-5" />
                          <span className="font-black">WINNER CERTIFICATE</span>
                        </div>
                        <h3 className="text-3xl font-black text-[#502919] mb-2">
                          Build Expo Hackathon
                        </h3>
                        <p className="text-[#7A6E57]">Certificate of Excellence</p>
                      </div>

                      {/* Certificate Details */}
                      <div className="grid grid-cols-2 gap-4 mb-6 bg-[#FEFBED] p-6 rounded-xl">
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Event</p>
                          <p className="text-[#502919] font-bold">Diksuchi BuildExpo 1.0</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Domain</p>
                          <p className="text-[#502919] font-bold">Web Development</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Project</p>
                          <p className="text-[#502919] font-bold">Realtime Collaborative Notes</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Date</p>
                          <p className="text-[#502919] font-bold">February 3, 2026</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Certificate ID</p>
                          <p className="text-[#502919] font-mono text-sm">CHDBE-1770103760913-K337JQC</p>
                        </div>
                      </div>

                      {/* Certificate Image */}
                      <div className="rounded-xl overflow-hidden border-2 border-[#D0C8B3] shadow-lg">
                        <div className="relative w-full aspect-[16/11] bg-[#FEFBED]">
                          <Image
                            src="/certificates/build-expo-winner.jpg"
                            alt="Build Expo Winner Certificate"
                            fill
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* Achievement Description */}
                      <div className="mt-6 p-6 bg-gradient-to-r from-[#D0C8B3] to-[#99917A] rounded-xl">
                        <p className="text-[#502919] font-semibold text-center">
                          Demonstrated outstanding web development skills by building scalable, 
                          functional, and innovative solutions using modern technologies.
                        </p>
                      </div>
                    </>
                  )}

                  {activeCertificate === "codestorm" && (
                    <>
                      {/* CodeStorm Certificate Header */}
                      <div className="text-center mb-6">
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#502919] to-[#7A6E57] text-[#FEFBED] px-6 py-2 rounded-full mb-4">
                          <Code2 className="w-5 h-5" />
                          <span className="font-black">PARTICIPATION CERTIFICATE</span>
                        </div>
                        <h3 className="text-3xl font-black text-[#502919] mb-2">
                          CodeStorm - 2K25
                        </h3>
                        <p className="text-[#7A6E57]">Certificate of Participation</p>
                      </div>

                      {/* Certificate Details */}
                      <div className="grid grid-cols-2 gap-4 mb-6 bg-[#FEFBED] p-6 rounded-xl">
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Event</p>
                          <p className="text-[#502919] font-bold">CodeStorm 2K25</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Institution</p>
                          <p className="text-[#502919] font-bold">Narsimha Reddy Engineering College</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Date</p>
                          <p className="text-[#502919] font-bold">April 26, 2025</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Location</p>
                          <p className="text-[#502919] font-bold">Hyderabad</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Event Details</p>
                          <p className="text-[#502919] text-sm">8-Hour Hackathon held at Narsimha Reddy Engineering College (Autonomous)</p>
                        </div>
                      </div>

                      {/* Certificate Image */}
                      <div className="rounded-xl overflow-hidden border-2 border-[#D0C8B3] shadow-lg">
                        <div className="relative w-full aspect-[16/11] bg-[#FEFBED]">
                          <Image
                            src="/certificates/codestorm-participation.jpg"
                            alt="CodeStorm Participation Certificate"
                            fill
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* Achievement Description */}
                      <div className="mt-6 p-6 bg-gradient-to-r from-[#D0C8B3] to-[#99917A] rounded-xl">
                        <p className="text-[#502919] font-semibold text-center">
                          Demonstrated innovation, dedication, and enthusiasm during the 8-hour hackathon. 
                          Your participation made this event a grand success!
                        </p>
                      </div>
                    </>
                  )}

                  {activeCertificate === "devops" && (
                    <>
                      {/* DevOps Certificate Header */}
                      <div className="text-center mb-6">
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#502919] to-[#7A6E57] text-[#FEFBED] px-6 py-2 rounded-full mb-4">
                          <Award className="w-5 h-5" />
                          <span className="font-black">PARTICIPATION CERTIFICATE</span>
                        </div>
                        <h3 className="text-3xl font-black text-[#502919] mb-2">
                          DevSecOps Workshop & Hackathon
                        </h3>
                        <p className="text-[#7A6E57]">Certificate of Participation</p>
                      </div>

                      {/* Certificate Details */}
                      <div className="grid grid-cols-2 gap-4 mb-6 bg-[#FEFBED] p-6 rounded-xl">
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Event</p>
                          <p className="text-[#502919] font-bold">DevSecOps(AWS) Level-1</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Institution</p>
                          <p className="text-[#502919] font-bold">The Apollo University</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Date</p>
                          <p className="text-[#502919] font-bold">January 29-31, 2026</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Organization</p>
                          <p className="text-[#502919] font-bold">GIR Technologies</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-xs text-[#7A6E57] mb-1 font-semibold">Event Details</p>
                          <p className="text-[#502919] text-sm">Two-day Hands-on workshop on DevSecOps(AWS) (Level-1) followed by 6-hour hackathon</p>
                        </div>
                      </div>

                      {/* Certificate Image */}
                      <div className="rounded-xl overflow-hidden border-2 border-[#D0C8B3] shadow-lg">
                        <div className="relative w-full aspect-[16/11] bg-[#FEFBED]">
                          <Image
                            src="/certificates/devops-participation.jpg"
                            alt="DevOps Workshop & Hackathon Certificate"
                            fill
                            className="object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* Achievement Description */}
                      <div className="mt-6 p-6 bg-gradient-to-r from-[#D0C8B3] to-[#99917A] rounded-xl">
                        <p className="text-[#502919] font-semibold text-center">
                          Successfully completed hands-on workshop on DevSecOps(AWS) and participated in the hackathon,
                          organized by School of Technology in association with GIR Technologies.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
