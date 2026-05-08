"use client";

import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";
import { ComparisonTable } from "@/components/pricing/comparison-table";
import { FAQSection } from "@/components/pricing/faq-section";
import { PricingCard, PricingPlan } from "@/components/pricing/pricing-card";
import { PricingToggle } from "@/components/pricing/pricing-toggle";
import { TestimonialSection } from "@/components/pricing/testimonial-card";
import { GlowBackground } from "@/components/shared/glow-background";
import { GradientButton } from "@/components/shared/gradient-button";
import { GitHubIcon } from "@/components/shared/icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";
import { ArrowRight, Brain } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const plans: PricingPlan[] = [
  {
    name: "Free",
    price: "Free",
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
    ctaHref: "/login",
  },
  {
    name: "Pro",
    price: "$12",
    yearlyPrice: "$10",
    period: "per month",
    description: "For developers serious about showcasing their engineering expertise.",
    features: [
      "Unlimited AI analyses",
      "Advanced engineering insights",
      "AI developer score system",
      "Public shareable AI profile",
      "AI role recommendations",
      "Repository intelligence",
      "Contribution analytics",
      "Priority AI processing",
      "PDF export",
      "AI architecture analysis",
    ],
    highlighted: true,
    badge: "Most Popular",
    cta: "Start Pro Trial",
    ctaHref: "/login",
  },
  {
    name: "Recruiter",
    price: "$49",
    yearlyPrice: "$39",
    period: "per month",
    description: "For teams and recruiters evaluating engineering talent at scale.",
    features: [
      "Team dashboard",
      "Candidate comparison",
      "AI hiring signals",
      "Public developer verification",
      "Developer ranking",
      "Export candidate reports",
      "Team collaboration",
      "Advanced analytics",
      "Priority support",
    ],
    highlighted: false,
    cta: "Contact Sales",
    ctaHref: "/login",
  },
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="relative">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16">
        <GlowBackground variant="hero" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-xs text-[#4F8CFF] font-medium">
              <Brain className="w-3.5 h-3.5" />
              Pricing
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          >
            Simple pricing for
            <br />
            <span className="bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] bg-clip-text text-transparent">
              modern developers.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 text-lg text-[#A1A1AA] max-w-xl mx-auto"
          >
            AI-powered developer intelligence for engineers, creators, and hiring teams.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10"
          >
            <PricingToggle isYearly={isYearly} onToggle={setIsYearly} />
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative pb-24">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {plans.map((plan, i) => (
              <PricingCard key={plan.name} plan={plan} isYearly={isYearly} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="relative py-24 border-t border-white/[0.04]">
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <SectionHeading
            badge="Compare"
            title="Feature Comparison"
            description="See exactly what's included in each plan."
          />
          <ComparisonTable />
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 border-t border-white/[0.04]">
        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <SectionHeading
            badge="Testimonials"
            title="Loved by Engineers"
            description="See what developers and hiring teams are saying about DevProof AI."
          />
          <TestimonialSection />
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24 border-t border-white/[0.04]">
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <SectionHeading
            badge="FAQ"
            title="Frequently Asked Questions"
            description="Everything you need to know about DevProof AI."
          />
          <FAQSection />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 border-t border-white/[0.04]">
        <GlowBackground variant="section" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white tracking-tight"
          >
            Start building your
            <br />
            <span className="bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] bg-clip-text text-transparent">
              AI developer identity.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-[#A1A1AA] max-w-md mx-auto"
          >
            Join thousands of developers using AI to prove their engineering skills.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/login">
              <GradientButton variant="primary" size="lg" className="gap-2">
                <GitHubIcon className="w-5 h-5" />
                Analyze GitHub
                <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </Link>
            <Link href="/u/torvalds">
              <GradientButton variant="secondary" size="lg">
                View Demo Profile
              </GradientButton>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
