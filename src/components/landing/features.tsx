"use client";

import { GlassCard } from "@/components/shared/glass-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";
import { BarChart3, Brain, FileCode, GitBranch, Globe, Layers, Shield, Users, Zap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description:
      "Advanced machine learning models analyze your code patterns, commit history, and contribution quality.",
    color: "#4F8CFF",
  },
  {
    icon: BarChart3,
    title: "Developer Score",
    description:
      "Get a comprehensive score across code quality, architecture, collaboration, and innovation dimensions.",
    color: "#8B5CF6",
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "Cryptographically verified public profiles that prove your engineering capabilities to recruiters.",
    color: "#10b981",
  },
  {
    icon: Globe,
    title: "Public Profile Pages",
    description: "Beautiful, shareable developer profiles with your AI-verified skills and contribution history.",
    color: "#06b6d4",
  },
  {
    icon: Zap,
    title: "Real-Time Insights",
    description: "Continuous monitoring of your GitHub activity with weekly AI-generated improvement suggestions.",
    color: "#f59e0b",
  },
  {
    icon: GitBranch,
    title: "Architecture Analysis",
    description: "Deep analysis of your system design patterns, code organization, and architectural maturity.",
    color: "#ec4899",
  },
  {
    icon: Users,
    title: "Team Comparison",
    description: "Compare engineering capabilities across team members for better hiring and team composition.",
    color: "#4F8CFF",
  },
  {
    icon: FileCode,
    title: "Seniority Prediction",
    description: "AI predicts your engineering seniority level based on code complexity and design patterns.",
    color: "#8B5CF6",
  },
  {
    icon: Layers,
    title: "Tech Stack Mapping",
    description: "Automatic detection and proficiency scoring across all technologies in your repositories.",
    color: "#06b6d4",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          badge="Features"
          title="Everything You Need to Prove Your Skills"
          description="A comprehensive platform that turns your GitHub activity into verified engineering credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <GlassCard className="h-full group">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{feature.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
