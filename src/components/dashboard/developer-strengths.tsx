"use client";

import { DeveloperStrength } from "@/types/ai-report";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface DeveloperStrengthsProps {
  strengths: DeveloperStrength[];
  areasForGrowth: string[];
}

const confidenceColors: Record<string, string> = {
  high: "#10b981",
  medium: "#f59e0b",
  low: "#A1A1AA",
};

export function DeveloperStrengths({ strengths, areasForGrowth }: DeveloperStrengthsProps) {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
      <h3 className="text-sm font-semibold text-white mb-4">Strengths & Growth Areas</h3>

      {/* Strengths */}
      <div className="space-y-2.5 mb-5">
        {strengths.map((strength, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-3 p-3 rounded-xl bg-[#10b981]/[0.03] border border-[#10b981]/10"
          >
            <CheckCircle2
              className="w-4 h-4 mt-0.5 shrink-0"
              style={{ color: confidenceColors[strength.confidence] }}
            />
            <div>
              <p className="text-xs font-medium text-white">{strength.title}</p>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5 leading-relaxed">{strength.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Growth areas */}
      {areasForGrowth.length > 0 && (
        <>
          <p className="text-xs font-medium text-[#A1A1AA] mb-2.5 uppercase tracking-wider">Areas for Growth</p>
          <div className="space-y-2">
            {areasForGrowth.map((area, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-[#f59e0b]/[0.03] border border-[#f59e0b]/10"
              >
                <AlertCircle className="w-3.5 h-3.5 text-[#f59e0b] shrink-0" />
                <p className="text-xs text-[#A1A1AA]">{area}</p>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
