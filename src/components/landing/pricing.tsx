"use client";

import { GradientButton } from "@/components/shared/gradient-button";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for developers exploring their GitHub profile insights.",
    features: [
      "GitHub profile analysis",
      "Basic AI insights",
      "3 AI analyses per month",
      "Public developer profile",
      "Repository analytics",
      "Basic developer score",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "For developers serious about showcasing their engineering expertise.",
    features: [
      "Unlimited AI analyses",
      "Advanced engineering insights",
      "AI developer score system",
      "Public shareable AI profile",
      "AI role recommendations",
      "Repository intelligence",
      "Priority AI processing",
      "PDF export",
      "AI architecture analysis",
    ],
    highlighted: true,
    cta: "Start Pro Trial",
  },
  {
    name: "Recruiter",
    price: "$49",
    period: "per month",
    description: "For teams and recruiters evaluating engineering talent at scale.",
    features: [
      "Team dashboard",
      "Candidate comparison",
      "AI hiring signals",
      "Developer ranking",
      "Export candidate reports",
      "Team collaboration",
      "Advanced analytics",
      "Priority support",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          badge="Pricing"
          title="Simple, Transparent Pricing"
          description="Start free and scale as you grow. No hidden fees, no surprises."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative rounded-2xl border p-6 md:p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-[#4F8CFF]/10 to-[#8B5CF6]/5 border-[#4F8CFF]/30 shadow-lg shadow-[#4F8CFF]/10 scale-[1.02]"
                  : "bg-[#121826]/60 border-white/[0.08]"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-sm text-[#A1A1AA]">/{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-[#A1A1AA]">{plan.description}</p>
              </div>

              <Link href="/login">
                <GradientButton variant={plan.highlighted ? "primary" : "secondary"} size="md" className="w-full mb-6">
                  {plan.cta}
                </GradientButton>
              </Link>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlighted ? "text-[#4F8CFF]" : "text-[#A1A1AA]"}`}
                    />
                    <span className="text-sm text-[#A1A1AA]">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
