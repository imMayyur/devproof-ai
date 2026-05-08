"use client";

import { GlassCard } from "@/components/shared/glass-card";
import { GlowBackground } from "@/components/shared/glow-background";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";
import { Brain, Code2, FileText, GitBranch, Lightbulb, Users } from "lucide-react";

const scores = [
  { label: "Code Quality", score: 94, icon: Code2, color: "#4F8CFF" },
  { label: "Architecture", score: 91, icon: GitBranch, color: "#8B5CF6" },
  { label: "Collaboration", score: 95, icon: Users, color: "#06b6d4" },
  { label: "Innovation", score: 89, icon: Lightbulb, color: "#f59e0b" },
  { label: "Documentation", score: 86, icon: FileText, color: "#10b981" },
  { label: "Overall AI Score", score: 92, icon: Brain, color: "#4F8CFF" },
];

export function AIScorePreview() {
  return (
    <section className="relative py-24 md:py-32">
      <GlowBackground variant="section" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          badge="AI Analysis"
          title="Your Developer DNA, Decoded"
          description="Our AI analyzes your GitHub activity, code patterns, and contributions to generate a comprehensive engineering skill profile."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {scores.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <GlassCard className="text-center group">
                <div
                  className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <p className="text-xs text-[#A1A1AA] mb-1">{item.label}</p>
                <p className="text-3xl font-bold text-white">{item.score}</p>
                <div className="mt-3 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.score}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
