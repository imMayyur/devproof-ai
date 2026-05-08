"use client";

import { SkillScores as SkillScoresType } from "@/types/ai-report";
import { motion } from "framer-motion";

interface SkillScoresProps {
  scores: SkillScoresType;
}

const skillMeta: Record<keyof SkillScoresType, { label: string; color: string }> = {
  backend: { label: "Backend", color: "#4F8CFF" },
  frontend: { label: "Frontend", color: "#8B5CF6" },
  architecture: { label: "Architecture", color: "#06b6d4" },
  cleanCode: { label: "Clean Code", color: "#10b981" },
  collaboration: { label: "Collaboration", color: "#f59e0b" },
  openSource: { label: "Open Source", color: "#ec4899" },
  consistency: { label: "Consistency", color: "#14b8a6" },
  devops: { label: "DevOps", color: "#f97316" },
  problemSolving: { label: "Problem Solving", color: "#a78bfa" },
};

export function SkillScores({ scores }: SkillScoresProps) {
  const entries = Object.entries(scores) as [keyof SkillScoresType, number][];
  const sorted = entries.sort((a, b) => b[1] - a[1]);

  return (
    <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
      <h3 className="text-sm font-semibold text-white mb-5">Engineering Skill Scores</h3>
      <div className="space-y-3">
        {sorted.map(([key, value], i) => {
          const meta = skillMeta[key];
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3"
            >
              <span className="text-xs text-[#A1A1AA] w-28 truncate">{meta.label}</span>
              <div className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value * 10}%` }}
                  transition={{ duration: 0.8, delay: i * 0.04 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
              </div>
              <span className="text-xs font-bold w-6 text-right tabular-nums" style={{ color: meta.color }}>
                {value}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
