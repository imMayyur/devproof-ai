"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  className?: string;
  children?: ReactNode;
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
}

export function GlassCard({ className, children, hover = true, glow = false, glowColor = "#4F8CFF" }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.2 }}
      className={cn(
        "relative rounded-2xl border border-white/[0.08] bg-[#121826]/80 backdrop-blur-xl p-6",
        hover && "transition-all duration-300 hover:border-white/[0.15]",
        glow && "hover:shadow-lg",
        className,
      )}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
          style={{
            background: `radial-gradient(600px circle at 50% 50%, ${glowColor}10, transparent 40%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
