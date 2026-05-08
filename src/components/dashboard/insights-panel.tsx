"use client";

import { DeveloperInsight } from "@/types/github";
import { motion } from "framer-motion";
import { Brain, Layers, Star, TrendingUp, Zap } from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  strength: Star,
  activity: Zap,
  growth: TrendingUp,
  diversity: Layers,
};

const categoryColors: Record<string, string> = {
  strength: "#10b981",
  activity: "#4F8CFF",
  growth: "#f59e0b",
  diversity: "#8B5CF6",
};

interface InsightsPanelProps {
  insights: DeveloperInsight[];
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  if (insights.length === 0) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-4 h-4 text-[#8B5CF6]" />
          <h3 className="text-sm font-semibold text-white">Developer Insights</h3>
        </div>
        <p className="text-xs text-[#A1A1AA]">Insights will appear as we analyze more of your activity.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-[#8B5CF6]" />
          <h3 className="text-sm font-semibold text-white">Developer Insights</h3>
        </div>
        <span className="px-2 py-0.5 rounded-md bg-[#8B5CF6]/10 text-[#8B5CF6] text-[10px] font-medium">
          {insights.length} insights
        </span>
      </div>

      <div className="space-y-3">
        {insights.map((insight, i) => {
          const Icon = categoryIcons[insight.category] || Brain;
          const color = categoryColors[insight.category] || "#A1A1AA";

          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/8 transition-colors"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${color}15` }}
              >
                <Icon className="w-4 h-4" style={{ color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="text-xs font-medium text-white truncate">{insight.title}</h4>
                  {insight.metric && (
                    <span
                      className="px-1.5 py-0.5 rounded text-[9px] font-medium shrink-0"
                      style={{ backgroundColor: `${color}15`, color }}
                    >
                      {insight.metric}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#A1A1AA] leading-relaxed line-clamp-2">{insight.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
