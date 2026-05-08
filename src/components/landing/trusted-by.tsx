"use client";

import { motion } from "framer-motion";

const companies = ["Vercel", "Stripe", "Linear", "Supabase", "Planetscale", "Railway"];

export function TrustedBy() {
  return (
    <section className="relative py-16 border-y border-white/[0.04]">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-[#A1A1AA] mb-8 uppercase tracking-wider"
        >
          Trusted by engineers at
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {companies.map((company) => (
            <span
              key={company}
              className="text-lg md:text-xl font-semibold text-white/20 hover:text-white/40 transition-colors duration-300"
            >
              {company}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
