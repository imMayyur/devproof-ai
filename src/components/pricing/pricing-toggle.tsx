"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PricingToggleProps {
  isYearly: boolean;
  onToggle: (yearly: boolean) => void;
}

export function PricingToggle({ isYearly, onToggle }: PricingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span className={cn("text-sm transition-colors", !isYearly ? "text-white font-medium" : "text-[#A1A1AA]")}>
        Monthly
      </span>

      <button
        onClick={() => onToggle(!isYearly)}
        className="relative w-14 h-7 rounded-full bg-white/[0.06] border border-white/[0.08] cursor-pointer transition-colors hover:border-white/[0.12]"
        aria-label="Toggle billing period"
      >
        <motion.div
          animate={{ x: isYearly ? 28 : 4 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-1 w-5 h-5 rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6]"
        />
      </button>

      <span className={cn("text-sm transition-colors", isYearly ? "text-white font-medium" : "text-[#A1A1AA]")}>
        Yearly
      </span>

      {isYearly && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-2.5 py-0.5 rounded-full bg-[#10b981]/10 text-[#10b981] text-[10px] font-semibold border border-[#10b981]/20"
        >
          Save 20%
        </motion.span>
      )}
    </div>
  );
}
