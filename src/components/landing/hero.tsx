"use client";

import { GlowBackground } from "@/components/shared/glow-background";
import { GradientButton } from "@/components/shared/gradient-button";
import { GitHubIcon } from "@/components/shared/icons";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <GlowBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:py-32 text-center">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-sm text-[#4F8CFF]">
            <span className="w-2 h-2 rounded-full bg-[#4F8CFF] animate-pulse" />
            AI-Powered Developer Analysis
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1]"
        >
          Your GitHub profile is
          <br />
          <span className="bg-gradient-to-r from-[#4F8CFF] via-[#8B5CF6] to-[#06b6d4] bg-clip-text text-transparent">
            your real resume.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed"
        >
          AI-powered developer analysis and engineering skill verification platform. Get your developer score,
          architecture insights, and a verified public profile.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <GradientButton variant="primary" size="lg" className="gap-2 flex justify-center items-center">
              <GitHubIcon className="w-5 h-5" />
              Analyze GitHub
              <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </Link>
          <Link href="/u/alexchen">
            <GradientButton variant="secondary" size="lg" className="gap-2 flex justify-center items-center">
              <Play className="w-4 h-4" />
              View Demo
            </GradientButton>
          </Link>
        </motion.div>

        {/* Floating Score Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 relative"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <FloatingCard label="Code Quality" score={94} delay={0} />
            <FloatingCard label="Architecture" score={91} delay={0.1} />
            <FloatingCard label="Overall Score" score={92} delay={0.2} highlight />
            <FloatingCard label="Collaboration" score={95} delay={0.3} />
            <FloatingCard label="Innovation" score={89} delay={0.4} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  label,
  score,
  delay,
  highlight = false,
}: {
  label: string;
  score: number;
  delay: number;
  highlight?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 + delay }}
      whileHover={{ y: -4, scale: 1.05 }}
      className={`px-5 py-4 rounded-2xl border backdrop-blur-xl ${
        highlight
          ? "bg-gradient-to-br from-[#4F8CFF]/20 to-[#8B5CF6]/20 border-[#4F8CFF]/30 shadow-lg shadow-[#4F8CFF]/10"
          : "bg-[#121826]/60 border-white/[0.08]"
      }`}
    >
      <p className="text-xs text-[#A1A1AA] mb-1">{label}</p>
      <p
        className={`text-2xl font-bold ${
          highlight ? "bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] bg-clip-text text-transparent" : "text-white"
        }`}
      >
        {score}
      </p>
    </motion.div>
  );
}
