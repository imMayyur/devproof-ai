"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface ComparisonRow {
  feature: string;
  free: string | boolean;
  pro: string | boolean;
  recruiter: string | boolean;
}

const comparisonData: ComparisonRow[] = [
  { feature: "AI Analyses / Month", free: "3", pro: "Unlimited", recruiter: "Unlimited" },
  { feature: "AI Developer Score", free: "Basic", pro: "Advanced", recruiter: "Advanced" },
  { feature: "Public Profile", free: true, pro: true, recruiter: true },
  { feature: "Repository Analytics", free: true, pro: true, recruiter: true },
  { feature: "AI Role Recommendations", free: false, pro: true, recruiter: true },
  { feature: "Architecture Analysis", free: false, pro: true, recruiter: true },
  { feature: "PDF Export", free: false, pro: true, recruiter: true },
  { feature: "Priority AI Processing", free: false, pro: true, recruiter: true },
  { feature: "Team Dashboard", free: false, pro: false, recruiter: true },
  { feature: "Candidate Comparison", free: false, pro: false, recruiter: true },
  { feature: "AI Hiring Signals", free: false, pro: false, recruiter: true },
  { feature: "Developer Ranking", free: false, pro: false, recruiter: true },
  { feature: "Priority Support", free: false, pro: false, recruiter: true },
];

export function ComparisonTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/[0.08] bg-[#121826]/60 overflow-hidden"
    >
      {/* Header */}
      <div className="grid grid-cols-4 gap-4 px-6 py-4 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="text-sm font-medium text-[#A1A1AA]">Feature</div>
        <div className="text-sm font-medium text-white text-center">Free</div>
        <div className="text-sm font-medium text-[#4F8CFF] text-center">Pro</div>
        <div className="text-sm font-medium text-[#8B5CF6] text-center">Recruiter</div>
      </div>

      {/* Rows */}
      {comparisonData.map((row, i) => (
        <div
          key={row.feature}
          className={`grid grid-cols-4 gap-4 px-6 py-3.5 transition-colors hover:bg-white/[0.02] ${
            i < comparisonData.length - 1 ? "border-b border-white/[0.04]" : ""
          }`}
        >
          <div className="text-sm text-[#A1A1AA]">{row.feature}</div>
          <ComparisonCell value={row.free} />
          <ComparisonCell value={row.pro} highlight />
          <ComparisonCell value={row.recruiter} />
        </div>
      ))}
    </motion.div>
  );
}

function ComparisonCell({ value, highlight = false }: { value: boolean | string; highlight?: boolean }) {
  if (value === true) {
    return (
      <div className="text-center">
        <Check className={`w-4 h-4 mx-auto ${highlight ? "text-[#4F8CFF]" : "text-[#10b981]"}`} />
      </div>
    );
  }
  if (value === false) {
    return (
      <div className="text-center">
        <X className="w-4 h-4 mx-auto text-[#A1A1AA]/30" />
      </div>
    );
  }
  return (
    <div className="text-center">
      <span className={`text-xs ${highlight ? "text-[#4F8CFF]" : "text-[#A1A1AA]"}`}>{value}</span>
    </div>
  );
}
