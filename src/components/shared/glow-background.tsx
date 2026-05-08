"use client";

import { cn } from "@/lib/utils";

interface GlowBackgroundProps {
  className?: string;
  variant?: "hero" | "section" | "subtle";
}

export function GlowBackground({ className, variant = "hero" }: GlowBackgroundProps) {
  const variants = {
    hero: (
      <>
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#4F8CFF]/10 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-[128px] animate-pulse delay-1000" />
        <div className="absolute top-40 left-1/2 w-[400px] h-[400px] bg-[#06b6d4]/5 rounded-full blur-[128px] animate-pulse delay-2000" />
      </>
    ),
    section: (
      <>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#4F8CFF]/5 rounded-full blur-[128px]" />
      </>
    ),
    subtle: (
      <>
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#4F8CFF]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#8B5CF6]/5 rounded-full blur-[100px]" />
      </>
    ),
  };

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>{variants[variant]}</div>
  );
}
