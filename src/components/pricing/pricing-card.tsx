"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

export interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice?: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
  cta: string;
  ctaHref: string;
}

interface PricingCardProps {
  plan: PricingPlan;
  isYearly: boolean;
  index: number;
}

export function PricingCard({ plan, isYearly, index }: PricingCardProps) {
  const displayPrice = isYearly && plan.yearlyPrice ? plan.yearlyPrice : plan.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`relative rounded-2xl border p-6 md:p-8 transition-all duration-300 ${
        plan.highlighted
          ? "bg-gradient-to-b from-[#4F8CFF]/10 via-[#121826] to-[#8B5CF6]/5 border-[#4F8CFF]/30 shadow-xl shadow-[#4F8CFF]/10 scale-[1.02] lg:scale-105"
          : "bg-[#121826]/60 border-white/[0.08] hover:border-white/[0.15]"
      }`}
    >
      {/* Glow effect for highlighted */}
      {plan.highlighted && (
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#4F8CFF]/20 to-[#8B5CF6]/20 -z-10 blur-sm" />
      )}

      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white shadow-lg shadow-[#4F8CFF]/20">
            {plan.badge}
          </span>
        </div>
      )}

      {/* Plan name */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
        <div className="mt-4 flex items-baseline gap-1">
          <motion.span
            key={displayPrice}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white"
          >
            {displayPrice}
          </motion.span>
          {plan.price !== "Free" && <span className="text-sm text-[#A1A1AA]">/{isYearly ? "year" : "month"}</span>}
        </div>
        <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">{plan.description}</p>
      </div>

      {/* CTA */}
      <Link href={plan.ctaHref}>
        <GradientButton variant={plan.highlighted ? "primary" : "secondary"} size="md" className="w-full mb-6">
          {plan.cta}
        </GradientButton>
      </Link>

      {/* Features */}
      <ul className="space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0 ${
                plan.highlighted ? "bg-[#4F8CFF]/15" : "bg-white/[0.06]"
              }`}
            >
              <Check className={`w-2.5 h-2.5 ${plan.highlighted ? "text-[#4F8CFF]" : "text-[#A1A1AA]"}`} />
            </div>
            <span className="text-sm text-[#A1A1AA]">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
