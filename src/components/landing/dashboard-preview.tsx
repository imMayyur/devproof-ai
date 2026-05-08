"use client";

import { GlowBackground } from "@/components/shared/glow-background";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";
import { Activity, Code2, GitBranch, Star, TrendingUp, Zap } from "lucide-react";

export function DashboardPreview() {
  return (
    <section className="relative py-24 md:py-32">
      <GlowBackground variant="subtle" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          badge="Dashboard"
          title="Your Engineering Command Center"
          description="A comprehensive dashboard that gives you real-time insights into your development patterns, strengths, and growth areas."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl border border-white/[0.08] bg-[#0d1424] p-1 shadow-2xl shadow-[#4F8CFF]/5"
        >
          {/* Mock Dashboard UI */}
          <div className="rounded-xl bg-[#121826] overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-lg bg-white/[0.04] text-xs text-[#A1A1AA]">devproof.ai/dashboard</div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Score card */}
              <div className="col-span-1 rounded-xl bg-gradient-to-br from-[#4F8CFF]/10 to-[#8B5CF6]/10 border border-[#4F8CFF]/20 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-[#4F8CFF]" />
                  <span className="text-xs text-[#A1A1AA]">AI Score</span>
                </div>
                <p className="text-4xl font-bold bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] bg-clip-text text-transparent">
                  92
                </p>
                <p className="text-xs text-[#A1A1AA] mt-1">Top 5% of developers</p>
              </div>

              {/* Stats */}
              <div className="col-span-1 rounded-xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-4 h-4 text-[#06b6d4]" />
                  <span className="text-xs text-[#A1A1AA]">This Month</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">Commits</span>
                    <span className="text-white font-medium">234</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">PRs Merged</span>
                    <span className="text-white font-medium">18</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">Reviews</span>
                    <span className="text-white font-medium">42</span>
                  </div>
                </div>
              </div>

              {/* Seniority */}
              <div className="col-span-1 rounded-xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-[#10b981]" />
                  <span className="text-xs text-[#A1A1AA]">Seniority</span>
                </div>
                <p className="text-lg font-semibold text-white">Staff Engineer</p>
                <p className="text-xs text-[#A1A1AA] mt-1">87% confidence</p>
                <div className="mt-2 h-1.5 rounded-full bg-white/[0.06]">
                  <div className="h-full w-[87%] rounded-full bg-[#10b981]" />
                </div>
              </div>

              {/* Activity chart mock */}
              <div className="col-span-1 md:col-span-2 rounded-xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-[#8B5CF6]" />
                    <span className="text-sm text-white font-medium">Activity</span>
                  </div>
                  <span className="text-xs text-[#A1A1AA]">Last 12 months</span>
                </div>
                <div className="flex items-end gap-1.5 h-24">
                  {[40, 55, 65, 50, 70, 60, 75, 65, 82, 70, 62, 78].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-[#4F8CFF]/40 to-[#8B5CF6]/60 transition-all duration-300 hover:from-[#4F8CFF]/60 hover:to-[#8B5CF6]/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Top repos */}
              <div className="col-span-1 rounded-xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 className="w-4 h-4 text-[#f59e0b]" />
                  <span className="text-sm text-white font-medium">Top Repos</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "edge-runtime", stars: 2840 },
                    { name: "kv-store", stars: 3200 },
                    { name: "query-builder", stars: 1560 },
                  ].map((repo) => (
                    <div key={repo.name} className="flex items-center justify-between">
                      <span className="text-xs text-[#A1A1AA] truncate">{repo.name}</span>
                      <span className="flex items-center gap-1 text-xs text-[#f59e0b]">
                        <Star className="w-3 h-3" />
                        {repo.stars.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
