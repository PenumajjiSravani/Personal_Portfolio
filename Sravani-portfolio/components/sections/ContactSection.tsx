"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Send } from "lucide-react";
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
      href: "https://www.linkedin.com/in/penumajjisravani",
      bgColor: "bg-secondary",
      borderColor: "border-border",
      iconColor: "text-primary",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/PenumajjiSravani",
      bgColor: "bg-card",
      borderColor: "border-border",
      iconColor: "text-foreground",
    },
  ];

  return (
    <section id="contact" className="bg-background px-6 py-20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-4xl font-serif tracking-tight text-foreground md:text-5xl">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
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
          className="mb-12 rounded-3xl border border-border bg-secondary p-8 shadow-sm md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-foreground"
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
                className="w-full rounded-xl border border-border bg-card px-6 py-4 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                placeholder="Your name"
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-foreground"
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
                className="w-full rounded-xl border border-border bg-card px-6 py-4 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-foreground"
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
                className="w-full resize-none rounded-xl border border-border bg-card px-6 py-4 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              suppressHydrationWarning
              className="flex w-full items-center justify-center gap-2 rounded-full border border-primary bg-primary px-10 py-4 font-semibold text-primary-foreground shadow-lg transition-all hover:shadow-xl"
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
          <p className="mb-6 text-lg text-muted-foreground">Or connect with me on</p>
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
                  className={`rounded-full border p-4 transition-all hover:shadow-lg ${social.bgColor} ${social.borderColor}`}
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
