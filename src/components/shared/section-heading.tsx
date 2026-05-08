"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({ badge, title, description, className, align = "center" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12", align === "center" && "text-center", className)}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium tracking-wider uppercase rounded-full bg-[#4F8CFF]/10 text-[#4F8CFF] border border-[#4F8CFF]/20">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-lg text-[#A1A1AA] max-w-2xl mx-auto">{description}</p>}
    </motion.div>
  );
}
