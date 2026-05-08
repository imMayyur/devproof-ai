"use client";

import { GitHubRepo } from "@/types/github";
import { motion } from "framer-motion";
import { Clock, GitBranch, TrendingUp } from "lucide-react";

interface ActivitySummaryProps {
  recentActivity: GitHubRepo[];
}

export function ActivitySummary({ recentActivity }: ActivitySummaryProps) {
  if (recentActivity.length === 0) {
    return (
      <div className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-[#10b981]" />
          <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Clock className="w-8 h-8 text-[#A1A1AA]/30 mb-3" />
          <p className="text-xs text-[#A1A1AA]">No recent pushes in the last 30 days.</p>
          <p className="text-[10px] text-[#A1A1AA]/60 mt-1">Push to a repository to see activity here.</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl border border-white/8 bg-[#121826]/80 p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#10b981]" />
          <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
        </div>
        <span className="text-xs text-[#A1A1AA]">Last 30 days</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {recentActivity.slice(0, 9).map((repo, i) => {
          const pushedDate = new Date(repo.pushed_at);
          const daysAgo = Math.floor((Date.now() - pushedDate.getTime()) / (1000 * 60 * 60 * 24));

          return (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.03 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/8 hover:bg-white/[0.03] transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-[#10b981]/10 flex items-center justify-center shrink-0">
                <GitBranch className="w-3.5 h-3.5 text-[#10b981]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{repo.name}</p>
                <p className="text-[10px] text-[#A1A1AA]">
                  {daysAgo === 0 ? "Today" : `${daysAgo}d ago`}
                  {repo.language && ` · ${repo.language}`}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </motion.div>
  );
}
