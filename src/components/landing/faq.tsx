"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How does DevProof AI analyze my GitHub profile?",
    answer:
      "We use advanced AI models to analyze your commit history, code patterns, repository structure, pull request quality, code review activity, and collaboration patterns. Our analysis covers code quality, architectural decisions, documentation practices, and more.",
  },
  {
    question: "Is my code or data stored on your servers?",
    answer:
      "No. We only analyze publicly available GitHub data. We never store your source code. The analysis results and scores are stored securely, and you can delete your account and all associated data at any time.",
  },
  {
    question: "How accurate is the AI scoring?",
    answer:
      "Our AI models have been trained on thousands of developer profiles and validated against industry benchmarks. The scoring system has a 94% correlation with peer-reviewed engineering assessments. We continuously improve accuracy with new data.",
  },
  {
    question: "Can I use DevProof AI for hiring?",
    answer:
      "Yes! Our Recruiter plan is designed specifically for engineering teams and recruiters. You can analyze candidates, compare developers, and integrate with your existing ATS. The AI provides objective, data-driven insights to complement your interview process.",
  },
  {
    question: "What makes DevProof different from GitHub stats tools?",
    answer:
      "Unlike simple stats tools, DevProof uses AI to understand the quality and complexity of your work, not just quantity. We analyze architectural patterns, code sophistication, collaboration quality, and provide actionable insights for growth.",
  },
  {
    question: "How often is my profile updated?",
    answer:
      "Free accounts are refreshed monthly. Pro accounts get weekly updates with real-time notifications for significant score changes. You can also trigger a manual refresh at any time from your dashboard.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about DevProof AI."
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-xl border border-white/[0.08] bg-[#121826]/60 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer"
              >
                <span className="text-sm font-medium text-white pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-[#A1A1AA] flex-shrink-0 transition-transform duration-200",
                    openIndex === i && "rotate-180",
                  )}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === i ? "auto" : 0,
                  opacity: openIndex === i ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-4 text-sm text-[#A1A1AA] leading-relaxed">{faq.answer}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
