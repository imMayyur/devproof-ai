"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How does AI analysis work?",
    answer:
      "DevProof AI analyzes your public GitHub metadata — repositories, languages, stars, activity patterns, and contribution history. We use advanced AI models to generate engineering insights, skill scores, and role recommendations. We never access or store your source code.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, absolutely. You can cancel your subscription at any time from your settings page. Your access continues until the end of your billing period, and you keep your existing AI reports.",
  },
  {
    question: "Is GitHub access secure?",
    answer:
      "We use GitHub OAuth with read-only permissions. We only access publicly available profile data and repository metadata. Your source code is never read, stored, or transmitted to our servers.",
  },
  {
    question: "Do you analyze private repositories?",
    answer:
      "We only analyze repository metadata (name, description, language, stars) for repositories visible to your access token. We never read file contents, commits, or code from any repository — public or private.",
  },
  {
    question: "How accurate are AI insights?",
    answer:
      "Our AI models are trained to provide professional-grade engineering assessments based on observable signals. Accuracy improves with more public activity. We always indicate confidence levels and acknowledge when data is limited.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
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
                "w-4 h-4 text-[#A1A1AA] shrink-0 transition-transform duration-200",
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
  );
}
