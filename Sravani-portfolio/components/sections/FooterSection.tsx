"use client";

import { Linkedin, Github, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export const FooterSection = () => {
  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", color: "text-primary" },
    { icon: Github, href: "https://github.com", label: "GitHub", color: "text-foreground" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram", color: "text-muted-foreground" },
  ];

  return (
    <footer className="bg-background px-6 py-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-sm"
          >
            © 2026 Penumajji Sravani. All rights reserved.
          </motion.p>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg transition-all hover:bg-secondary"
                  aria-label={social.label}
                >
                  <Icon size={18} className={`${social.color} transition-colors`} />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
