"use client";

import { LanguageStat } from "@/types/github";
import { motion } from "framer-motion";
import { Circle } from "lucide-react";

interface LanguageChartProps {
  languages: LanguageStat[];
}

export function LanguageChart({ languages }: LanguageChartProps) {
  if (languages.length === 0) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
        <h3 className="text-sm font-semibold text-white mb-4">Languages</h3>
        <p className="text-xs text-[#A1A1AA]">No language data available.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
      <h3 className="text-sm font-semibold text-white mb-4">Language Distribution</h3>

      {/* Visual bar */}
      <div className="flex h-3 rounded-full overflow-hidden mb-5 bg-white/[0.04]">
        {languages.slice(0, 6).map((lang) => (
          <motion.div
            key={lang.name}
            initial={{ width: 0 }}
            animate={{ width: `${lang.percentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full"
            style={{ backgroundColor: lang.color }}
            title={`${lang.name}: ${lang.percentage}%`}
          />
        ))}
      </div>

      {/* Language list */}
      <div className="space-y-2.5">
        {languages.slice(0, 8).map((lang, i) => (
          <motion.div
            key={lang.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex items-center gap-3"
          >
            <Circle className="w-3 h-3 shrink-0" fill={lang.color} stroke="none" />
            <span className="text-xs text-white flex-1 truncate">{lang.name}</span>
            <span className="text-xs text-[#A1A1AA] tabular-nums">{lang.percentage}%</span>
            <div className="w-20 h-1.5 rounded-full bg-white/[0.06]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(lang.percentage * 2, 100)}%` }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                className="h-full rounded-full"
                style={{ backgroundColor: lang.color }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
