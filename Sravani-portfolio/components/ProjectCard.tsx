"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export const ProjectCard = ({
  title,
  description,
  tags,
  link,
  period
}: {
  title: string;
  description: string;
  tags: string[];
  link: string;
  period: string;
}) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="glass-card p-8 flex flex-col h-full"
  >
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-2xl font-bold">{title}</h3>
      <span className="text-sm text-muted-foreground">{period}</span>
    </div>
    <p className="text-muted-foreground mb-6 grow">{description}</p>
    <div className="flex flex-wrap gap-2 mb-6">
      {tags.map((tag) => (
        <span key={tag} className="px-3 py-1 bg-primary/5 text-primary rounded-full text-xs font-bold border border-primary/10">
          {tag}
        </span>
      ))}
    </div>
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-bold text-sm hover:text-primary transition-colors"
    >
      VIEW REPO <ExternalLink size={14} />
    </a>
  </motion.div>
);
