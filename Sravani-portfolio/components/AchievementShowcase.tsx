"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Calendar, ExternalLink, MapPin } from "lucide-react";
import { MouseEvent } from "react";

type AchievementType = "WINNER" | "PARTICIPANT" | "CERTIFICATE";

interface AchievementShowcaseProps {
  title: string;
  organization: string;
  date: string;
  description: string;
  tags: string[];
  type: AchievementType;
  icon: string;
  certificateUrl?: string;
  index: number;
  isActive: boolean;
  onClick: () => void;
}

const gradientClasses: Record<AchievementType, string> = {
  WINNER:
    "from-[hsl(var(--primary)/0.2)] to-[hsl(var(--primary)/0.05)]",
  PARTICIPANT:
    "from-[hsl(var(--secondary)/0.2)] to-[hsl(var(--secondary)/0.05)]",
  CERTIFICATE:
    "from-[hsl(var(--accent)/0.2)] to-[hsl(var(--accent)/0.05)]",
};

export function AchievementShowcase({
  title,
  organization,
  date,
  description,
  tags,
  type,
  icon,
  certificateUrl,
  index,
  isActive,
  onClick,
}: AchievementShowcaseProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-150, 150], [8, -8]);
  const rotateY = useTransform(mouseX, [-150, 150], [-8, 8]);

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isActive) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      layout
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="cursor-pointer"
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
        rotateX: isActive ? springRotateX : 0,
        rotateY: isActive ? springRotateY : 0,
      }}
      transition={{ layout: { duration: 0.6, type: "spring", stiffness: 100 } }}
    >
      <motion.div
        className={`relative overflow-hidden rounded-[28px] border border-[hsl(var(--border))] bg-gradient-to-br ${gradientClasses[type]} shadow-md hover:shadow-lg`}
        animate={{
          height: isActive ? 420 : 100,
          boxShadow: isActive
            ? "0 30px 80px -20px hsl(var(--primary) / 0.2)"
            : "0 10px 24px -16px hsl(var(--foreground) / 0.22)",
        }}
        transition={{ type: "spring", stiffness: 100, duration: 0.6 }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <motion.div
          className="relative flex h-[100px] items-center gap-4 px-6 md:px-8"
          animate={{ opacity: isActive ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="text-3xl">{icon}</span>

          <div className="min-w-0 flex-1">
            <h3 className="truncate font-serif text-lg font-bold text-[hsl(var(--foreground))]">
              {title}
            </h3>
            <span className="text-xs text-[hsl(var(--muted-foreground))]">
              {organization} · {date}
            </span>
          </div>

          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[hsl(var(--primary))]">
            {type}
          </span>
        </motion.div>

        <AnimatePresence initial={false}>
          {isActive ? (
            <motion.div
              key="expanded"
              className="absolute inset-0 flex flex-col p-8 md:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.01 } }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <motion.span
                    className="text-5xl md:text-6xl"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
                  >
                    {icon}
                  </motion.span>
                  <span className="rounded-full bg-[hsl(var(--primary)/0.1)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-[hsl(var(--primary))]">
                    {type}
                  </span>
                </div>

                <div className="select-none font-serif text-[80px] font-black leading-none text-[hsl(var(--foreground)/0.04)] md:text-[100px]">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <h3 className="mb-3 font-serif text-3xl font-bold leading-tight text-[hsl(var(--foreground))] md:text-4xl">
                {title}
              </h3>

              <div className="mb-4 flex flex-wrap gap-4 text-sm text-[hsl(var(--muted-foreground))]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-[13px] w-[13px] text-[hsl(var(--primary))]" />
                  <span>{organization}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Calendar className="h-[13px] w-[13px] text-[hsl(var(--primary))]" />
                  <span>{date}</span>
                </div>
              </div>

              <p className="max-w-lg text-sm leading-relaxed text-[hsl(var(--foreground)/0.7)] md:text-base">
                {description}
              </p>

              <div className="mt-4 flex items-end justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + tagIndex * 0.08, duration: 0.25 }}
                      className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.6)] px-3 py-1 text-xs font-medium text-[hsl(var(--muted-foreground))]"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {certificateUrl ? (
                  <motion.a
                    href={certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => { event.stopPropagation(); if (!certificateUrl || certificateUrl === "#") event.preventDefault(); }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.25 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--primary))] px-4 py-2 text-sm font-medium text-[hsl(var(--primary-foreground))]"
                  >
                    Certificate
                    <ExternalLink className="h-[13px] w-[13px]" />
                  </motion.a>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
