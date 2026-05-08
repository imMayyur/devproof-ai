"use client";

import { AIReport } from "@/types/ai-report";
import { motion } from "framer-motion";
import { Brain, Shield, Sparkles } from "lucide-react";

interface AISummaryProps {
  report: AIReport;
}

const hiringSignalLabels: Record<string, { label: string; color: string }> = {
  strong_hire: { label: "Strong Hire", color: "#10b981" },
  hire: { label: "Hire", color: "#4F8CFF" },
  lean_hire: { label: "Lean Hire", color: "#f59e0b" },
  neutral: { label: "Neutral", color: "#A1A1AA" },
};

export function AISummary({ report }: AISummaryProps) {
  const signal = hiringSignalLabels[report.hiringSignal] || hiringSignalLabels.neutral;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-[#4F8CFF]/20 bg-gradient-to-br from-[#4F8CFF]/5 via-[#121826]/80 to-[#8B5CF6]/5 p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center">
          <Brain className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">AI Developer Summary</h3>
          <p className="text-[10px] text-[#A1A1AA]">Powered by DevProof AI</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span
            className="px-2.5 py-1 rounded-lg text-[10px] font-semibold border"
            style={{
              color: signal.color,
              backgroundColor: `${signal.color}15`,
              borderColor: `${signal.color}30`,
            }}
          >
            {signal.label}
          </span>
        </div>
      </div>

      <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">{report.summary}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Seniority */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <Sparkles className="w-4 h-4 text-[#f59e0b]" />
          <div>
            <p className="text-xs font-medium text-white">{report.seniority}</p>
            <p className="text-[10px] text-[#A1A1AA]">{report.seniorityConfidence}% confidence</p>
          </div>
        </div>

        {/* Specialization */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <Shield className="w-4 h-4 text-[#8B5CF6]" />
          <div>
            <p className="text-xs font-medium text-white truncate">{report.specialization}</p>
            <p className="text-[10px] text-[#A1A1AA]">Specialization</p>
          </div>
        </div>

        {/* Architecture */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <Brain className="w-4 h-4 text-[#06b6d4]" />
          <div>
            <p className="text-xs font-medium text-white capitalize">{report.architectureLevel}</p>
            <p className="text-[10px] text-[#A1A1AA]">Architecture Level</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
