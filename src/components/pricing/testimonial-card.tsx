"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "Staff Engineer",
    company: "Stripe",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sarah",
    quote:
      "DevProof AI gave me a clear picture of my engineering strengths. The AI analysis helped me negotiate a promotion by showing concrete evidence of my architecture skills.",
  },
  {
    name: "Marcus Rivera",
    role: "Engineering Manager",
    company: "Linear",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus",
    quote:
      "We use DevProof to evaluate candidates before interviews. The AI hiring signals save us hours of manual GitHub review and help us find the right engineers faster.",
  },
  {
    name: "Aisha Patel",
    role: "Senior Developer",
    company: "Vercel",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=aisha",
    quote:
      "The public AI profile is incredible for personal branding. I share my DevProof link on LinkedIn and it's become a conversation starter with recruiters.",
  },
];

export function TestimonialSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {testimonials.map((testimonial, i) => (
        <motion.div
          key={testimonial.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-white/[0.08] bg-[#121826]/60 p-6 transition-all duration-300 hover:border-white/[0.12]"
        >
          {/* Stars */}
          <div className="flex gap-0.5 mb-4">
            {Array.from({ length: 5 }).map((_, j) => (
              <Star key={j} className="w-3.5 h-3.5 text-[#f59e0b] fill-[#f59e0b]" />
            ))}
          </div>

          {/* Quote */}
          <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">&ldquo;{testimonial.quote}&rdquo;</p>

          {/* Author */}
          <div className="flex items-center gap-3">
            <img src={testimonial.avatar} alt={testimonial.name} className="w-9 h-9 rounded-full bg-[#1a2235]" />
            <div>
              <p className="text-xs font-medium text-white">{testimonial.name}</p>
              <p className="text-[10px] text-[#A1A1AA]">
                {testimonial.role} · {testimonial.company}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
