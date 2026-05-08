"use client";

import { motion } from "framer-motion";
import { Brain, Loader2 } from "lucide-react";

interface AILoadingProps {
  stage: string;
}

const stages = [
  "Analyzing repositories…",
  "Evaluating code patterns…",
  "Generating engineering insights…",
  "Scoring skill dimensions…",
  "Finalizing report…",
];

export function AILoading({ stage }: AILoadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-[#4F8CFF]/20 bg-gradient-to-br from-[#4F8CFF]/5 via-[#121826]/80 to-[#8B5CF6]/5 p-8"
    >
      <div className="flex flex-col items-center text-center">
        {/* Animated brain icon */}
        <div className="relative mb-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4F8CFF] to-[#8B5CF6] flex items-center justify-center">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-[#4F8CFF]/50"
          />
        </div>

        <h3 className="text-lg font-semibold text-white mb-2">AI Analysis in Progress</h3>
        <p className="text-sm text-[#A1A1AA] mb-4">{stage}</p>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
              className="w-2 h-2 rounded-full bg-[#4F8CFF]"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function AIAnalyzeButton({ onClick, isLoading }: { onClick: () => void; isLoading: boolean }) {
  return (
    <motion.button
      whileHover={!isLoading ? { scale: 1.02 } : undefined}
      whileTap={!isLoading ? { scale: 0.98 } : undefined}
      onClick={onClick}
      disabled={isLoading}
      className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-medium shadow-lg shadow-[#4F8CFF]/20 hover:shadow-[#4F8CFF]/30 transition-shadow disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
    >
      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
      {isLoading ? "Analyzing..." : "Generate AI Analysis"}
    </motion.button>
  );
}
