"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Instagram, Send } from "lucide-react";
import { useState } from "react";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com",
      bgColor: "bg-[#D0C8B3]",
      borderColor: "border-[#7A6E57]",
      iconColor: "text-[#502919]",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com",
      bgColor: "bg-[#99917A]",
      borderColor: "border-[#7A6E57]",
      iconColor: "text-[#FEFBED]",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://instagram.com",
      bgColor: "bg-[#7A6E57]",
      borderColor: "border-[#604833]",
      iconColor: "text-[#FEFBED]",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-[#FEFBED]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#604833]">
            Get In <span className="text-[#502919]">Touch</span>
          </h2>
          <p className="text-[#7A6E57] text-lg max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s work together to create something
            amazing!
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 md:p-12 rounded-3xl bg-[#D0C8B3] border-2 border-[#7A6E57] shadow-lg mb-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-bold mb-2 text-[#604833]"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                suppressHydrationWarning
                className="w-full px-6 py-4 rounded-xl bg-white border-2 border-[#7A6E57] focus:border-[#502919] focus:outline-none transition-colors text-[#604833]"
                placeholder="Your name"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-bold mb-2 text-[#604833]"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                suppressHydrationWarning
                className="w-full px-6 py-4 rounded-xl bg-white border-2 border-[#7A6E57] focus:border-[#502919] focus:outline-none transition-colors text-[#604833]"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-bold mb-2 text-[#604833]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                suppressHydrationWarning
                rows={6}
                className="w-full px-6 py-4 rounded-xl bg-white border-2 border-[#7A6E57] focus:border-[#502919] focus:outline-none transition-colors resize-none text-[#604833]"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              suppressHydrationWarning
              className="w-full px-10 py-4 bg-[#502919] text-white font-black rounded-full hover:shadow-xl shadow-lg transition-all flex items-center justify-center gap-2 border-2 border-[#502919]"
            >
              <Send size={18} />
              Send Message
            </motion.button>
          </form>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-[#7A6E57] mb-6 text-lg">Or connect with me on</p>
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-4 rounded-full ${social.bgColor} border-2 ${social.borderColor} hover:shadow-lg transition-all`}
                  aria-label={social.label}
                >
                  <Icon size={24} className={social.iconColor} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
