"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 80;
    const connectionDistance = 180;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Direction and speed
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 1.5 + 1.5; // 1.5px to 3px
      }

      update(width: number, height: number) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        // HSL Green: hue 155, sat 45%, light 40%
        context.fillStyle = "hsla(155, 45%, 40%, 0.25)";
        context.shadowBlur = 8;
        context.shadowColor = "hsla(155, 45%, 40%, 0.4)";
        context.fill();
        context.shadowBlur = 0;
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = 1 - distance / connectionDistance;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(155, 45%, 40%, ${opacity * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle) => {
        particle.update(canvas.width, canvas.height);
        particle.draw(ctx);
      });

      drawConnections();
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-background">
      {/* Canvas Particle Network */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      {/* Floating Gradient Orbs */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px] animate-float-slow"
          style={{ top: "10%", left: "5%" }}
        />
        <motion.div
          className="absolute h-[600px] w-[600px] rounded-full bg-accent/8 blur-[120px] animate-float-medium"
          style={{ bottom: "5%", right: "10%" }}
        />
        <motion.div
          className="absolute h-[400px] w-[400px] bg-primary/10 blur-[80px] animate-morph"
          style={{ top: "40%", right: "20%" }}
        />
        <motion.div
          className="absolute h-[450px] w-[450px] rounded-full bg-accent/5 blur-[90px] animate-float-fast"
          style={{ bottom: "30%", left: "15%" }}
        />
      </div>
    </div>
  );
};