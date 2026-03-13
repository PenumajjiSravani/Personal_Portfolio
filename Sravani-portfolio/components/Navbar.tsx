"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  FolderKanban,
  GraduationCap,
  Home,
  Menu,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: UserRound },
    { name: "Education", path: "/education", icon: GraduationCap },
    { name: "Skills", path: "/skills", icon: Code2 },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "Achievements", path: "/achievements", icon: Trophy },
  ];

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <Link
        href="/"
        className="fixed left-6 top-5 z-[60] font-serif text-3xl italic leading-none text-foreground"
        aria-label="Go to home"
      >
        PS
      </Link>

      {/* Desktop floating pill */}
      <div className="pointer-events-none fixed left-1/2 top-5 z-50 hidden -translate-x-1/2 md:block">
        <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-border/80 bg-background/80 p-1.5 shadow-[0_12px_40px_-24px_hsl(var(--foreground)/0.55)] backdrop-blur-[20px]">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.path;

            return (
              <Link
                key={link.path}
                href={link.path}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="desktop-active-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10 font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile top bar and menu */}
      <div className="fixed left-0 right-0 top-5 z-50 px-4 md:hidden">
        <div className="rounded-full border border-border/80 bg-background/85 p-2 shadow-[0_12px_40px_-24px_hsl(var(--foreground)/0.55)] backdrop-blur-[20px]">
          <div className="flex items-center justify-end">
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="rounded-full p-2 text-foreground transition hover:bg-secondary"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-3 rounded-3xl border border-border/80 bg-background/95 p-2 backdrop-blur-[20px]"
            >
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.path;

                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      className={`relative flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "text-background"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="mobile-active-pill"
                          className="absolute inset-0 rounded-2xl bg-primary"
                          initial={false}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      ) : null}
                      <Icon className="relative z-10 h-4 w-4" />
                      <span className="relative z-10 font-medium">{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
};

