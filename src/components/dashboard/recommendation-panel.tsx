"use client";

import { RoleRecommendation } from "@/types/ai-report";
import { motion } from "framer-motion";
import { Briefcase, Cpu } from "lucide-react";

interface RecommendationPanelProps {
  roles: RoleRecommendation[];
  topTechnologies: string[];
}

const fitColors: Record<string, string> = {
  strong: "#10b981",
  good: "#4F8CFF",
  moderate: "#f59e0b",
};

export function RecommendationPanel({ roles, topTechnologies }: RecommendationPanelProps) {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Briefcase className="w-4 h-4 text-[#4F8CFF]" />
        <h3 className="text-sm font-semibold text-white">Role Recommendations</h3>
      </div>

      <div className="space-y-2.5 mb-5">
        {roles.map((role, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
          >
            <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: fitColors[role.fit] }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-medium text-white">{role.role}</p>
                <span
                  className="px-1.5 py-0.5 rounded text-[9px] font-medium capitalize"
                  style={{
                    color: fitColors[role.fit],
                    backgroundColor: `${fitColors[role.fit]}15`,
                  }}
                >
                  {role.fit} fit
                </span>
              </div>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">{role.reasoning}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Top Technologies */}
      {topTechnologies.length > 0 && (
        <>
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <p className="text-xs font-medium text-[#A1A1AA]">Top Technologies</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {topTechnologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#8B5CF6] bg-[#8B5CF6]/10 border border-[#8B5CF6]/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
